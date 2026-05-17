import { contextBridge, ipcRenderer } from "electron";

// Expose a safe, controlled API to the renderer (React app)
// This is the ONLY way the renderer should talk to Electron
contextBridge.exposeInMainWorld("electronAPI", {
  // We'll add IPC methods here in later steps
  // Example: send: (channel: string, data: unknown) => ipcRenderer.send(channel, data)
  ping: () => ipcRenderer.invoke("ping"),
});
