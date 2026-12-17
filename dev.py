"""Start the single-port Personal Tools dev environment (FastAPI + Vite watch)."""

from __future__ import annotations

import atexit
import ctypes
from ctypes import wintypes
import os
from pathlib import Path
import shutil
import signal
import socket
import subprocess
import sys
import time

REPO_ROOT = Path(__file__).resolve().parent
PORT = 8000


def find_npm() -> str | None:
    """Return the npm executable path, preferring npm.cmd on Windows."""
    candidates = ["npm.cmd", "npm"] if os.name == "nt" else ["npm"]
    for candidate in candidates:
        resolved = shutil.which(candidate)
        if resolved:
            return resolved
    return None


def is_port_in_use(port: int) -> bool:
    """Return True if a local server is already listening on the given port."""
    for family, addr in ((socket.AF_INET, "127.0.0.1"), (socket.AF_INET6, "::1")):
        try:
            with socket.socket(family, socket.SOCK_STREAM) as sock:
                sock.settimeout(0.3)
                if sock.connect_ex((addr, port)) == 0:
                    return True
        except OSError:
            continue
    return False


def create_kill_on_close_job() -> int | None:
    """Create a Windows Job Object that terminates all assigned processes on close."""
    if os.name != "nt":
        return None

    class IoCounters(ctypes.Structure):
        _fields_ = [
            ("ReadOperationCount", ctypes.c_uint64),
            ("WriteOperationCount", ctypes.c_uint64),
            ("OtherOperationCount", ctypes.c_uint64),
            ("ReadTransferCount", ctypes.c_uint64),
            ("WriteTransferCount", ctypes.c_uint64),
            ("OtherTransferCount", ctypes.c_uint64),
        ]

    class JobObjectBasicLimitInformation(ctypes.Structure):
        _fields_ = [
            ("PerProcessUserTimeLimit", ctypes.c_int64),
            ("PerJobUserTimeLimit", ctypes.c_int64),
            ("LimitFlags", wintypes.DWORD),
            ("MinimumWorkingSetSize", ctypes.c_size_t),
            ("MaximumWorkingSetSize", ctypes.c_size_t),
            ("ActiveProcessLimit", wintypes.DWORD),
            ("Affinity", ctypes.c_size_t),
            ("PriorityClass", wintypes.DWORD),
            ("SchedulingClass", wintypes.DWORD),
        ]

    class JobObjectExtendedLimitInformation(ctypes.Structure):
        _fields_ = [
            ("BasicLimitInformation", JobObjectBasicLimitInformation),
            ("IoInfo", IoCounters),
            ("ProcessMemoryLimit", ctypes.c_size_t),
            ("JobMemoryLimit", ctypes.c_size_t),
            ("PeakProcessMemoryUsed", ctypes.c_size_t),
            ("PeakJobMemoryUsed", ctypes.c_size_t),
        ]

    kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
    job_handle = kernel32.CreateJobObjectW(None, None)
    if not job_handle:
        return None

    info = JobObjectExtendedLimitInformation()
    info.BasicLimitInformation.LimitFlags = 0x2000  # JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
    ok = kernel32.SetInformationJobObject(
        job_handle,
        9,  # JobObjectExtendedLimitInformation
        ctypes.byref(info),
        ctypes.sizeof(info),
    )
    if not ok:
        kernel32.CloseHandle(job_handle)
        return None
    return int(job_handle)


def assign_to_job(job_handle: int | None, proc: subprocess.Popen[bytes]) -> None:
    """Assign a subprocess handle to the Windows Job Object if available."""
    if os.name != "nt" or not job_handle:
        return
    kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
    kernel32.AssignProcessToJobObject(wintypes.HANDLE(job_handle), wintypes.HANDLE(proc._handle))


def stop_process(proc: subprocess.Popen[bytes] | None) -> None:
    """Terminate a subprocess and its entire child process tree."""
    if proc is None or proc.poll() is not None:
        return

    if os.name == "nt":
        subprocess.run(
            ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=False,
        )
        return

    try:
        os.killpg(proc.pid, signal.SIGTERM)
        proc.wait(timeout=5)
    except (ProcessLookupError, subprocess.TimeoutExpired):
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass


def backend_snapshot() -> dict[Path, int]:
    """Return the modification time of every backend source file."""
    snapshot = {}
    for path in (REPO_ROOT / "backend").rglob("*.py"):
        try:
            snapshot[path] = path.stat().st_mtime_ns
        except FileNotFoundError:
            pass  # Deleted or being replaced by an editor right now
    return snapshot


def main() -> int:
    """Run FastAPI and the Vite build watcher, with everything served on PORT."""
    node_modules = REPO_ROOT / "frontend" / "node_modules"
    if not node_modules.exists():
        print(
            "Frontend dependencies not found. Run 'npm --prefix frontend install' first.",
            file=sys.stderr,
        )
        return 1

    npm_bin = find_npm()
    if not npm_bin:
        print("Could not find 'npm' on PATH. Please install Node.js.", file=sys.stderr)
        return 1

    if is_port_in_use(PORT):
        print(
            f"Port {PORT} is already in use by another process. "
            "Stop the existing server before running dev.py.",
            file=sys.stderr,
        )
        return 1

    frontend_watch_cmd = [npm_bin, "--prefix", "frontend", "run", "build", "--", "--watch"]
    backend_cmd = [
        sys.executable,
        "-m",
        "uvicorn",
        "backend.main:app",
        "--host",
        "0.0.0.0",
        "--port",
        str(PORT),
    ]

    popen_kwargs: dict[str, object] = {"cwd": REPO_ROOT}
    if os.name != "nt":
        popen_kwargs["start_new_session"] = True

    print(f"Starting Personal Tools on http://localhost:{PORT} ...")
    print("  - Backend:  FastAPI + uvicorn (restarts when backend/*.py changes)")
    print("  - Frontend: Vite build (--watch -> frontend/dist)")
    print("Press Ctrl+C to stop everything.\n")

    job_handle = create_kill_on_close_job()
    processes: list[subprocess.Popen[bytes]] = []

    def cleanup() -> None:
        for proc in reversed(processes):
            stop_process(proc)
        if os.name == "nt" and job_handle:
            ctypes.WinDLL("kernel32", use_last_error=True).CloseHandle(
                wintypes.HANDLE(job_handle)
            )

    atexit.register(cleanup)

    def handle_signal(_signum: int, _frame: object) -> None:
        raise KeyboardInterrupt

    signal.signal(signal.SIGINT, handle_signal)
    signal.signal(signal.SIGTERM, handle_signal)
    if hasattr(signal, "SIGBREAK"):
        signal.signal(signal.SIGBREAK, handle_signal)

    try:
        frontend_proc = subprocess.Popen(frontend_watch_cmd, **popen_kwargs)
        assign_to_job(job_handle, frontend_proc)
        processes.append(frontend_proc)

        def start_backend() -> subprocess.Popen[bytes]:
            proc = subprocess.Popen(backend_cmd, **popen_kwargs)
            assign_to_job(job_handle, proc)
            processes.append(proc)
            return proc

        snapshot = backend_snapshot()
        backend_proc = start_backend()
        crash_reported = False

        while True:
            # Restart here instead of using uvicorn --reload: on Windows that can hang
            # after "Reloading..." and silently keep serving the old code.
            latest = backend_snapshot()
            if latest != snapshot:
                snapshot = latest
                print("\nBackend changed. Restarting it...")
                stop_process(backend_proc)
                backend_proc.wait()
                processes.remove(backend_proc)
                backend_proc = start_backend()
                crash_reported = False
            elif backend_proc.poll() is not None and not crash_reported:
                print(
                    f"\nBackend exited with code {backend_proc.returncode}. "
                    "Fix the error above and save to restart it."
                )
                crash_reported = True

            frontend_code = frontend_proc.poll()
            if frontend_code is not None:
                print(f"\nFrontend watcher exited with code {frontend_code}. Stopping backend...")
                return frontend_code

            time.sleep(0.5)
    except KeyboardInterrupt:
        print("\nShutting down Personal Tools...")
        return 0
    finally:
        cleanup()


if __name__ == "__main__":
    raise SystemExit(main())
