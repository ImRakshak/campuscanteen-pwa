# Campus Canteen PWA

A responsive Progressive Web Application demo for a campus canteen. Students can browse a menu, add items to a cart, change quantities, place demo orders, and view order history. Cart and order history are stored in browser Local Storage.

## Technologies
- HTML5: semantic page structure
- CSS3: responsive user interface
- JavaScript: menu, cart, checkout and order history
- Web App Manifest: installable app metadata
- Service Worker: caches app files for offline use
- Local Storage: saves cart and demo orders locally
- GitHub Pages: static hosting

## Run locally
A service worker requires HTTPS or localhost. From this folder, run a local server, for example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Publish on GitHub Pages
1. Create a GitHub repository named `campus-canteen-pwa`.
2. Upload all files and folders from this project to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your URL will be:
   `https://YOUR-GITHUB-USERNAME.github.io/campus-canteen-pwa/`

Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

## Important limitation
This is a front-end demonstration. Orders are stored only in the current browser/device; it does not send orders to canteen staff or process payments. A real deployment would need a backend API, database, authentication and payment integration.
