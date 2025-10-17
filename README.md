1. REDIRECT TO YOUR PROJECT IN THE CONSOLE

2. CREATE A FILE THAT ENDS WITH .JS

3. INITIALIZE THE PROJECT
npm init -y
4. INSTALL ELECTRON
npm install electron --save-dev

5. PUT THIS CODE INSIDE THE .JS FILE

const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
    }
  });

  // Change this URL to whatever website you want
  win.loadURL('https://example.com');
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

6. TYPE IN THE CONSOLE
npm start
