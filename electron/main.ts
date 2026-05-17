import { app, BrowserWindow, shell } from "electron";
import path from "path";

// Is the app running in development mode?
// const isDev = process.env.NODE_ENV === "development";
const isDev = !app.isPackaged;

let mainWindow: BrowserWindow | null = null;

function createWindow(): void {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 420,
    height: 680,
    // Makes the window frameless (no title bar)
    frame: false,
    // Makes the window background transparent
    transparent: true,
    // Always float on top of other windows
    alwaysOnTop: true,
    // Where to look for the preload script
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      // Allows the renderer to use Node APIs via preload
      contextIsolation: true,
      // Disabled for security — use IPC instead
      nodeIntegration: false,
    },
    // Skip showing in taskbar (optional for widget feel)
    skipTaskbar: false,
    // Start position
    x: 100,
    y: 100,
  });

  // In development, load from Next.js dev server
  if (isDev) {
    mainWindow.loadURL("http://localhost:3000");
    // Open DevTools so we can debug
    mainWindow.webContents.openDevTools({ mode: "detach" });
  } else {
    // In production, load the exported static Next.js files
    mainWindow.loadFile(path.join(__dirname, "../out/index.html"));
  }

  // Open external links in the system browser, not Electron
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  // Cleanup reference when window is closed
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

// Electron is ready — create the window
app.whenReady().then(() => {
  createWindow();

  // macOS: re-create window when dock icon is clicked and no windows open
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit on all windows closed (except macOS)
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
