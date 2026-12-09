import { contextBridge, ipcRenderer } from "electron";

// The only bridge between the sandboxed UI and Node. Keep it small and typed.
const api = {
  platform: process.platform,
  window: {
    minimize: () => ipcRenderer.send("window:minimize"),
    close: () => ipcRenderer.send("window:close"),
  },
};

contextBridge.exposeInMainWorld("daylab", api);

export type DayLabBridge = typeof api;
