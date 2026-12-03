const { app, BrowserWindow } = require("electron");
const path = require("path");
const fs = require("fs");

function createWindow() {
  const win = new BrowserWindow({ width: 1400, height: 900, title: "CircuitLab",
    webPreferences: { contextIsolation: true, nodeIntegration: false } });
  // Packagé : ./web ; en développement : ../web/dist (build web requis).
  const packaged = path.join(__dirname, "web", "index.html");
  const dev = path.join(__dirname, "..", "web", "dist", "index.html");
  win.loadFile(fs.existsSync(packaged) ? packaged : dev);
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
