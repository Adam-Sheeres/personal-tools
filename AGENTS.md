# AGENTS.md

This file provides context, rules, and instructions for AI coding assistants and autonomous agents working within this repository.

## Project Overview

* **Project Name:** personal-tools
* **Description:** This application consists of a few personal tools for miscelaneous tasks, such as file conversion, pdf work, etc.
* **Tech Stack:**
  * Backend: Python
  * Framework: FastAPI
  * Image Processing: Pillow
  * Web Server: Uvicorn

## Setup & Commands

Use these commands to build, test, and run the project locally:

* **Install Dependencies:** `pip install -r backend/requirements.txt`
* **Create a Virtual Environment:** `python -m venv venv`
* **Run Tests:** `npm test`
* **Lint & Format:** `npm run lint`

## Code Style & Conventions

* **Formatting:** Follow the rules defined in `.prettierrc` and `.eslintrc`.
* **Naming:** Use `camelCase` for variables and functions, `PascalCase` for components and classes, and `UPPER_SNAKE_CASE` for constants.
* **Typing:** Prefer strict TypeScript types; avoid using `any` unless strictly necessary and documented.
* **Modularity:** Keep functions small and single-purpose. Extract reusable logic into custom hooks or utility files.

## Architecture & Directory Structure

* `/src/components` - Reusable UI components.
* `/src/pages` or `/src/app` - Route definitions and page-level views.
* `/src/lib` or `/src/utils` - Helper functions, API clients, and shared logic.
* `/tests` - Unit and integration tests mirroring the `/src` structure.

## Agent Guidelines & Guardrails

* **Testing:** Always write or update unit tests when modifying core business logic or fixing bugs. Ensure all tests pass before concluding a task.
* **Dependencies:** Do not install new third-party packages without explicitly asking for confirmation first.
* **Safety:** Never modify or commit `.env` files, API keys, or sensitive credentials.
* **Scope:** Keep changes focused on the specific task requested. Avoid unrelated refactoring unless explicitly asked.
