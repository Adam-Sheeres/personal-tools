# AGENTS.md

This file provides context, rules, and instructions for AI coding assistants and autonomous agents working within this repository.

## Project Overview

- **Project Name:** personal-tools
- **Description:** This application consists of a few personal tools for miscellaneous tasks, such as image conversion (WebP to JPG, etc.), file processing, and other utility functions.
- **Tech Stack:**
  - Backend: Python, FastAPI, Pillow
  - Frontend: React, Vite, Tailwind CSS
  - Deployment: Docker, Docker Compose

## Setup & Commands

Use these commands to build, test, and run the project locally:

- **First-Time Dependency Install:**
  - Backend: `pip install -r backend/requirements.txt`
  - Frontend: `npm --prefix frontend install`
- **Run Locally on `http://localhost:8000` (2 commands — built UI served by FastAPI):**
  1. `npm --prefix frontend run build`
  2. `python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload`
- **Run Locally with Vite Hot Reload on `http://localhost:5173` (2 commands, separate terminals):**
  1. `python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload`
  2. `npm --prefix frontend run dev`
- **Windows PowerShell Note:** If `npm` fails with a `.ps1` execution-policy error, use `npm.cmd` instead (e.g., `npm.cmd --prefix frontend run build`).
- **Run with Docker:** `docker-compose up --build -d` (requires `frontend/dist` to be built first unless the Dockerfile builds it)
- **Stop Docker:** `docker-compose down`

## Code Style & Conventions

- **Formatting:** Follow standard PEP 8 guidelines for Python.
- **Naming:** Use `snake_case` for Python variables and functions.
- **Typing:** Use Python type hints where possible.
- **Modularity:** Keep backend routes and processing logic separated. Use utility functions for heavy image manipulation.
- **Frontend Imports:** Components in `frontend/src/components/common/` or `frontend/src/components/layout/` must import UI primitives from `../ui/*` (not `./ui/*`). Views in `frontend/src/views/` import from `../components/...`. Always verify with `npm --prefix frontend run build` after frontend edits.
- **Frontend Serving & Proxy:** Do not open `frontend/index.html` directly via `file://` or serve unbundled `.jsx` from FastAPI—browsers require Vite to bundle JSX and bare module imports (`react`, etc.). FastAPI serves `frontend/dist/index.html` and mounts `frontend/dist/assets` at `/assets` on port `8000`. In Vite dev mode (port `5173`), `frontend/vite.config.js` proxies `/convert`, `/download`, and `/api` to `http://localhost:8000`.

## Architecture & Directory Structure

- `/backend` - FastAPI API, requirements, and logic (`main.py` serves API routes and `frontend/dist` assets).
- `/frontend` - React application (Vite).
  - `/src/components/ui` - Base UI primitives (`Button`, `Card`).
  - `/src/components/common` - Shared widgets (`SearchBar`, `ToolItem`).
  - `/src/components/layout` - App shell (`Header`, `Sidebar`).
  - `/src/views` - Tool-specific views (`Converter`).
  - `/src/theme.js` - Centralized color and theme configuration (mirrored in `:root` CSS variables in `src/index.css` and `index.html`).
  - `/dist` - Production Vite build output served by FastAPI on `http://localhost:8000`.
- `/uploads` - Temporary storage for processed files (cleaned automatically).
- `Dockerfile` - Container configuration.
- `docker-compose.yml` - Orchestration for local and server deployment.

## Agent Guidelines & Guardrails

- **Testing:** Ensure the conversion logic handles common errors (e.g., non-image files) gracefully. After frontend changes, run `npm --prefix frontend run build` (or `npm.cmd` in Windows PowerShell) to catch broken imports or bundle errors.
- **Dependencies:** Do not install new third-party packages without explicitly asking for confirmation first.
- **Safety:** Never modify or commit `.env` files, API keys, or sensitive credentials.
- **Scope:** Keep changes focused on the specific task requested. Avoid unrelated refactoring unless explicitly asked.
