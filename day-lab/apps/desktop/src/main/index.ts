import { app, BrowserWindow, ipcMain, shell } from "electron";
import { join } from "node:path";

const CONSOLE_SIZE = { width: 1120, height: 700 };

function createConsoleWindow() {
  const win = new BrowserWindow({
    ...CONSOLE_SIZE,
    minWidth: 900,
    minHeight: 600,
    show: false,
    // Frameless + transparent so the rounded plastic chassis IS the window.
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    hasShadow: false,
    resizable: true,
    title: "Day Lab",
    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.once("ready-to-show", () => win.show());

  // Never let the renderer open arbitrary windows.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) void shell.openExternal(url);
    return { action: "deny" };
  });

  if (process.env.ELECTRON_RENDERER_URL) {
    void win.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    void win.loadFile(join(__dirname, "../renderer/index.html"));
  }
  return win;
}

ipcMain.on("window:minimize", (e) => BrowserWindow.fromWebContents(e.sender)?.minimize());
ipcMain.on("window:close", (e) => BrowserWindow.fromWebContents(e.sender)?.close());

app.whenReady().then(() => {
  createConsoleWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createConsoleWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
