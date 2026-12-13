  async function saveThemeAccent(hex,enabled,setEnabled,setColor){
    if(!/^#[0-9a-f]{6}$/i.test(hex)) return;
    await window.yaMusic.setStorageValue("custom-themes/accent",hex);
    setColor(hex);
    if(!enabled){
      await window.yaMusic.setStorageValue("custom-themes/enabled",true);
      setEnabled(true);
    }
    await U2();
  }
