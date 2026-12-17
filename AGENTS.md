# AGENTS.md

This file provides context, rules, and instructions for AI coding assistants and autonomous agents working within this repository.

## Project Overview

* **Project Name:** personal-tools
* **Description:** This application consists of a few personal tools for miscellaneous tasks, such as image conversion (WebP to JPG, etc.), file processing, and other utility functions.
* **Tech Stack:**
  * Backend: Python, FastAPI, Pillow
  * Frontend: React, Vite, Tailwind CSS
  * Deployment: Docker, Docker Compose

## Setup & Commands

Use these commands to build, test, and run the project locally:

* **Install Dependencies (Local):** `pip install -r backend/requirements.txt`
* **Run Backend (Local):** `uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload`
* **Run with Docker:** `docker-compose up --build -d`
* **Stop Docker:** `docker-compose down`

## Code Style & Conventions
* **Formatting:** Follow standard PEP 8 guidelines for Python.
* **Naming:** Use `snake_case` for Python variables and functions.
* **Typing:** Use Python type hints where possible.
* **Modularity:** Keep backend routes and processing logic separated. Use utility functions for heavy image manipulation.

## Architecture & Directory Structure
* `/backend` - FastAPI API, requirements, and logic.
* `/frontend` - React application (Vite).
    * `/src/components` - Reusable UI components.
    * `/src/views` - Tool-specific views.
    * `/src/theme.js` - Centralized color and theme configuration.
* `/uploads` - Temporary storage for processed files (cleaned automatically).
* `Dockerfile` - Container configuration.
* `docker-compose.yml` - Orchestration for local and server deployment.

## Agent Guidelines & Guardrails
* **Testing:** Ensure the conversion logic handles common errors (e.g., non-image files) gracefully.
* **Dependencies:** Do not install new third-party packages without explicitly asking for confirmation first.
* **Safety:** Never modify or commit `.env` files, API keys, or sensitive credentials.
* **Scope:** Keep changes focused on the specific task requested. Avoid unrelated refactoring unless explicitly asked.
