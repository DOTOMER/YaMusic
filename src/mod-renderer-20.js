  async function resetModPreferences(){
    if(!await window.yaMusic.resetPreferences())return;
    const db=await wallDB;
    await new Promise((resolve,reject)=>{
      const tx=db.transaction("images","readwrite");
      tx.oncomplete=resolve;
      tx.onabort=()=>reject(tx.error);
      const images=tx.objectStore("images");
      images.delete("photo");
      images.delete("player-photo");
    });
    localStorage.removeItem("ya-element-colors-v1");
    location.reload();
  }
  function ResetModButton(){
    const [busy,setBusy]=v.useState(false);
    return b.jsx(Rt,{type:"button",variant:"outline",disabled:busy,
      className:"text-foreground flex-1",style:{fontSize:13,marginRight:8},
      onClick:async()=>{
        if(busy)return;
        setBusy(true);
        try{await resetModPreferences()}
        catch{window.alert("Не удалось сбросить все настройки. Повторите попытку.")}
        finally{setBusy(false)}
      },children:busy?"Подождите…":"Сбросить все настройки"});
  }
  const cZ = !1;
