  electron.ipcMain.handle("yaMusic.resetPreferences", async event => {
    const parent=electron.BrowserWindow.fromWebContents(event.sender);
    if(!parent || event.senderFrame!==event.sender.mainFrame) return false;
    const answer=await electron.dialog.showMessageBox(parent,{
      type:"warning",title:"YaMusic",message:"Сбросить все настройки мода?",
      detail:"Будут сброшены оформление, фоны, цвета элементов, папка загрузки и остальные настройки YaMusic. Аккаунт, библиотека и скачанные файлы сохранятся. Окно перезагрузится. Для изменения системной панели может потребоваться перезапуск приложения.",
      buttons:["Отмена","Сбросить всё"],defaultId:0,cancelId:0,noLink:true
    });
    if(answer.response!==1)return false;
    const temp=settingsFilePath+".reset.tmp";
    fs.writeFileSync(temp,JSON.stringify({downloadFolderPath:defaultDownloadPath},null,2),{mode:0o600});
    fs.renameSync(temp,settingsFilePath);
    return true;
  });
