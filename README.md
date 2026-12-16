# Personal Tools

A collection of personal tools for common tasks like image conversion.

## Features

- WebP to JPG conversion (and other formats)
- Simple UI
- Containerized deployment

## How to run

1. Make sure you have Docker and Docker Compose installed.
2. Run the project:

   ```bash
   docker-compose up --build -d
   ```

3. Access the UI at `http://localhost:8000` (or the IP of your server).

Note: The frontend currently assumes the backend is running on the same host at port 8000.
