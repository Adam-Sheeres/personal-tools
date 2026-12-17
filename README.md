# Personal Tools

Personal tools in one small web app. Image conversion (JPG, PNG, WebP) works now; upscaling, text extraction, and PDF tools are planned.

FastAPI serves both the API and the React frontend on one port: **8000**.

## Run it on your PC

First time only:

```bash
pip install -r backend/requirements.txt
npm --prefix frontend install
```

_(In PowerShell, use `npm.cmd` if `npm` is blocked.)_

Then:

```bash
python dev.py
```

Open **http://localhost:8000**. Backend changes restart the server and frontend changes rebuild the page; refresh the browser to see them. `Ctrl+C` stops everything.

## Deploy on Proxmox

Everything is built inside Docker, so the server only needs Docker and Git.

1. **Create a container** in Proxmox: Debian, unprivileged, 2 GB RAM, 8 GB disk. Under **Options > Features**, turn on **nesting** and **keyctl**, which Docker needs. Under **Options**, turn on **Start at boot**. (Proxmox recommends a VM for Docker. If the container gives you trouble, the same steps work in a Debian VM.)
2. **Install Docker and Git** in it:

   ```bash
   apt update && apt install -y git curl
   curl -fsSL https://get.docker.com | sh
   ```

3. **Start the app:**

   ```bash
   git clone <your-repo-url> personal-tools
   cd personal-tools
   docker compose up --build -d
   ```

4. Open `http://<container-ip>:8000` from any device on your network. Reserve that IP in your router so it doesn't change.

It starts again by itself after a crash or reboot. Uploaded and converted files are temporary and are deleted after one to two hours.

**Update it** from inside the `personal-tools` folder:

```bash
git pull && docker compose up --build -d
```

**See what's wrong:** `docker compose logs --tail 50`

**Keep it private:** there is no login, so don't forward port 8000 on your router. To use it away from home, connect through a VPN such as Tailscale or WireGuard.
