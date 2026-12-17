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
- **Run Locally (2 commands — Vite Dev Server + FastAPI):**
  1. `python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload`
  2. `npm run dev` (runs on port 5173)
- **Run with Docker:** `docker-compose up --build -d`
- **Stop Docker:** `docker-compose down`

## Code Style & Conventions

- **Formatting:** Follow standard PEP 8 guidelines for Python.
- **Naming:** Use `snake_case` for Python variables and functions.
- **Typing:** Use Python type hints where possible.
- **Modularity:** Keep backend routes and processing logic separated. Use utility functions for heavy image manipulation.
- **Frontend Imports:** Components in `frontend/src/components/common/` or `frontend/src/components/layout/` must import UI primitives from `../ui/*` (not `./ui/*`). Views in `frontend/src/views/` import from `../components/...`. Always verify with `npm --prefix frontend run build` after frontend edits.
- **Component Library Rule:** Never use basic HTML elements (`<button>`, `<input>`, `<select>`, etc.) or raw inline styles directly in JSX. Always check the component library first: `/src/components/ui/` for primitives (Button, Card) and `/src/components/layout/` for structural components (Header, Sidebar). If no suitable component exists, create one in the appropriate folder before using it. This ensures consistency, theme integration via CSS variables, and maintainable design patterns.

## Architecture & Directory Structure

- `/backend` - FastAPI API, requirements, and logic (`main.py` serves API routes and `frontend/dist` assets).
- `/frontend` - React application (Vite).
  - `/src/components/ui` - Base UI primitives (`Button`, `Card`, `FilePicker`, `Select`).
  - `/src/components/common` - Shared widgets (`SearchBar`, `ToolItem`).
  - `/src/components/layout` - App shell (`Header`, `Sidebar`).
  - `/src/views` - Tool-specific views (`Converter`, `Upscaler`, `PDFTool`, `ImageTextExtractor`).
  - `/src/App.jsx` - The `TOOLS` list: each tool's label, `/tools/<tool>` path, and view. Add new tools here.
  - `/src/index.css` - Theme colors as `:root` CSS variables, exposed as Tailwind classes (`bg-primary`, `border-border`) in `tailwind.config.js`.
  - `/dist` - Production Vite build output served by FastAPI on `http://localhost:8000`.
- `/uploads` - Temporary storage for processed files (cleaned automatically).
- `Dockerfile` - Container configuration.
- `docker-compose.yml` - Orchestration for local and server deployment.

## Agent Guidelines & Guardrails

- **Testing:** Run `python -m unittest discover tests` after backend changes. Ensure the conversion logic handles common errors (e.g., non-image files) gracefully. After frontend changes, run `npm --prefix frontend run build` (or `npm.cmd` in Windows PowerShell) to catch broken imports or bundle errors.
- **Dependencies:** Do not install new third-party packages without explicitly asking for confirmation first.
- **Safety:** Never modify or commit `.env` files, API keys, or sensitive credentials.
- **Scope:** Keep changes focused on the specific task requested. Avoid unrelated refactoring unless explicitly asked.
