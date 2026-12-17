"""Run from the repo root: python -m unittest discover tests (needs httpx)."""

import io
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi.testclient import TestClient
from PIL import Image

from backend.main import app

client = TestClient(app)


class MainTest(unittest.TestCase):
    def test_tool_paths_serve_the_app(self):
        home = client.get("/")
        for path in ("image-converter", "upscaler", "text-extraction", "pdf-tool"):
            page = client.get(f"/tools/{path}", follow_redirects=False)
            self.assertEqual((page.status_code, page.content), (200, home.content))

    def test_missing_files_are_still_404(self):
        self.assertEqual(client.get("/assets/nope.js").status_code, 404)
        self.assertEqual(client.get("/download/nope.jpg").status_code, 404)

    def test_convert_and_download(self):
        source = io.BytesIO()
        Image.new("RGBA", (4, 4), "red").save(source, "PNG")
        for target, expected in (("jpg", "JPEG"), ("png", "PNG"), ("webp", "WEBP")):
            result = client.post(
                "/convert",
                files={"file": ("a.png", source.getvalue())},
                data={"target_format": target},
            )
            self.assertEqual(result.status_code, 200)
            download = client.get(result.json()["download_url"])
            self.assertEqual(Image.open(io.BytesIO(download.content)).format, expected)

    def test_non_image_is_rejected(self):
        result = client.post("/convert", files={"file": ("a.png", b"not an image")})
        self.assertEqual(result.status_code, 400)


if __name__ == "__main__":
    unittest.main()
