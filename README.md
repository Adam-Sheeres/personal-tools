# Personal Tools

A collection of personal tools for common tasks like image conversion.

## Features

- WebP to JPG conversion (and other formats)
- Simple UI
- Containerized deployment

## Development & Reloading

### Local Development (Fastest for coding)

1. **Install Dependencies:** `pip install -r backend/requirements.txt`
2. **Start the Backend:**

   ```bash
   python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
   ```

   *The `--reload` flag ensures the server restarts automatically whenever you save a file.*
3. **Frontend:** Open `frontend/index.html` in your browser.

### Docker Development

1. **Start the Project:**

   ```bash
   docker-compose up --build -d
   ```

2. **Reloading Changes:**
   Changes to your code files won't take effect automatically in a standard Docker container unless volumes are mapped for the source code. To apply changes:

   ```bash
   docker-compose up --build -d
   ```

   *(This will rebuild the image and restart the container with your new code).*

## Deployment

To push to your home server:

1. Copy the project folder to your server.
2. Run `docker-compose up -d`.
3. Access the UI via your server's IP address.

Note: The frontend uses relative paths to communicate with the backend, so it works seamlessly on any host.
