    const savingTracks=new Set();
  async function saveSelectedTrack(id){
    if(!/^\d+$/.test(id)||savingTracks.has(id))return;
    savingTracks.add(id);
    const toastId="save-track-"+id;
    try{
      Ye.info("Сохраняю трек…",{className:"ya-save-island",id:toastId});
      const [info,choice]=await Promise.all([H_([id],true),window.yaMusic.getStorageValue("waveDownloadFormat")]);
      const track=info.isErr()?null:info.value.find(x=>String(x.id)===id);
      if(!track||track.available===false)throw Error("Трек недоступен");
      const source=await B_(track.id,Ui.LOSSLESS);
      if(source.isErr())throw Error("Не удалось получить трек");
      const format=waveAudioFormats.includes(choice)?choice:"mp3";
      const result=await window.yaMusic.downloadTrack(source.value,track,"",{format,quickSave:true});
      if(!result?.ok||!result.path)throw Error(result?.error||"Файл не создан");
      const dir=result.path.slice(0,Math.max(result.path.lastIndexOf("/"),result.path.lastIndexOf("\\")));
      Ye.success("Трек сохранён",{className:"ya-save-island",id:toastId,description:result.path.slice(dir.length+1),duration:6500,action:{label:"Открыть папку",onClick:async()=>{try{const opened=await window.yaMusic.openFolder(dir);if(!opened?.success)throw Error()}catch{Ye.error("Не удалось открыть папку",{className:"ya-save-island",description:dir})}}}});
    }catch(error){Ye.error("Не удалось сохранить трек",{className:"ya-save-island",id:toastId,description:error.message})}
    finally{savingTracks.delete(id)}
  }
  document.addEventListener("click",event=>{
    const button=event.target.closest?.("[data-ya-save-track]");
    if(button&&!button.disabled&&button.getAttribute("aria-disabled")!=="true")saveSelectedTrack(button.dataset.yaSaveTrack);
  },true);
function zV() {
