electron.ipcMain.on("YAMUSIC_AUTH_BACK_FALLBACK", (event) => {
  const frame = event.senderFrame;
  if (!frame || frame.parent) return;
  const page = new URL(frame.url);
  if (page.origin !== "https://passport.yandex.ru" ||
      !/^\/(?:auth|pwl-yandex\/auth)(?:\/|$)/.test(page.pathname)) return;
  const window = electron.BrowserWindow.fromWebContents(event.sender);
  if (window) {
    loadURL(window).catch(() => {
      lifecycleLogger.debug("Could not return from the account screen");
    });
  }
});
