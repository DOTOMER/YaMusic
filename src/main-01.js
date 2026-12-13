const yaMusic_cleanProfile = yaMusic_path.join(yaMusic_electron.app.getPath("appData"),"YaMusic-Standalone-586");
yaMusic_fs.mkdirSync(yaMusic_cleanProfile,{recursive:true});
yaMusic_electron.app.setPath("userData",yaMusic_cleanProfile);
yaMusic_electron.app.setPath("sessionData",yaMusic_cleanProfile);
