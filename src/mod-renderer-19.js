  function iZ(){const [mode,setMode]=useWavePreference("mainSkyMode","snow"),[amount,setAmount]=useWavePreference("mainSkyAmount",55),[speed,setSpeed]=useWavePreference("mainSkySpeed",100);
    function skyRange(key,label,value,set,min,max){
      return b.jsxs("label",{className:"wave-mod-field wave-mod-range",children:[b.jsx("span",{children:label+" "+value+"%"}),b.jsx(IslandRange,{type:"range",min,max,step:5,value,onChange:e=>{const n=Number(e.target.value);mainOption(key,n);set(n)}})]});
    }
    return b.jsx(lr,{title:"Эффекты главного окна",icon:b.jsx(dU,{className:"h-4 w-4"}),children:b.jsxs("div",{className:"wave-mod-options",children:[
  b.jsx(WaveSelect,{field:"mainSkyMode",label:"Анимация",value:mode,options:[["off","Выключена"],["snow","Снег"],["rain","Дождь"],["stars","Мерцание звёзд"],["fireflies","Светлячки"]],onChange:x=>{mainOption("mainSkyMode",x);setMode(x)}}),
      mode!=="off"&&skyRange("mainSkyAmount","Густота",amount,setAmount,5,100),
      mode!=="off"&&skyRange("mainSkySpeed","Скорость",speed,setSpeed,20,200),
      ]})});
