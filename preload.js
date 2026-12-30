const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('xtreamDesk', {
  request: (url) => ipcRenderer.invoke('xtream:request', url)
});
