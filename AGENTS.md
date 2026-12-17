# AGENTS.md

Rules and context for AI coding agents working in this repository. Follow them exactly.

## Project Overview

- **Name:** personal-tools
- **What it is:** A small web app with personal tools (image conversion now; upscaling, text extraction, and PDF tools planned).
- **Stack:** Python, FastAPI, Pillow / React, Vite, Tailwind CSS / Docker Compose.
- **Where it runs:** On the owner's PC for development, and in Docker on a home server (Proxmox).

## One server, one port: 8000

FastAPI serves everything on port 8000: the API and the built React app from `frontend/dist`.

- **Run it with `python dev.py`.** It rebuilds the frontend and restarts the backend when files change. Refresh the browser to see frontend changes.
- **Don't add a second server.** No Vite dev server, no port 5173, no proxy, no CORS. There used to be two ports showing different versions of the same app.
- **Port 8000 already in use?** The app is probably already running. Use that one, or ask the owner to stop it. Don't start a copy on another port and leave it running.
- **Don't use `uvicorn --reload`.** On Windows it can hang after "Reloading..." and silently keep serving old code.
- **Call the API with relative URLs** (`fetch('/convert')`), never `http://localhost:8000/...`, so it works from other devices.

## Git and branches

`main` is what the home server deploys. Keep it working, and change it only through branches.

- **Never commit directly to `main`.** Start every task on a new branch from an up-to-date `main`:

  ```bash
  git switch main
  git pull
  git switch -c fix/file-picker
  ```

  Name branches `feat/...`, `fix/...`, or `docs/...` plus a short description of the task.
- **Already in a worktree** (a folder under `.claude/worktrees/`)? It has its own branch. Work there, and don't switch branches or edit files in the main project folder.
- **One task per branch.** Commit in small steps with messages that say what changed and why ("Fix file picker not opening"), not "update" or "fixes".
- **Check `git status` before committing.** Commit only files you meant to change. Never commit generated files: `__pycache__/`, `node_modules/`, `dist/`, `uploads/`, `backend.log`.
- **Before merging:** merge the latest `main` into your branch, then pass every step in "Before saying something is done".
- **Merge only when the owner asks.** Then fast-forward `main` to the branch (`git switch main && git merge --ff-only <branch>`), or open a pull request if the owner prefers. Delete the branch after merging.
- **Ask before pushing.** Never force-push, rebase, or reset `main` or any pushed branch, and never delete someone else's branch or stash.
- **Uncommitted changes when you start?** They belong to the owner. Don't stash, discard, or commit them; ask what to do.
- **Shell redirects:** in Git Bash use `/dev/null`. `> nul` creates a file called `nul` that Windows can barely delete.

## Commands

Run these from the repo root. In PowerShell, use `npm.cmd` if `npm` is blocked.

| Task | Command |
| --- | --- |
| Install backend | `pip install -r backend/requirements.txt` |
| Install frontend | `npm --prefix frontend install` |
| Run the app | `python dev.py` |
| Build the frontend | `npm --prefix frontend run build` |
| Test the backend | `python -m unittest discover tests` (needs `httpx`) |
| Run as deployed | `docker compose up --build -d` |

## Structure

- `backend/main.py` - API routes, and serving the frontend.
- `dev.py` - Runs everything for development.
- `tests/` - Backend tests.
- `frontend/src/App.jsx` - The `TOOLS` list (label, path, view) and URL handling.
- `frontend/src/views/` - One file per tool.
- `frontend/src/components/ui/` - Basic controls: `Button`, `Card`, `FilePicker`, `Select`.
- `frontend/src/components/common/` and `layout/` - Search bar, tool links, header, sidebar.
- `frontend/src/index.css` - Theme colors as CSS variables. `tailwind.config.js` exposes them as classes (`bg-primary`, `border-border`).
- `frontend/dist/`, `uploads/` - Generated and ignored by git. Never edit them, and never make a build or deployment depend on them already existing.

## Adding a tool

1. Create the view in `frontend/src/views/`, with a `Card` as its outer element. `App.jsx` already sets page width and padding, so don't add your own.
2. Add its label, `/tools/<tool>` path, and view to `TOOLS` in `App.jsx`. The sidebar and URL then work. No backend page route is needed.
3. Put any API routes in `backend/main.py` **above** the `/{page_path:path}` route, which must stay last because it matches every GET path.
4. If the tool isn't finished, say so in the UI. Don't show a working-looking button that does nothing.

## Mistakes already made here

- **File picker didn't open:** the file input was inside a `<button>`, and the button's click handler called `preventDefault()`. Use `FilePicker`. Never nest inputs in buttons.
- **Blank page:** a view used `useState` without importing it. `npm run build` does **not** catch this; only opening the page does.
- **Tool URLs returned 404:** the selected tool was kept only in React state. The URL decides which tool is shown.
- **Styling depended on the internet:** Tailwind was loaded from a CDN script. It is built through `postcss.config.js`; don't add the CDN script back.
- **Colors with opacity did nothing:** Tailwind can't apply opacity to these CSS variable colors (`bg-primary/90`). Use a solid color or `hover:brightness-90`.
- **A local copy of `Card` in `App.jsx`:** reuse the existing component and fix its import instead.
- **Work reported as "fixed" and "tested" when it wasn't:** see below.

## Before saying something is done

1. Build the frontend and run the backend tests.
2. Open **every** `/tools/...` page directly by URL and check the browser console for errors.
3. Click through the feature you changed, including choosing a file if it has a picker.
4. Report only what you actually checked, and say what you didn't.

## Code Style

- **Python:** PEP 8, `snake_case`, type hints.
- **Frontend:** follow `frontend/.prettierrc`. Views use the components in `ui/` instead of raw `<button>`, `<input>`, or `<select>`. If one is missing, add it to `ui/`.
- Use theme classes, not inline styles or hardcoded colors.

## Guardrails

- **Scope:** Change only what was asked. No unrelated refactoring.
- **Dependencies:** Ask before adding any package.
- **Bugs:** Reproduce the problem and find its cause before changing code.
- **Secrets:** Never modify or commit `.env` files, API keys, or credentials.
- **Access:** The app has no login. It is for the home network only; never expose it to the internet.
- **Docs:** If you change how the app is run or deployed, update this file and `README.md` in the same change.
