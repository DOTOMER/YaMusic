      if(typeof folderPath!=="string" || !path.isAbsolute(folderPath) || !(await fs.promises.stat(folderPath)).isDirectory())return {success:false,error:"Invalid folder"};
      if(process.platform==="linux"){
        try{
          const uri=require("node:url").pathToFileURL(folderPath).href;
          const env={...process.env};delete env.LD_LIBRARY_PATH;delete env.APPDIR;delete env.APPIMAGE;
          await require("node:util").promisify(require("node:child_process").execFile)("/usr/bin/busctl",["--user","call","org.freedesktop.FileManager1","/org/freedesktop/FileManager1","org.freedesktop.FileManager1","ShowFolders","ass","1",uri,""],{env,timeout:5000});
          return {success:true};
        }catch{}
      }
      const failure=await electron.shell.openPath(folderPath);
      if(failure)return {success:false,error:failure};
