/*****************************************************************************
 * @file tester.mjs
 * @description Reality Modeling Project - Electron JS file
 * Provides the testing environment using the Electron system.
 * Remember to install it with the NPM command: npm i -g electron
 * @author Mikel Salazar
  *****************************************************************************/

// Load the necessary elements from the electron framework
import { app, BrowserWindow } from 'electron';

// Disable security warnings for now
process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true';

/** Creates the window. */
function createWindow () {
	const win = new BrowserWindow({ width: 800, height: 600,
		show: false, // Start hidden
		fullScreen: true,
		darkTheme: true,
		autoHideMenuBar: true,
		webPreferences: {
			devTools:true,
			nodeIntegration: false
		}
	});
	win.loadFile('../tests/index.html');
	win.webContents.openDevTools();
	win.once('ready-to-show', () => { win.maximize(); win.show(); });
}

// Create the window when ready
app.whenReady().then(createWindow)

// Close the app when the window is closed
app.on('window-all-closed', () => { app.quit() });

// Create the window on activation
app.on('activate', () => { 
	if (BrowserWindow.getAllWindows().length === 0) createWindow();
});