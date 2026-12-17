"""Start both the FastAPI backend and Vite frontend with a single command."""

from __future__ import annotations

import os
from pathlib import Path
import shutil
import signal
import subprocess
import sys
import time

REPO_ROOT = Path(__file__).resolve().parent


def find_npm() -> str | None:
    """Return the npm executable path, preferring npm.cmd on Windows."""
    candidates = ["npm.cmd", "npm"] if os.name == "nt" else ["npm"]
    for candidate in candidates:
        resolved = shutil.which(candidate)
        if resolved:
            return resolved
    return None


def stop_process(proc: subprocess.Popen[bytes] | None) -> None:
    """Terminate a subprocess and its child processes."""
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


def main() -> int:
    """Launch backend and frontend dev servers and stop both on exit."""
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

    backend_cmd = [
        sys.executable,
        "-m",
        "uvicorn",
        "backend.main:app",
        "--host",
        "0.0.0.0",
        "--port",
        "8000",
        "--reload",
    ]
    frontend_cmd = [npm_bin, "--prefix", "frontend", "run", "dev"]

    popen_kwargs: dict[str, object] = {"cwd": REPO_ROOT}
    if os.name != "nt":
        popen_kwargs["start_new_session"] = True

    print("Starting Personal Tools...")
    print("  Frontend (Vite): http://localhost:5173")
    print("  Backend  (API):  http://localhost:8000")
    print("Press Ctrl+C to stop both servers.\n")

    backend_proc: subprocess.Popen[bytes] | None = None
    frontend_proc: subprocess.Popen[bytes] | None = None

    try:
        backend_proc = subprocess.Popen(backend_cmd, **popen_kwargs)
        frontend_proc = subprocess.Popen(frontend_cmd, **popen_kwargs)

        while True:
            backend_code = backend_proc.poll()
            if backend_code is not None:
                print(f"\nBackend exited with code {backend_code}. Stopping frontend...")
                return backend_code

            frontend_code = frontend_proc.poll()
            if frontend_code is not None:
                print(f"\nFrontend exited with code {frontend_code}. Stopping backend...")
                return frontend_code

            time.sleep(0.5)
    except KeyboardInterrupt:
        print("\nShutting down backend and frontend...")
        return 0
    finally:
        stop_process(frontend_proc)
        stop_process(backend_proc)


if __name__ == "__main__":
    raise SystemExit(main())
