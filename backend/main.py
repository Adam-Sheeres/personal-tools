from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
from PIL import Image
import uuid
from typing import Optional
import time
from datetime import datetime, timedelta
import threading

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
    return FileResponse("frontend/index.html")

@app.post("/convert")
async def convert_image(file: UploadFile = File(...), target_format: Optional[str] = None):
    # Generate unique filename
    file_id = str(uuid.uuid4())
    # Use a sanitized version of the filename
    filename = file.filename.replace(" ", "_").replace("/", "_")
    input_path = os.path.join(UPLOAD_DIR, f"input_{file_id}_{filename}")
    
    try:
        # Save uploaded file
        with open(input_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Open image to detect type and perform conversion
        try:
            with Image.open(input_path) as img:
                # Determine target format
                target_ext = target_format.lower() if target_format else "jpg"
                if target_ext not in ["jpg", "jpeg", "png", "webp"]:
                    target_ext = "jpg"
                
                output_filename = f"output_{file_id}.{target_ext}"
                output_path = os.path.join(UPLOAD_DIR, output_filename)
                
                # Handle conversion logic
                # If converting to JPG/JPEG, we must ensure it's in RGB mode
                # This handles PNGs with transparency (RGBA) or indexed colors (P)
                if target_ext in ["jpg", "jpeg"]:
                    img = img.convert("RGB")
                
                # Save the image
                img.save(output_path, target_ext)
                print(f"Successfully converted {input_path} to {output_path}")
                
                # Cleanup input file
                if os.path.exists(input_path):
                    os.remove(input_path)
                
                return {
                    "message": "Conversion successful",
                    "download_url": f"/download/{output_filename}",
                    "filename": output_filename
                }
        except (IOError, SyntaxError) as e:
            # This usually happens if the file is not a valid image
            if os.path.exists(input_path):
                os.remove(input_path)
            print(f"Image error: {e}")
            raise HTTPException(status_code=400, detail="The uploaded file is not a valid image.")
        except Exception as e:
            print(f"Processing error: {e}")
            raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")
            
    except Exception as e:
        if os.path.exists(input_path):
            os.remove(input_path)
        print(f"Unexpected error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/download/{filename}")
async def download_file(filename: str):
    file_path = os.path.join(UPLOAD_DIR, filename)
    if os.path.exists(file_path):
        return FileResponse(file_path, media_type="application/octet-stream", filename=filename)
    else:
        raise HTTPException(status_code=404, detail="File not found")
