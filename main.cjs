
'use strict';

const { app, BrowserWindow } = require('electron');
const path = require('node:path');

let mainWindow;

const appIcon = path.join(__dirname, 'icons', 'rafiq.ico');

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1180,
    height: 850,
    minWidth: 760,
    minHeight: 620,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#0b121b',
    title: 'رفيق المذاكرة',
    icon: appIcon,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  if (process.platform === 'win32') {
    mainWindow.setIcon(appIcon);
  }

  mainWindow.removeMenu();

  mainWindow.once('ready-to-show', () => mainWindow.show());

  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.executeJavaScript(`(() => {
      const status = document.getElementById('offlineStatus');
      if (status) status.textContent = '✓ نسخة الكمبيوتر تعمل محليًا دون إنترنت، وبياناتك محفوظة على هذا الجهاز';
      const installButton = document.getElementById('installApp');
      if (installButton) installButton.style.display = 'none';
    })();`).catch(() => {});
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.nagi.rafiqalmuzakara');
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
