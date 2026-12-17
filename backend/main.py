from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, UnidentifiedImageError
import shutil
import os
import warnings
import uuid
from typing import Optional
import time
from datetime import datetime, timedelta
import threading

# Suppress deprecation warnings from older PIL/Pillow packages
warnings.filterwarnings("ignore", category=DeprecationWarning)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Cleanup task to delete files older than 1 hour
def cleanup_uploads():
    while True:
        time.sleep(3600)  # Run every hour
        now = datetime.now()
        for filename in os.listdir(UPLOAD_DIR):
            file_path = os.path.join(UPLOAD_DIR, filename)
            if os.path.isfile(file_path):
                file_age = datetime.fromtimestamp(os.path.getmtime(file_path))
                if now - file_age > timedelta(hours=1):
                    try:
                        os.remove(file_path)
                        print(f"Deleted old file: {filename}")
                    except Exception as e:
                        print(f"Error deleting {filename}: {e}")

# Start cleanup thread
threading.Thread(target=cleanup_uploads, daemon=True).start()

app = FastAPI(title="Personal Tools API")

# Enable CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def read_index():
    # Serve the built Vite frontend from frontend/dist
    dist_path = "frontend/dist/index.html"
    if os.path.exists(dist_path):
        return FileResponse(dist_path)

    return {
        "message": "Frontend not built. Run 'npm --prefix frontend run build' to serve from FastAPI, or run 'npm --prefix frontend run dev' for the Vite dev server."
    }

# Tool routes with unique paths
@app.get("/tools/image-converter")
async def get_image_converter():
    """Redirect image converter requests to the main app with tool-specific path."""
    return JSONResponse(
        status_code=307,
        headers={"Location": "/"},
    )

@app.get("/tools/upscaler")
async def get_upscaler():
    """Upscaler tool - placeholder route."""
    return JSONResponse(
        status_code=302,
        headers={"Location": "/"},
    )

@app.get("/tools/pdf-tool")
async def get_pdf_tool():
    """PDF Tool - placeholder route."""
    return JSONResponse(
        status_code=302,
        headers={"Location": "/"},
    )

SUPPORTED_FORMATS: dict[str, tuple[Optional[str], str]] = {
    "jpg": ("RGB", "JPEG"),
    "jpeg": ("RGB", "JPEG"),
    "png": (None, "PNG"),
    "webp": ("RGBA", "WEBP"),
}


def normalize_extension(ext: Optional[str]) -> str:
    """Normalize a target file extension to lowercase without a leading dot."""
    if ext:
        return ext.strip().lstrip(".").lower()
    return "jpg"


def convert_image_file(input_path: str, output_path: str, target_ext: str) -> None:
    """Convert an image on disk to the specified target format."""
    target_mode, pil_format = SUPPORTED_FORMATS[target_ext]
    with Image.open(input_path) as img:
        if target_mode:
            converted = img.convert(target_mode)
        elif img.mode == "CMYK":
            converted = img.convert("RGB")
        else:
            converted = img
        converted.save(output_path, format=pil_format)


@app.post("/convert")
async def convert_image(
    file: UploadFile = File(...),
    target_format: Optional[str] = Form(None),
):
    target_ext = normalize_extension(target_format)
    if target_ext not in SUPPORTED_FORMATS:
        supported = ", ".join(SUPPORTED_FORMATS.keys())
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported format '{target_format}'. Supported formats: {supported}",
        )

    file_id = str(uuid.uuid4())
    safe_name = os.path.basename(file.filename or "upload").replace(" ", "_")
    input_path = os.path.join(UPLOAD_DIR, f"input_{file_id}_{safe_name}")
    output_filename = f"output_{file_id}.{target_ext}"
    output_path = os.path.join(UPLOAD_DIR, output_filename)

    try:
        with open(input_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        convert_image_file(input_path, output_path, target_ext)
        return {
            "message": "Conversion successful",
            "download_url": f"/download/{output_filename}",
            "filename": output_filename,
        }
    except (UnidentifiedImageError, IOError, SyntaxError) as exc:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is not a valid image.",
        ) from exc
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Processing error: {str(exc)}",
        ) from exc
    finally:
        if os.path.exists(input_path):
            try:
                os.remove(input_path)
            except OSError:
                pass


@app.get("/download/{filename}")
async def download_file(filename: str):
    uploads_abs = os.path.abspath(UPLOAD_DIR)
    file_path = os.path.abspath(os.path.join(uploads_abs, filename))
    if not file_path.startswith(uploads_abs + os.sep) or not os.path.isfile(file_path):
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(
        file_path,
        media_type="application/octet-stream",
        filename=os.path.basename(file_path),
    )

@app.get("/assets/{file_path:path}")
async def serve_built_assets(file_path: str):
    assets_dir = os.path.abspath("frontend/dist/assets")
    full_path = os.path.abspath(os.path.join(assets_dir, file_path))
    if not full_path.startswith(assets_dir + os.sep) or not os.path.isfile(full_path):
        raise HTTPException(status_code=404, detail="Asset not found")
    return FileResponse(full_path)

# Fallback static mount if frontend/dist already exists at startup
if os.path.exists("frontend/dist"):
    app.mount("/static", StaticFiles(directory="frontend/dist"), name="static")
elif os.path.exists("frontend"):
    app.mount("/static", StaticFiles(directory="frontend"), name="static")