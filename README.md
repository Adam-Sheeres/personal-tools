# Personal Tools

A collection of personal tools for common tasks like image conversion.

## Features

- WebP to JPG conversion (and other formats)
- Simple UI
- Containerized deployment

## Development & Reloading

### Local Development (Recommended for Coding)

**First-time setup:**

```bash
pip install -r backend/requirements.txt
npm --prefix frontend install
```

_(On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is disabled.)_

**Run Everything on One Port (`http://localhost:8000`, 1 command):**

```bash
python dev.py
```

Then open **`http://localhost:8000`** in your browser.

- **Single port (`8000`):** FastAPI serves both the React UI (`frontend/dist`) and the backend API (`/convert`, `/download`).
- **Auto-reloads on changes:** Backend changes reload automatically via `uvicorn --reload`; frontend changes rebuild `frontend/dist` automatically via `vite build --watch` (refresh the browser tab to see frontend edits).
- **Clean shutdown:** Stopping `dev.py` (`Ctrl+C` or closing the terminal) automatically terminates all child processes (backend reloader, worker, and Vite watcher) so nothing is left lingering on port `8000`.

<details>
<summary>Alternative: Run manually without dev.py (2 commands)</summary>

1. **Build the Frontend:**

   ```bash
   npm --prefix frontend run build
   ```

2. **Start the Backend:**

   ```bash
   python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
   ```

   Then open `http://localhost:8000` in your browser.

</details>

### Docker Development

1. **Build the Frontend & Start the Project:**

   ```bash
   npm --prefix frontend run build
   docker-compose up --build -d
   ```

2. **Reloading Changes:**
   Changes to your code files won't take effect automatically in a standard Docker container unless volumes are mapped for the source code. To apply changes (rebuild the frontend if you edited files in `frontend/`):

   ```bash
   npm --prefix frontend run build
   docker-compose up --build -d
   ```

   _(This will rebuild the image and restart the container with your new code)._

## Deployment

To push to your home server:

1. Build the frontend locally (`npm --prefix frontend run build`) so `frontend/dist` is included, or build it before packaging.
2. Copy the project folder to your server.
3. Run `docker-compose up --build -d`.
4. Access the UI via your server's IP address on port `8000`.

Note: The frontend uses relative paths to communicate with the backend, so it works seamlessly on any host.
