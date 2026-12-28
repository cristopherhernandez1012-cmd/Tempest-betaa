const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('tempest', {
  minimize: () => ipcRenderer.send('win:minimize'),
  maximize: () => ipcRenderer.send('win:maximize'),
  close: () => ipcRenderer.send('win:close'),
  sysInfo: () => ipcRenderer.invoke('sys:info')
});