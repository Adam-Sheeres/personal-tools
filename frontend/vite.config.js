import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No dev server or proxy on purpose: FastAPI serves the build on port 8000.
// Run the app with `python dev.py` from the repo root.
export default defineConfig({
  plugins: [react()],
});
