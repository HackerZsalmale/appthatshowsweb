const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1000, // Szelesseg
    height: 700, // Magassag
    webPreferences: {
      nodeIntegration: false,
    }
  });

 // Melyik oldalt toltse be
  win.loadURL('https://hackerzsalmale.github.io/kovacsanna');
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
