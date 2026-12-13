    const [rpc,setRpc]=v.useState("waiting");
    v.useEffect(()=>{
      let active=true;
      const check=()=>window.yaMusic.rpcStatus().then(x=>{if(active)setRpc(x)}).catch(()=>{if(active)setRpc("error")});
      check();const timer=setInterval(check,2000);
      return ()=>{active=false;clearInterval(timer)};
    },[]);
    const rpcMessages={offline:"Нет соединения с Discord. Откройте приложение Discord.",waiting:"Для проверки включите трек.",confirmed:"Discord подтвердил кнопку YaMusic.",missing:"Discord принял статус без кнопки YaMusic.",sent:"Статус отправлен. Discord не вернул список кнопок.",track:"Отправлен только трек.",disabled:"Интеграция выключена.",error:"Не удалось обновить статус Discord."};
