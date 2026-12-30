const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1320, height: 820, minWidth: 980, minHeight: 640,
    backgroundColor: '#090d16',
    title: 'XtreamDesk IPTV',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile('index.html');
}

ipcMain.handle('xtream:request', async (_event, rawUrl) => {
  let url;
  try { url = new URL(rawUrl); } catch { throw new Error('Geçersiz sunucu adresi.'); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Yalnızca HTTP/HTTPS adresleri desteklenir.');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(url.toString(), {
      signal: controller.signal,
      headers: { 'User-Agent': 'XtreamDesk/1.0' }
    });
    const body = await response.text();
    if (!response.ok) throw new Error(`Sunucu hatası: HTTP ${response.status}`);
    return body;
  } catch (e) {
    throw new Error(e.name === 'AbortError' ? 'Sunucu zaman aşımına uğradı.' : (e.message || 'Sunucuya bağlanılamadı.'));
  } finally { clearTimeout(timer); }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
