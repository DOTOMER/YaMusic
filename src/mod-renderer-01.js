  function applyWavePanelPreference(key, value) {
    const root = document.documentElement;
    if (["waveDot","wavePlayed","waveThumb"].includes(key)) {
      let colors = document.getElementById("yamusic-player-colors");
      if (!colors) {
        colors=document.createElement("style");
        colors.id="yamusic-player-colors";
        colors.textContent=":root {}";
        (document.head || root).appendChild(colors);
      }
      colors.sheet.cssRules[0].style.setProperty("--"+key,/^#[0-9a-f]{6}$/i.test(value) ? value : "#ffffff");
    }
    if (key === "waveGlassOpacity" || key === "waveGlassColor") {
      let glass=document.getElementById("ya-glass-palette");
      if(!glass){
        glass=document.createElement("style");
        glass.id="ya-glass-palette";
        glass.textContent="html:root body {--wave-pane:rgb(var(--glass-rgb,15 22 33) / var(--glass-density,.42))}";
        (document.head||root).appendChild(glass);
      }
      const sheet=glass.sheet.cssRules[0].style;
      if(key==="waveGlassColor"){
        const col=/^#[0-9a-f]{6}$/i.test(value)?value:"#0f1621";
        sheet.setProperty("--glass-rgb",col.slice(1).match(/../g).map(x=>parseInt(x,16)).join(" "));
        let controls=document.getElementById("ya-tinted-controls");
        if(!controls){
          controls=document.createElement("style");controls.id="ya-tinted-controls";
          (document.head||root).appendChild(controls);
        }
        controls.textContent=col.toLowerCase()==="#0f1621"?"":`html:root:root:root:root body :where(
 .Tab_root__LUukY:not(.Skeleton_stickyTabs__I_uuk *),[class*="LikesAndHistoryItem_root__"],
 [class*="InStyle_tab__"],[class*="Vibes_tab__"],[class*="AlbumPromoCard_button__"],
 [class*="CarouselControls_control__"],[class*="SearchPage_tab__"],[class*="SearchPage_input__"],
 [class*="MusicHistoryPage_tab__"],[class*="MusicHistoryPage_header__"] button,
 [class*="PlaylistFilters_filter__"],[class*="SearchPlaylistInput_root__"],
 [class*="PlaylistPageHeader_header__"] button:not([class*="Cover"]),[class*="PageHeaderArtist_controls__"] :is(button,a),
 [class*="CommonPageHeader_controls__"] :is(button,a),[class*="InnerHeader_actions__"] button,
 [class*="NavbarDesktop_navigation__"] :is(a,button),[data-test-id^="NAVBAR_NAVIGATION_ITEM_"],
 #mod-sheet-container > button,[aria-label="Меню YaMusic"],[class*="VibeBlock_settingsButton__"] button,
 [class*="VibeSettings_root__"] button,[class*="VibeButton_root__"],[class*="VibeCardView_root__"],
 [class*="NewReleaseCard_button__"],[class*="NewRelease_trailerButton__"],
 [class*="BaseSonataControlsDesktop_sonataButton__"],[class*="FullscreenPlayerDesktopControls_root__"] button,
 [class*="FullscreenPlayerDesktop_closeButton__"],[class*="PlayerBarDesktop"] button:not([data-test-id="FULLSCREEN_PLAYER_BUTTON"],[class*="Cover"]),
 [class*="PlayButtonWithCover_playButton__"],[class*="AlbumCard_controls__"] button,[class*="PlaylistCard_controls__"] button,
 [class*="ArtistCard_controls__"] button,[class*="UpcomingAlbumCard_controls__"] button,
 .TrackModalControls_controlsContainer__UeQb4 button,.TrackModal_closeButton__VLm_R,.TrackModalAlbum_root__ux7J4 > :last-child,
 [data-wave-glass-active]:not([data-test-id^="MY_VIBE_"],[data-test-id="FULLSCREEN_PLAYER_BUTTON"],.Skeleton_stickyTabs__I_uuk *)
):not([data-test-id^="MY_VIBE_"]) {
 --ya-strength:clamp(.24,calc(var(--glass-density,.42) + .09),.88);
 background:radial-gradient(ellipse 75px 45px at var(--wave-light-x,50%) var(--wave-light-y,50%),rgb(255 255 255 / var(--ya-shine,0)),transparent),linear-gradient(155deg,#ffffff21,transparent 58%),rgb(var(--glass-rgb) / var(--ya-strength))!important;
 border-color:rgb(var(--glass-rgb) / .64)!important;
}
html:root:root:root:root body :is([aria-selected=true],[aria-pressed=true],[aria-current=page],.TrackModalControls_controlsContainer__UeQb4 > button:first-child) {
 --ya-strength:clamp(.54,calc(var(--glass-density,.42) + .36),.96)!important;
}
html:root:root:root:root body :is(button,a,[role=tab],[class*="LikesAndHistoryItem_root__"]):is(:hover,:focus-visible) {--ya-shine:.22}
html:root:root:root:root body [data-wave-glass-pressed] {--ya-shine:.35}
html:root:root:root:root body :is(.PlaylistFilters_filter__i2ZUG,.Tab_root__LUukY:not(.Skeleton_stickyTabs__I_uuk *)) .Tab_title__hAYZk,
html:root:root:root:root body .TrackModalControls_controlsContainer__UeQb4 > button:first-child {color:white!important;text-shadow:0 1px 3px #0009}
html:root:root:root:root body :where(.Skeleton_stickyTabs__I_uuk,.TrackModalControls_controlsContainer__UeQb4,.fullscreen-island,
 [class*="BaseSonataControlsDesktop_sonataButtons__"],[class*="FullscreenPlayerDesktopControls_sonataControls__"],
 [class*="ChangeVolume_wrapperSlider__"],[class*="ChangeTimecodeBackground_timecodeGroup__"],
 [class*="UserProfile_dialog__"],[class*="PopoverWithActions_root__"],[class*="VibeSettings_root__"],[class*="PlayQueue_content__"]),
html:root:root:root:root body button[data-test-id="FULLSCREEN_PLAYER_BUTTON"]::before {
 background:linear-gradient(145deg,#ffffff15,#0004),linear-gradient(rgb(var(--glass-rgb) / clamp(.35,var(--glass-density,.42),.85)) 0 100%),#0a0c12bb!important;
}
html:root:root:root:root body .Skeleton_stickyTabs__I_uuk::before {background:linear-gradient(155deg,#fff4,transparent),rgb(var(--glass-rgb) / .78)!important}`;
        if(col.toLowerCase()==="#0f1621")sheet.removeProperty("--glass-tint");
        else sheet.setProperty("--glass-tint",col);
        return;
      }
      const percent = typeof value === "number" && Number.isFinite(value)
        ? Math.min(80, Math.max(20, value)) : 42;
      sheet.setProperty("--glass-density", percent / 100);
    }
    if (key === "waveGlassMotion") root.dataset.waveGlassMotion = value === false ? "off" : "on";
  }

  for (const key of ["waveGlassColor","waveGlassOpacity", "waveGlassMotion","waveDot","wavePlayed","waveThumb"]) {
    window.yaMusic.getStorageValue(key)
      .then((value) => applyWavePanelPreference(key, value)).catch(() => {});
  }
  window.yaMusic.onStorageChanged(applyWavePanelPreference);

  function useWavePreference(key, fallback) {
    const [value, setValue] = v.useState(fallback);
    v.useEffect(() => {
      let mounted = true;
      window.yaMusic.getStorageValue(key).then((saved) => {
        if (mounted && saved !== null && saved !== undefined) setValue(saved);
      }).catch(() => {});
      const unsubscribe = window.yaMusic.onStorageChanged((changed, next) => {
        if (changed === key) setValue(next ?? fallback);
      });
      return () => { mounted = false; unsubscribe(); };
    }, [key]);
    return [value, (next) => {
      setValue(next);
      window.yaMusic.setStorageValue(key, next);
    }];
  }

  function WaveSelect({ field, label, value, options, onChange, disabled }) {
    return b.jsxs("div",{className:"wave-mod-field",children:[
      b.jsx("span",{children:label}),
      b.jsxs(tg,{value:String(value),onValueChange:onChange,disabled,children:[
        b.jsx(rg,{"aria-label":label,"data-wave-field":field,children:b.jsx(ng,{})}),
        b.jsx(og,{align:"end",sideOffset:6,collisionPadding:12,children:options.map(([key,title])=>b.jsx(zi,{value:String(key),children:title},key))})
      ]})
    ]});
  }
  const waveAudioFormats=["mp3","flac","wav","ogg","opus"];
  function WaveDownloadOptions({format,setFormat,disabled}){
    return b.jsx("div",{className:"wave-mod-options",children:b.jsx(WaveSelect,{
      field:"format",label:"Формат файла",value:format,
      options:waveAudioFormats.map(x=>[x,x==="opus"?"Opus":x.toUpperCase()]),
      onChange:setFormat,disabled
    })});
  }
    const wallDB=new Promise((resolve,reject)=>{
    const req=indexedDB.open("YaMusicWallpaper",1);
    req.onupgradeneeded=()=>req.result.createObjectStore("images");
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
  async function wallFile(file){
    const db=await wallDB;
    return new Promise((resolve,reject)=>{
      const tx=db.transaction("images",file===undefined?"readonly":"readwrite");
      const store=tx.objectStore("images");
      const q=file===undefined?store.get("photo"):file?store.put(file,"photo"):store.delete("photo");
      tx.oncomplete=()=>resolve(q.result);
      tx.onabort=()=>reject(tx.error);
    });
  }
  let wallUrl="";
  function paintWall(file){
    if(wallUrl) URL.revokeObjectURL(wallUrl);
    wallUrl=file?URL.createObjectURL(file):"";
    const style=document.getElementById("yamusic-wall")||document.head.appendChild(document.createElement("style"));
    style.id="yamusic-wall";
    style.textContent=wallUrl?'html:root [class*="DefaultLayout_root__"] {background:linear-gradient(rgb(6 9 18 / var(--wall-dim, .42)),rgb(6 9 18 / var(--wall-dim, .42))),url("'+wallUrl+'") center / var(--wall-fit,cover) no-repeat #10131d!important}':'';
  }
  const wallReady=wallFile().then(paintWall).catch(()=>{});
  function wallOption(k,val){
    if(k==="wallDim")document.body.style.setProperty("--wall-dim",Number.isFinite(val)?val/100:.42);
    if(k==="wallFit")document.body.style.setProperty("--wall-fit",val==="contain"?"contain":"cover");
  }
  for(const key of ["wallDim","wallFit"]) window.yaMusic.getStorageValue(key).then(x=>wallOption(key,x)).catch(()=>{});
  window.yaMusic.onStorageChanged(wallOption);
  function WallpaperSettings(){
    const [url,setUrl]=v.useState(wallUrl),[msg,status]=v.useState(""),[busy,setBusy]=v.useState(false);
    const [dim,setDim]=useWavePreference("wallDim",42),[fit,setFit]=useWavePreference("wallFit","cover");
    const ref=v.useRef(null);
    v.useEffect(()=>{wallReady.then(()=>setUrl(wallUrl))},[]);
    async function change(file){
      setBusy(true);status("");
      try {
        await wallReady;
        if(file){
          if(!/^image\/(png|jpeg|webp|gif|avif|bmp)$/i.test(file.type))throw Error();
          const deadline=new Promise((_,reject)=>setTimeout(()=>reject(Error()),15000));
          const data=await Promise.race([file.arrayBuffer(),deadline]);
          file=new Blob([data],{type:file.type});
          const test=await Promise.race([createImageBitmap(file),deadline]);
          test.close();
        }
        await wallFile(file);paintWall(file);setUrl(wallUrl);
      }catch{status("Не удалось сохранить фон. Попробуйте другое изображение.")}
      finally{setBusy(false)}
    }
    return b.jsx(lr,{title:"Фон приложения",icon:b.jsx("span",{children:"▧"}),children:b.jsxs("div",{className:"wave-mod-options",children:[
      url&&b.jsx("img",{src:url,alt:"Предпросмотр фона",style:{width:"100%",height:116,objectFit:fit,borderRadius:16,background:"#10131d",filter:"brightness("+(1-dim/100)+")"}}),
      b.jsx("input",{type:"file",id:"ya-wall-file",ref,accept:"image/jpeg,image/png,image/webp,image/gif,image/avif,image/bmp",style:{display:"none"},onChange:e=>{const f=e.target.files[0];e.target.value="";if(f)change(f)}}),
      b.jsx("button",{type:"button",className:"wave-mod-reset",disabled:busy,onClick:()=>ref.current.click(),children:busy?"Загрузка…":url?"Заменить изображение":"Выбрать изображение"}),
      msg&&b.jsx("span",{role:"alert",children:msg}),
      b.jsx(WaveSelect,{field:"wallFit",label:"Размер",value:fit,options:[["cover","Заполнить"],["contain","Вместить"]],onChange:x=>{wallOption("wallFit",x);setFit(x)}}),
      b.jsxs("label",{className:"wave-mod-field wave-mod-range",children:[b.jsx("span",{children:"Затемнение "+dim+"%"}),b.jsx(IslandRange,{type:"range",min:0,max:90,value:dim,onChange:e=>{const n=Number(e.target.value);wallOption("wallDim",n);setDim(n)}})]}),
      url&&b.jsx("button",{type:"button",className:"wave-mod-reset",disabled:busy,onClick:()=>change(null),children:"Вернуть стандартный фон"})
    ]})});
  }
  const createWeather=(()=>{
    const configs=[0,1].map(()=>({skyMode:"off",skyAmount:55,skySpeed:100}));let sky=configs[0];
    const selector='[class*="FullscreenPlayerDesktop_root__"],[class*="FullscreenPlayerMobile_root__"]';
    let layer,queued=false,owner,renderKey="",anims=[];
    function snowField(c){
      const ctx=c.getContext('2d'),dots=Array.from({length:400},()=>({x:Math.random(),y:Math.random(),z:Math.random(),phase:Math.random()*6.28}));
      let w=0,h=0,last=0,time=0,frame,skyAmount=55,skySpeed=100;
      function draw(now){
        frame=requestAnimationFrame(draw);
        time+=Math.min(.08,(now-last)/1000)*skySpeed/100;last=now;
        if(!w||!h)return;
        ctx.clearRect(0,0,w,h);
        const n=Math.min(400,Math.ceil(w*h/7800*skyAmount/55));
        ctx.fillStyle="#f1f8ff";
        for(let i=0;i<n;i++){
          const {x,y,z,phase}=dots[i],t=time*(.55+z);
          const X=x*w+18*Math.sin((phase+t)*.85)+9*Math.sin(time*.4);
          const Y=(y*h+t*46)%(h+14)-7;
          ctx.globalAlpha=.35+z*.55;ctx.beginPath();ctx.arc(X,Y,.8+z*1.7,0,Math.PI*2);ctx.fill();
        }
      }
      frame=requestAnimationFrame(draw);
      return opts=>{
        if(!opts){cancelAnimationFrame(frame);return}
        
        if(!Number.isFinite(opts.w)||!Number.isFinite(opts.h))return;skyAmount=opts.skyAmount;skySpeed=opts.skySpeed;if(w===opts.w&&h===opts.h)return;
        if(!opts.w||!opts.h)return;w=opts.w;h=opts.h;
        const ratio=Math.min(1,1920/Math.max(1,w));
        c.width=Math.round(w*ratio);c.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);cancelAnimationFrame(frame);draw(performance.now());
      }
    }
    let snowUpdate,snowStop;
    function startSnow(root){
      let worker,field,stopped=false;
      const make=()=>{const c=document.createElement("canvas");c.style.cssText="display:block;width:100%;height:100%;pointer-events:none";root.replaceChildren(c);return c};
      const canvas=make();
      const update=()=>{if(stopped)return;const opts={w:root.clientWidth,h:root.clientHeight,skyAmount:sky.skyAmount,skySpeed:sky.skySpeed};if(worker)worker.postMessage(opts);else field?.(opts)};
      const fallback=()=>{if(stopped||field)return;worker?.terminate();worker=null;field=snowField(make());update()};
      try{
        const url=URL.createObjectURL(new Blob(["let apply;onmessage=({data})=>{if(data.canvas){apply=("+snowField.toString()+")(data.canvas)}else apply(typeof data==='string'?JSON.parse(data):data)}"],{type:"text/javascript"}));
        try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
        worker.onerror=fallback;
        const off=canvas.transferControlToOffscreen();worker.postMessage({canvas:off},[off]);
      }catch{fallback()}
      const size=new ResizeObserver(update);size.observe(root);update();
      snowUpdate=update;
      snowStop=()=>{stopped=true;size.disconnect();worker?.terminate();field?.(null);snowUpdate=snowStop=null}
    }

    let settleSnow;
    function protectSnow(e){
      if(renderKey!=="snow" || !layer || !owner?.matches(selector) || !e.target.contains(owner))return;
      if(e.propertyName && !["opacity","transform","translate"].includes(e.propertyName))return;
      const current=layer,host=owner;
      clearTimeout(settleSnow);
      current.style.position="fixed";
      current.style.zIndex="2147483646";
      if(current.parentNode!==document.body)document.body.append(current);
      settleSnow=setTimeout(()=>{
        if(current!==layer || owner!==host)return;
        if(!host.isConnected || !host.getClientRects().length){scheduleSky();return}
        current.style.position="absolute";
        current.style.zIndex="-1";
        host.append(current);
        snowUpdate?.();
      },650);
    }
    document.addEventListener("animationstart",protectSnow,true);
    document.addEventListener("transitionrun",protectSnow,true);
    function scheduleSky(){
      if(queued)return;
      queued=true;requestAnimationFrame(()=>{queued=false;syncSky(true)});
    }
    const watch=new MutationObserver(records=>{
      if(queued)return;
      if(layer?.isConnected && records.every(r=>r.target.closest?.('main,[class*=MainPage_root__],[class*=VirtualScroll_root__]') &&
        !Array.from(r.addedNodes).some(n=>n.matches?.(selector)||n.querySelector?.(selector))))return;
      scheduleSky();
    });
    window.addEventListener("resize",scheduleSky);
    document.addEventListener("fullscreenchange",scheduleSky);
    function syncSky(passive=false){
      const player=Array.from(document.querySelectorAll(selector)).reverse().find(p=>p.getClientRects().length);
      const main=!player;
      sky=configs[main?0:1];
      const host=sky.skyMode==="off"?null:player||document.querySelector('[class*="DefaultLayout_root__"]');
      if(!host&&owner==null&&!layer)return;
      const key=sky.skyMode==="snow"?"snow":sky.skyMode+":"+sky.skyAmount;
      if(host && layer && key==="snow" && renderKey===key && (owner!==host || !layer.isConnected)){
        clearTimeout(settleSnow);
        owner=host;
        layer.id=main?"main-weather":"player-weather";
        layer.style.position=main?"fixed":"absolute";
        if(main)host.style.isolation="isolate";
        const current=layer;
        const attach=()=>{
          if(layer!==current || owner!==host || !host.isConnected)return;
          current.style.position=main?"fixed":"absolute";
          current.style.zIndex="-1";
          host.append(current);
          snowUpdate?.();
        };
        if(!main && document.body){
          // Keep the snow independent of the player's entrance opacity and transform.
          current.style.position="fixed";
          current.style.zIndex="2147483646";
          document.body.append(current);
          settleSnow=setTimeout(attach,650);
        }else attach();
        snowUpdate?.();
        return;
      }
      if(host && layer?.isConnected && owner===host && renderKey===key){
        if(passive)return;snowUpdate?.();for(const a of anims)a.updatePlaybackRate(sky.skySpeed/100);
        return;
      }
      snowStop?.();layer?.remove();layer=null;owner=host;anims=[];renderKey=key;
      if(!host)return;
      layer=document.createElement("div");
      layer.id=main?"main-weather":"player-weather";layer.setAttribute("aria-hidden","true");
      layer.style.cssText="position:absolute;inset:0;overflow:hidden;contain:strict;pointer-events:none;z-index:-1";
      if(main){host.style.isolation="isolate";layer.style.position="fixed"}
      if(sky.skyMode==="snow"){host.append(layer);startSnow(layer);return}
      const rain=sky.skyMode==="rain",stars=sky.skyMode==="stars";
      const move=(el,frames,duration,alternate=false)=>{
        const a=el.animate(frames,{duration,iterations:Infinity,direction:alternate?"alternate":"normal",easing:alternate?"ease-in-out":"linear",delay:-Math.random()*duration});
        a.playbackRate=sky.skySpeed/100;anims.push(a)
      };
      for(let j=0;j<4;j++){
        const side=440+j*39,c=document.createElement("canvas");
        c.width=c.height=side;
        const ctx=c.getContext("2d"),n=Math.round(side*side/7800*sky.skyAmount/55/4);
        for(let i=0;i<n;i++){
          const z=(j+Math.random())/4,x=18+Math.random()*(side-36),y=18+Math.random()*(side-36),r=.8+z*1.7;
          ctx.globalAlpha=.35+z*.55;
          if(rain){ctx.strokeStyle="#bfddff";ctx.lineWidth=.5+z;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+17);ctx.stroke()}
          else if(stars){ctx.fillStyle="#f1f8ff";ctx.beginPath();ctx.arc(x,y,r*(.72),0,Math.PI*2);ctx.fill()}
          else{const glow=ctx.createRadialGradient(x,y,0,x,y,r*6);glow.addColorStop(0,"#fff9ac");glow.addColorStop(.2,"#fbd45b99");glow.addColorStop(1,"#ffab3000");ctx.fillStyle=glow;ctx.fillRect(x-16,y-16,32,32)}
        }
        const el=document.createElement("div");
        el.style.cssText="position:absolute;inset:-36px;pointer-events:none;background-image:url("+c.toDataURL()+");will-change:transform,opacity";
        layer.append(el);
        const speed=.68+j*.24;
        if(rain){
          el.style.top=-side+"px";
          {
            el.style.right="calc(-25vh - "+side+"px)";
            
            el.style.transformOrigin="0 0";
            move(el,[{transform:"skewX(-12.86deg) translateY(0)"},{transform:"skewX(-12.86deg) translateY("+side+"px)"}],side*1000/(460*speed))
          }
        }else{
          move(el,[{opacity:.16},{opacity:1}],1600+410*j,true);
          if(!stars)move(el,[{transform:"translate(-20px,12px)"},{transform:"translate(21px,-14px)"}],3400+760*j,true)
        }
      }
      host.append(layer);
    }
    return main=>function setWeather(k,val){const sky=configs[main?0:1];
      if(!Object.hasOwn(sky,k))return;
      if(k==="skyMode"){
        sky[k]=["snow","rain","stars","fireflies"].includes(val)?val:"off";
        watch.disconnect();
        if(configs.some(c=>c.skyMode!=="off"))watch.observe(document.documentElement,{subtree:true,childList:true});
      }else if(Number.isFinite(val))sky[k]=val;
      syncSky();
    };
  } )();
  const mainWeather=createWeather(true);
  function mainOption(k,x){
    if(k==="mainSkyMode")mainWeather("skyMode",x??"snow");
    if(k==="mainSkyAmount")mainWeather("skyAmount",x);
    if(k==="mainSkySpeed")mainWeather("skySpeed",x);
  }
  for(const key of ["mainSkyMode","mainSkyAmount","mainSkySpeed"])window.yaMusic.getStorageValue(key).then(x=>mainOption(key,x)).catch(()=>{});
  window.yaMusic.onStorageChanged(mainOption);
  const PlayerWallpaper=(()=>{async function wallFile(file){
    const db=await wallDB;
    return new Promise((resolve,reject)=>{
      const tx=db.transaction("images",file===undefined?"readonly":"readwrite");
      const store=tx.objectStore("images");
      const q=file===undefined?store.get("player-photo"):file?store.put(file,"player-photo"):store.delete("player-photo");
      tx.oncomplete=()=>resolve(q.result);
      tx.onabort=()=>reject(tx.error);
    });
  }
  let wallUrl="";
  function paintWall(file){
    if(wallUrl) URL.revokeObjectURL(wallUrl);
    wallUrl=file?URL.createObjectURL(file):"";
    const style=document.getElementById("yamusic-player-wall")||document.head.appendChild(document.createElement("style"));
    style.id="yamusic-player-wall";
    style.textContent=wallUrl?`
      html:root body :is([class*="FullscreenPlayerDesktop_root__"],[class*="FullscreenPlayerMobile_root__"]) {
        background:#0b0e16!important;isolation:isolate;
      }
      html:root body :is([class*="FullscreenPlayerDesktop_root__"],[class*="FullscreenPlayerMobile_root__"])::before {
        content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;
        background:url("${wallUrl}") center / var(--player-fit,cover) no-repeat;
        filter:var(--player-tone,saturate(1)) blur(var(--player-blur,0px)) brightness(var(--player-light,.58));
        transition:filter 160ms ease;
      }`:"";
  }
  const tones={plain:"saturate(1)",vivid:"saturate(1.7) contrast(1.1)",mono:"grayscale(1)",warm:"sepia(.52) saturate(1.3)",dream:"hue-rotate(35deg) saturate(1.4)"};
  const wallReady=wallFile().then(paintWall).catch(()=>{});
  const playerWeather=createWeather(false);
  function wallOption(k,val){
    if(k==="skyMode"||k==="skyAmount"||k==="skySpeed"){playerWeather(k,val);return;}
      if(!["playerDim","playerFit","playerBlur","playerTone","skyMode","skyAmount","skySpeed"].includes(k))return;
    let node=document.getElementById("player-fx-options");
    if(!node){
      node=document.createElement("style");node.id="player-fx-options";node.textContent=":root {}";
      (document.head||document.documentElement).appendChild(node);
    }
    const options=node.sheet.cssRules[0].style;
    if(k==="playerDim")options.setProperty("--player-light",Number.isFinite(val)?1-val/100:.58);
    if(k==="playerBlur")options.setProperty("--player-blur",(Number.isFinite(val)?val:0)+"px");
    if(k==="playerTone")options.setProperty("--player-tone",tones[val]||tones.plain);
    if(k==="playerFit")options.setProperty("--player-fit",val==="contain"?"contain":"cover");
  }
  for(const key of ["playerDim","playerFit","playerBlur","playerTone","skyMode","skyAmount","skySpeed"]) window.yaMusic.getStorageValue(key).then(x=>wallOption(key,x)).catch(()=>{});
  window.yaMusic.onStorageChanged(wallOption);
  function WallpaperSettings(){
    const [url,setUrl]=v.useState(wallUrl),[msg,status]=v.useState(""),[busy,setBusy]=v.useState(false);
    const [dim,setDim]=useWavePreference("playerDim",42),[fit,setFit]=useWavePreference("playerFit","cover");
    const [blur,setBlur]=useWavePreference("playerBlur",0),[tone,setTone]=useWavePreference("playerTone","plain");
    const [mode,setMode]=useWavePreference("skyMode","off"),[amount,setAmount]=useWavePreference("skyAmount",55),[speed,setSpeed]=useWavePreference("skySpeed",100);
    function skyRange(key,label,value,set,min,max){
      return b.jsxs("label",{className:"wave-mod-field wave-mod-range",children:[b.jsx("span",{children:label+" "+value+"%"}),b.jsx(IslandRange,{type:"range",min,max,step:5,value,onChange:e=>{const n=Number(e.target.value);wallOption(key,n);set(n)}})]});
    }
    const ref=v.useRef(null);
    v.useEffect(()=>{wallReady.then(()=>setUrl(wallUrl))},[]);
    async function change(file){
      setBusy(true);status("");
      try {
        await wallReady;
        if(file){
          if(!/^image\/(png|jpeg|webp|gif|avif|bmp)$/i.test(file.type))throw Error();
          const deadline=new Promise((_,reject)=>setTimeout(()=>reject(Error()),15000));
          const data=await Promise.race([file.arrayBuffer(),deadline]);
          file=new Blob([data],{type:file.type});
          const test=await Promise.race([createImageBitmap(file),deadline]);
          test.close();
        }
        await wallFile(file);paintWall(file);setUrl(wallUrl);
      }catch{status("Не удалось сохранить фон. Попробуйте другое изображение.")}
      finally{setBusy(false)}
    }
    return b.jsx(lr,{title:"Фон плеера",icon:b.jsx("span",{children:"▧"}),children:b.jsxs("div",{className:"wave-mod-options",children:[
      b.jsx(WaveSelect,{field:"skyMode",label:"Анимация",value:mode,options:[["off","Выключена"],["snow","Снег"],["rain","Дождь"],["stars","Мерцание звёзд"],["fireflies","Светлячки"]],onChange:x=>{wallOption("skyMode",x);setMode(x)}}),
      mode!=="off"&&skyRange("skyAmount","Густота",amount,setAmount,5,100),
      mode!=="off"&&skyRange("skySpeed","Скорость",speed,setSpeed,20,200),
      url&&b.jsx("img",{src:url,alt:"Предпросмотр фона плеера",style:{width:"100%",height:116,objectFit:fit,borderRadius:16,background:"#10131d",filter:(tones[tone]||tones.plain)+" blur("+blur/4+"px) brightness("+(1-dim/100)+")"}}),
      b.jsx("input",{type:"file",id:"ya-player-file",ref,accept:"image/jpeg,image/png,image/webp,image/gif,image/avif,image/bmp",style:{display:"none"},onChange:e=>{const f=e.target.files[0];e.target.value="";if(f)change(f)}}),
      b.jsx("button",{type:"button",className:"wave-mod-reset",disabled:busy,onClick:()=>ref.current.click(),children:busy?"Загрузка…":url?"Заменить изображение":"Выбрать изображение"}),
      msg&&b.jsx("span",{role:"alert",children:msg}),
      b.jsx(WaveSelect,{field:"playerFit",label:"Размер",value:fit,options:[["cover","Заполнить"],["contain","Вместить"]],onChange:x=>{wallOption("playerFit",x);setFit(x)}}),
      b.jsxs("label",{className:"wave-mod-field wave-mod-range",children:[b.jsx("span",{children:"Затемнение "+dim+"%"}),b.jsx(IslandRange,{type:"range",min:0,max:90,value:dim,onChange:e=>{const n=Number(e.target.value);wallOption("playerDim",n);setDim(n)}})]}),
      b.jsx(WaveSelect,{field:"playerTone",label:"Эффект",value:tone,options:[["plain","Оригинал"],["vivid","Насыщенный"],["mono","Чёрно-белый"],["warm","Тёплый"],["dream","Сиреневый"]],onChange:x=>{wallOption("playerTone",x);setTone(x)}}),
      b.jsxs("label",{className:"wave-mod-field wave-mod-range",children:[b.jsx("span",{children:"Размытие "+blur+" px"}),b.jsx(IslandRange,{type:"range",min:0,max:32,value:blur,onChange:e=>{const n=Number(e.target.value);wallOption("playerBlur",n);setBlur(n)}})]}),
      url&&b.jsx("button",{type:"button",className:"wave-mod-reset",disabled:busy,onClick:()=>change(null),children:"Вернуть стандартный фон"})
    ]})});
  }
  return WallpaperSettings;})();
function IslandRange(props){
    const {value,min,max}=props;
    const fill=Math.max(0,Math.min(100,(value-min)*100/(max-min)));
    return b.jsx("input",{...props,style:{...props.style,"--island-fill":fill+"%"}});
  }
function IslandColor(props){
 const [open,show]=v.useState(false),[h,H]=v.useState(0),[s,S]=v.useState(0),[a,A]=v.useState(1),[hex,setHex]=v.useState(props.value);
 const card=v.useRef(null);
 const name=props["data-audio-color"]||props["data-wave-field"];
 function read(x){
   const [r,g,b]=x.slice(1).match(/../g).map(z=>parseInt(z,16)/255);
   const max=Math.max(r,g,b),d=max-Math.min(r,g,b);
   if(d)H(((max===r?(g-b)/d:max===g?2+(b-r)/d:4+(r-g)/d)*60+360)%360);
   A(max);S(max?d/max:0);setHex(x);
 }
 function mix(hue,sat,val){
   H(hue);S(sat);A(val);
   setHex("#"+[5,3,1].map(n=>{const k=(n+hue/60)%6;return Math.round(255*val*(1-sat*Math.max(0,Math.min(k,4-k,1)))).toString(16).padStart(2,"0")}).join(""));
 }
 function pick(e){
   const r=e.currentTarget.getBoundingClientRect(),limit=x=>Math.max(0,Math.min(1,x));
   mix(h,limit((e.clientX-r.left)/r.width),1-limit((e.clientY-r.top)/r.height));
 }
 v.useEffect(()=>{if(open){const t=setTimeout(()=>card.current?.scrollIntoView({block:"nearest",behavior:"smooth"}),90);return()=>clearTimeout(t)}},[open]);
 v.useEffect(()=>show(false),[name]);
 const valid=/^#[0-9a-f]{6}$/i.test(hex);
 const palette=["#ffffff","#000000","#ffdc34","#ff7043","#ff365d","#ed61ca","#9768ff","#509fff","#34e1cb"];
 const title=({waveDot:"Индикатор на обложке",wavePlayed:"Прослушанная часть",waveThumb:"Ползунок перемотки",themeAccent:"Цвет темы",glassColor:"Цвет стекла",elementColor:"Цвет элемента"})[name]||props["aria-label"];
 return b.jsxs(v.Fragment,{children:[
 b.jsx("button",{type:"button",className:"yc-chip","aria-label":title,"aria-expanded":open,"data-yc":name,style:{"--yc":props.value},onClick:()=>{read(props.value);show(!open)},children:b.jsx("span",{children:open?"⌃":"⌄"})}),
 open&&b.jsxs("div",{ref:card,className:"yc-card",role:"group","aria-label":title,onKeyDown:e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();show(false)}},children:[
 b.jsxs("div",{className:"yc-top",children:[b.jsx("strong",{children:"Выбор цвета"}),b.jsx("i",{style:{background:valid?hex:props.value}}),b.jsx("input",{"aria-label":"HEX",value:hex.toUpperCase(),maxLength:7,spellCheck:false,onChange:e=>{const x="#"+e.target.value.replace(/[^0-9a-f]/gi,"").slice(0,6);if(x.length===7)read(x);else setHex(x)},onKeyDown:e=>{if(e.key==="Enter"&&valid){props.onChange({target:{value:hex.toLowerCase()}});show(false)}}})]}),
 b.jsx("div",{className:"yc-field",role:"group",tabIndex:0,"aria-label":"Стрелки влево и вправо меняют насыщенность, вверх и вниз — яркость",style:{background:"linear-gradient(transparent,#000),linear-gradient(90deg,white,hsl("+h+" 100% 50%))"},onPointerDown:e=>{e.currentTarget.setPointerCapture(e.pointerId);pick(e)},onPointerMove:e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))pick(e)},onKeyDown:e=>{if(e.key.startsWith("Arrow")){e.preventDefault();e.stopPropagation();const limit=n=>Math.min(1,Math.max(0,n));mix(h,limit(s+(e.key==="ArrowRight"?.02:e.key==="ArrowLeft"?-.02:0)),limit(a+(e.key==="ArrowUp"?.02:e.key==="ArrowDown"?-.02:0)))}},children:b.jsx("i",{style:{left:"clamp(11px,"+s*100+"%,100% - 11px)",top:"clamp(11px,"+(1-a)*100+"%,100% - 11px)"}})}),
 b.jsx(IslandRange,{className:"yc-hue",type:"range","aria-label":"Оттенок",min:0,max:359,value:Math.round(h),onChange:e=>mix(+e.target.value,a&&s?s:1,a||1)}),
 name!=="themeAccent"&&name!=="glassColor"&&b.jsx("div",{className:"yc-swatches",children:palette.map(x=>b.jsx("button",{type:"button","aria-label":x,"aria-pressed":hex.toLowerCase()===x,style:{backgroundColor:x},onClick:()=>read(x)},x))}),
 b.jsxs("div",{className:"yc-actions",children:[b.jsx("button",{type:"button",onClick:()=>show(false),children:"Отмена"}),b.jsx("button",{type:"button",disabled:!valid,onClick:()=>{props.onChange({target:{value:hex.toLowerCase()}});show(false)},children:"Готово"})]})
 ]})]});
}
function WaveAudioColors() {
    const dot=useWavePreference("waveDot","#ffffff");
    const played=useWavePreference("wavePlayed","#ffffff");
    const thumb=useWavePreference("waveThumb","#ffffff");
    function field(key,label,[value,set]) {
      return b.jsxs("div",{className:"wave-mod-field",children:[
        b.jsx("span",{children:label}),
        b.jsx(IslandColor,{type:"color","data-audio-color":key,value,style:{width:44,height:28,cursor:"pointer"},onChange:e=>{
          applyWavePanelPreference(key,e.target.value); set(e.target.value);
        }})
      ]});
    }
    return b.jsx(lr,{title:"Цвета плеера",icon:b.jsx("span",{children:"♫"}),children:b.jsxs("div",{className:"wave-mod-options",children:[
      field("waveDot","Индикатор на обложке",dot),
      field("wavePlayed","Прослушанная часть",played),
      field("waveThumb","Ползунок перемотки",thumb),
      b.jsx("button",{type:"button",className:"wave-mod-reset",onClick:()=>[dot,played,thumb].forEach(pair=>pair[1]("#ffffff")),children:"Вернуть белый цвет"})
    ]})});
  }
  const soundColors=[
    ["Фон панели",":is(.QualitySettings_root__bsEFH,.QualitySettingsModal_root__f3gE2)","panel","#34445e",48],
    ["Качество звука",".QualitySettings_expandedItem__kCxQb","quality","#d6ecff",18],
    ["Переключатель",".Equalizer_header__oL2Ii [role=switch]","toggle","#bee6ff",76],
    ["Ползунки эквалайзера",".EqualizerSlider_slider__YC0_X","slider","#dcf3ff",94],
    ["Пресеты",":is(.EqualizerPresets_button__D8s_l,.EqualizerPresets_container__ABVY8)","preset","#accfff",20]
  ];
  const sidebarColors=[
   ["Логотип Яндекс Музыки","nav:logo","#e53aba"],
   ["Подписи разделов","nav:labels","#e8f4ff"],
   ["Все значки","nav:all","#bbd5ee"],
   ["Поиск","nav:SEARCH","#8cdaff"],
   ["Главная","nav:HOME","#adbbff"],
   ["Концерты","nav:CONCERTS","#e0b0ff"],
   ["Книги и подкасты","nav:NON_MUSIC","#ffcd9c"],
   ["Детям","nav:KIDS","#a7efba"],
   ["Коллекция","nav:COLLECTION","#ffb9cf"]
  ];
  function sidebarRules(saved){
    const rules=[],root="html:root:root:root:root:root:root body .NavbarDesktop_root__scYzp ";
    const item=root+'[data-test-id^="NAVBAR_NAVIGATION_ITEM_"]';
    for(const [,key] of sidebarColors){
      const obj=saved[key];
      if(!obj||!/^#[0-9a-f]{6}$/i.test(obj.color))continue;
      const col=obj.color+Math.round(255*Math.max(5,Math.min(100,Number(obj.alpha)||100))/100).toString(16).padStart(2,"0");
      if(key==="nav:logo"){
        const logo=root+".NavbarDesktop_logo__Z4jGx";
        rules.push(logo+","+logo+" *{--logo-color:"+col+"!important;--ym-logo-color-primary-variant:"+col+"!important;color:"+col+"!important}");
      }else if(key==="nav:labels"){
        rules.push(item+","+item+" > :not(:first-child),"+item+" > :not(:first-child) span{color:"+col+"!important}");
      }else{
        const target=key==="nav:all"?item:root+'[data-test-id="NAVBAR_NAVIGATION_ITEM_'+key.slice(4)+'"]';
        rules.push(target+"{--nav-accent:"+col+"!important}",target+" > div:first-child,"+target+" svg{color:var(--nav-accent)!important}");
      }
    }
    return rules;
  }
  const elementPaint=(()=>{
 const key="ya-element-colors-v1";
 let saved={},armed=false,dialog,hover;
 try{saved=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{}
 const style=document.createElement("style");(document.head||document.documentElement).append(style);
 const button='button,[role="button"],[role="tab"],a[class*="Button"]';
 function render(){
   const lines=['[data-ya-aim]{outline:2px solid #9de0ff!important;outline-offset:-2px}'];
   for(const [sel,obj] of Object.entries(saved)){
     if(!obj||!/^#[a-f0-9]{6}$/i.test(obj.color)||/[{};]/.test(sel))continue;
     const c=obj.color,alpha=Math.min(100,Math.max(0,Number(obj.alpha)||0));
     if(sel.startsWith("nav:"))continue;
     const audio=soundColors.find(entry=>entry[1]===sel);
     if(audio){
       lines.push("html:root{--sound-"+audio[2]+":color-mix(in srgb,"+c+" "+alpha+"%,transparent);}");
       continue;
     }
     const target=sel==="[class*=ChangeVolume_sliderContainer__]"?"[class*=ChangeVolume_wrapperSlider__]":sel;
     const rule='html:root:root:root:root:root body '+target;
     const fill='background:linear-gradient(145deg,#ffffff19,transparent 58%),color-mix(in srgb,'+c+' '+alpha+'%,transparent)!important;';
     if(obj.wave)lines.push(rule+'{--ya-wave-ink:'+c+';background-image:linear-gradient('+c+','+c+')!important;background-clip:text!important;color:transparent!important}'+rule+' :is(svg,.VibeButton_icon__KIv7n){color:var(--ya-wave-ink)!important;fill:currentColor!important}');
     else if(obj.arrow)lines.push(rule+'::before{'+fill+'}');
     else lines.push(rule+'{'+fill+'border-color:color-mix(in srgb,'+c+' 70%,white 30%)!important;}');
     if(obj.btn&&!obj.wave){
       const rgb=c.slice(1).match(/../g).map(x=>parseInt(x,16));
       const ink=alpha>57&&rgb[0]*.299+rgb[1]*.587+rgb[2]*.114>153?'#10141a':'#fff';
       lines.push(rule+','+rule+' :is(span,[class*="Tab_title__"]){color:'+ink+'!important}');
     }
   }
   lines.push(...sidebarRules(saved));
   style.textContent=lines.join("\n");
 }
 render();
 return {read:sel=>saved[sel],write(sel,value){
   if(value)saved[sel]=value;else delete saved[sel];
   localStorage.setItem(key,JSON.stringify(saved));render();
 }};
})();
function PaintGuide({group,idx,name,sel,custom}){
 if(name==="Громкость")sel="[class*=ChangeVolume_wrapperSlider__]";
 if(group==="Боковое меню"){
   const entry=custom||(+idx>2?elementPaint.read("nav:all"):null);
   return b.jsxs("div",{className:"ya-paint-guide",children:[
     b.jsx("strong",{children:name}),
     b.jsx("div",{style:{marginBlock:8,height:22,borderRadius:16,background:entry?.color||sidebarColors[+idx][2],opacity:(entry?.alpha??100)/100}}),
     b.jsx("div",{children:+idx===0?"Знак и надпись «Яндекс Музыка».":+idx===1?"Названия разделов в раскрытом меню.":+idx===2?"Общий цвет для значков без индивидуальной настройки.":"Сброс вернёт общий цвет значков."})
   ]});
 }
 if(group==="Настройки звука")return b.jsxs("div",{className:"ya-paint-guide",children:[
   b.jsx("strong",{children:name}),
   b.jsx("div",{style:{marginTop:8,height:23,borderRadius:18,background:custom?.color||soundColors[+idx][3],opacity:(custom?.alpha??soundColors[+idx][4])/100}}),
   b.jsx("div",{children:["Фон окна настроек звука.","Подсветка выбранного качества звука.","Цвет включённого эквалайзера.","Бегунки и заполнение всех полос частот.","Кнопка выбора и список пресетов."][+idx]})
 ]});
 const descriptions={
 "Стекло":["Полоса слева с разделами приложения.","Большая область с содержимым открытой страницы.","Панель внизу с треком и управлением музыкой.","Откройте название трека. Изменится фон карточки справа.","Общая капсула под кнопками «Слушать», сердцем и меню в карточке трека.","Время над полосой перемотки при наведении.","Подпись над обложкой при наведении на стрелки.","Вертикальная капсула над значком звука. Наведите курсор на динамик справа внизу.","Окно, которое открывает «Настроить» под «Моей волной».","Общий фон двух вкладок вверху при прокрутке главной страницы."],
 "Кнопки плеера":["Центральная кнопка запуска и паузы.","Слева от воспроизведения. Возвращает предыдущий трек.","Справа от воспроизведения. Переходит к следующему треку.","Перекрещённые стрелки слева от переключения треков.","Круговые стрелки справа от переключения треков.","Сердце рядом с управлением треком.","Кнопка «Не нравится» рядом с управлением треком.","Открывает список следующих треков справа внизу.","Кнопка динамика справа внизу. Для самой шкалы выберите «Стекло → Громкость».","Настройки качества аудио справа внизу.","Кнопка показа текста песни в нижней панели.","Три точки рядом с названием текущего трека.","Стрелки на обложке в нижнем плеере при наведении."],
 "Полный экран":["Капсула под большой обложкой с названием трека и шкалой времени.","Общая панель кнопок воспроизведения под обложкой.","Стрелка в правом верхнем углу для выхода из плеера.","Список следующих треков в полноэкранном плеере.","Сердце на панели полноэкранного плеера.","Изменение скорости воспроизведения.","Кнопка показа текста песни.","Три точки с дополнительными действиями."],
 "Навигация":["Кнопка открытия настроек YaMusic внизу боковой панели.","Цвет надписи «Моя волна» и значка воспроизведения или паузы.","Кнопка «Настроить» под «Моей волной».","Левая вкладка в закреплённой панели при прокрутке главной.","Правая вкладка в закреплённой панели при прокрутке главной.","Ряд «Всё», «Электроника» и другие фильтры над треками плейлиста.","Категории результатов под строкой поиска.","Круглые стрелки прокрутки справа от заголовков подборок.","Кнопки перехода между разделами слева."],
 "Карточка трека":["Запуск трека под именем исполнителя.","Сердце справа от кнопки «Слушать».","Три точки рядом с сердцем.","Крестик вверху справа.","Кнопка под отрывком текста песни, если он доступен."]
 };
 const g=Object.keys(descriptions).indexOf(group),i=+idx;
 const target=[["side","main","bar","card","row","time","tip","volume","settings","tabs"],["play","prev","next","shuffle","repeat","heart","dislike","queue","sound","quality","lyrics","more","cover"],["info","controls","close","queue","heart","speed","lyrics","more"],["menu","wave","settingsBtn","trends","foryou","filters","search","arrows","links"],["listen","heart","more","close","read"]][g][i];
 const art=[],top=[];
 function box(id,x,y,w,h,t="",r=6,fill="#ffffff14"){
   const hit=target===id;
   const dest=hit?top:art;
   dest.push(b.jsx("rect",{x,y,width:w,height:h,rx:r,fill:hit?(custom?.color||"#9ebffa"):fill,fillOpacity:hit?(custom?Math.max(.3,custom.alpha/100):.46):1,stroke:hit?"#fff":"#ffffff12",strokeWidth:hit?1.7:.6},id+"r"+x+y));
   if(t)dest.push(b.jsx("text",{x:x+w/2,y:y+h/2+3.1,textAnchor:"middle",fill:hit?"white":"#d4d8e6",fontSize:h<18?8:10,fontWeight:600,style:{filter:"drop-shadow(0 1px 2px #000)"},children:t},id+"t"+x+y));
 }
 const card=g===4||target==="card"||target==="row";
 if(g===2){
   box("poster",135,6,50,48,"♫",8,"#74538d");box("info",104,58,112,21,"Трек   ━━━━");box("close",293,6,19,19,"⌄",10);
   box("controls",54,87,212,29,"",15);
   ["heart","lyrics","prev","play","next","speed","queue","more"].forEach((k,j)=>box(k,62+25*j,92,19,19,["♡","Т","◀","▶","▶","1×","☰","•••"][j],10));
 }else{
   box("side",4,4,43,112);box("links",9,10,33,45,"☰");box("menu",8,94,35,16,"YaMusic",8);
   box("main",52,4,264,83);
   if(g===3||target==="settings"||target==="tabs"){
     box("tabs",126,8,116,20,"",10);box("trends",128,10,53,16,"Тренды",8);box("foryou",184,10,56,16,"Для вас",8);
     if(["filters","search"].includes(target))box(target,62,38,195,22,target==="filters"?"Всё    Электроника    Бодрое":"Треки    Альбомы    Артисты",11);
     else{box("wave",134,33,100,21,"▶ Моя волна",10);box("settingsBtn",151,59,66,17,"Настроить",9)}
     box("arrows",273,62,36,17,"‹   ›",9);
     if(target==="settings")box("settings",119,30,130,53,"Настройки волны");
   }else for(let j=0;j<3;j++){box("image",61,10+j*25,20,20,"",5,"#65537c");box("line",88,14+j*25,78-j*9,5);box("line",88,22+j*25,43,3)}
   if(card){
     box("card",176,4,140,111,"",11,"#292f44");box("close",293,9,16,16,"×",8);box("track",184,10,55,14,"Трек");
     box("row",183,30,108,25,"",13);box("listen",186,33,58,19,"▶ Слушать",10);box("heart",247,33,19,19,"♡",10);box("more",269,33,19,19,"•••",10);
     box("line",186,65,84,4);box("line",186,74,63,4);box("read",185,88,96,17,"Читать полностью",7);
   }else{
     box("bar",52,91,264,25);
     [["cover",56,"♫"],["more",80,"•••"],["heart",101,"♡"],["shuffle",124,"⤨"],["prev",144,"◀"],["play",164,"▶"],["next",184,"▶"],["repeat",204,"↻"],["dislike",224,"−"],["lyrics",244,"Т"],["queue",262,"☰"],["quality",280,"HQ"],["sound",298,"◖"]].forEach(([id,x,t])=>box(id,x,95,16,17,t,8));
     if(target==="volume")box("volume",297,31,16,57,"│",8);
     if(target==="time")box("time",146,69,42,18,"00:40",9);
     if(target==="tip")box("tip",54,68,82,18,"На весь экран",9);
   }
 }
 return b.jsxs("div",{className:"ya-paint-guide","aria-live":"polite",children:[
 b.jsx("style",{children:"html:root body :is("+sel+"){outline:2px solid #ffffffdd!important;outline-offset:-3px!important}"}),
 b.jsxs("div",{className:"ya-guide-top",children:[b.jsx("strong",{children:name}),b.jsx("small",{children:"На схеме"})]}),
 b.jsx("svg",{viewBox:"0 0 320 120","aria-hidden":true,style:{width:"100%",height:"auto",display:"block"},children:art.concat(top)},target),
 b.jsx("div",{children:(card?"В карточке справа. ":"")+descriptions[group][i]})
 ]});
}
function ElementPalette(){
 const groups={
 "Боковое меню":sidebarColors,
 "Настройки звука":soundColors,
 "Стекло":[["Боковая панель",".NavbarDesktop_root__scYzp"],["Основное окно",'[class*="Content_main__"]'],["Нижний плеер",':is([class*="PlayerBarDesktop_root__"],[class*="PlayerBarDesktopWithBackgroundProgressBar_playerBar__"])'],["Карточка трека",".TrackModal_root__QrFg6"],["Панель кнопок трека",".TrackModalControls_controlsContainer__UeQb4"],["Подсказка времени",".ChangeTimecodeBackground_timecodeGroup__2VQ1N"],["Подсказка «На весь экран»",".fullscreen-island"],["Громкость","[class*=ChangeVolume_sliderContainer__]"],["Настройки волны",".VibeSettings_root__ufZlV"],["Тренды и Для вас",".Skeleton_stickyTabs__I_uuk"]],
 "Кнопки плеера":[["Слушать / пауза",':is([data-test-id="PLAY_BUTTON"],[data-test-id="PAUSE_BUTTON"])'],["Предыдущий трек","PREVIOUS_TRACK_BUTTON"],["Следующий трек","NEXT_TRACK_BUTTON"],["Перемешать","SHUFFLE_BUTTON"],["Повтор",'[data-test-id^="REPEAT_BUTTON"]'],["Нравится","LIKE_BUTTON"],["Не нравится","DISLIKE_BUTTON"],["Очередь","PLAYERBAR_DESKTOP_PLAY_QUEUE_BUTTON"],["Звук","CHANGE_VOLUME_BUTTON"],["Качество звука","SOUND_QUALITY_BUTTON"],["Текст","PLAYERBAR_DESKTOP_SYNC_LYRICS_BUTTON"],["Ещё","PLAYERBAR_DESKTOP_CONTEXT_MENU_BUTTON"],["На весь экран","FULLSCREEN_PLAYER_BUTTON"]],
 "Полный экран":[["Название и перемотка","FullscreenPlayerDesktopContent_info"],["Панель управления","FullscreenPlayerDesktopControls_sonataControls"],["Свернуть","FullscreenPlayerDesktop_closeButton"],["Очередь","FullscreenPlayerDesktopControls_playQueueButton"],["Нравится","FullscreenPlayerDesktopControls_likeButton"],["Скорость","FullscreenPlayerDesktopControls_speedButton"],["Текст","FullscreenPlayerDesktopControls_syncLyricsButton"],["Ещё","FullscreenPlayerDesktopControls_menuButton"]],
 "Навигация":[["Меню YaMusic",'[aria-label="Меню YaMusic"]'],["Моя волна",':is([data-test-id="MY_VIBE_PLAY_BUTTON"],[data-test-id="MY_VIBE_PAUSE_BUTTON"])'],["Настроить волну",'[class*="VibeBlock_settingsButton__"] button'],["Тренды",".Skeleton_stickyTabs__I_uuk > :first-child button"],["Для вас",".Skeleton_stickyTabs__I_uuk > :last-child button"],["Фильтры плейлиста",".PlaylistFilters_filter__i2ZUG"],["Вкладки поиска",'[class*="SearchPage_root__"] .Tab_root__LUukY'],["Стрелки карусели",'button[class*="CarouselControls_control__"]'],["Боковое меню",'[data-test-id^="NAVBAR_NAVIGATION_ITEM_"]']],
 "Карточка трека":[["Слушать",".TrackModalControls_controlsContainer__UeQb4 > button:first-child"],["Нравится",".TrackModalControls_controlsContainer__UeQb4 > button:nth-child(2)"],["Ещё",".TrackModalControls_menuButton__V6L4c"],["Закрыть",".TrackModal_closeButton__VLm_R"],["Читать полностью",".TrackModalLyrics_button__YqxIm"]]
 };
 const [group,groupSet]=v.useState("Стекло"),[idx,indexSet]=v.useState("0"),[,refresh]=v.useState(0);
 const [name,raw]=groups[group][idx];
 const full=group==="Полный экран",btn=group!=="Стекло"&&!(full&&+idx<2);
 const sel=full?'[class*="'+raw+'__"]':group==="Кнопки плеера"?(raw==="FULLSCREEN_PLAYER_BUTTON"?"":'[class*="PlayerBarDesktop"] ')+(/^[A-Z]/.test(raw)?'[data-test-id="'+raw+'"]':raw):raw;
 const wave=name==="Моя волна",arrow=raw==="FULLSCREEN_PLAYER_BUTTON";
 const inherited=group==="Боковое меню"&&+idx>2?elementPaint.read("nav:all"):null;
 const value=elementPaint.read(sel)||inherited||(group==="Боковое меню"?{color:sidebarColors[+idx][2],alpha:100}:null)||(group==="Настройки звука"?{color:soundColors[+idx][3],alpha:soundColors[+idx][4]}:{color:"#5585ba",alpha:btn?85:45,btn,wave,arrow});
 function change(diff){elementPaint.write(sel,diff?{...value,...diff}:null);refresh(i=>i+1)}
 return b.jsx(lr,{title:"Цвета стекла и кнопок",icon:b.jsx("span",{children:"◉"}),children:b.jsxs("div",{className:"wave-mod-options",children:[
   b.jsx(WaveSelect,{field:"paintGroup",label:"Раздел",value:group,options:Object.keys(groups).map(x=>[x,x]),onChange:x=>{groupSet(x);indexSet("0")}}),
   b.jsx(WaveSelect,{field:"paintTarget",label:"Элемент",value:idx,options:groups[group].map((x,i)=>[String(i),x[0]]),onChange:indexSet}), b.jsx(PaintGuide,{group,idx,name,sel,custom:elementPaint.read(sel)}),
   b.jsxs("div",{className:"wave-mod-field",children:[b.jsx("span",{children:elementPaint.read(sel)?value.color.toUpperCase():"Свой цвет"}),b.jsx(IslandColor,{type:"color","data-wave-field":"elementColor",value:value.color,onChange:e=>change({color:e.target.value}),style:{width:66,height:34,cursor:"pointer"}})]}),
   !wave&&b.jsxs("label",{className:"wave-mod-field wave-mod-range",children:[b.jsx("span",{children:"Плотность "+value.alpha+"%"}),b.jsx(IslandRange,{type:"range","data-wave-field":"elementAlpha",min:5,max:100,value:value.alpha,onChange:e=>change({alpha:Number(e.target.value)})})]}),
   b.jsx("button",{type:"button",className:"wave-mod-reset",onClick:()=>change(null),children:"Сбросить цвет элемента"})
 ]})});
}
  const yaVisualDefaults={spectrumMode:"bars",spectrumHeight:65,spectrumTint:"#9edfff",coverPulse:true,coverStrength:100,pulseFirst:"#61dafb",pulseSecond:"#cf88ff"};
  function publishVisual(key,value){
    if(key==="pulseFirst"||key==="pulseSecond"){
      const color=/^#[0-9a-f]{6}$/i.test(value)?value:yaVisualDefaults[key];
      document.documentElement.style.setProperty("--ya-"+key,color);
    }
    if(Object.hasOwn(yaVisualDefaults,key))document.documentElement.dataset["ya"+key[0].toUpperCase()+key.slice(1)]=String(value??yaVisualDefaults[key]);
  }
  function initVisuals(){for(const key of Object.keys(yaVisualDefaults))window.yaMusic.getStorageValue(key).then(val=>publishVisual(key,val)).catch(()=>{})} if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initVisuals,{once:true});else initVisuals();setTimeout(initVisuals,2200);
  window.yaMusic.onStorageChanged(publishVisual);
  function YaVisualSettings(){
    function useVisual(k){
      const [x,set]=useWavePreference(k,yaVisualDefaults[k]);
      return [x,n=>{publishVisual(k,n);set(n)}]
    }
    const [mode,setMode]=useVisual("spectrumMode"),[height,setHeight]=useVisual("spectrumHeight"),[tint,setTint]=useVisual("spectrumTint"),[pulse,setPulse]=useVisual("coverPulse"),[strength,setStrength]=useVisual("coverStrength"),[first,setFirst]=useVisual("pulseFirst"),[second,setSecond]=useVisual("pulseSecond");
    const colorField=(title,field,value,set)=>b.jsxs("div",{className:"wave-mod-field",children:[
      b.jsx("span",{children:title}),b.jsx("span",{style:{marginLeft:"auto",fontVariantNumeric:"tabular-nums"},children:value.toUpperCase()}),
      b.jsx(IslandColor,{type:"color","aria-label":title,"data-wave-field":field,value,onChange:e=>set(e.target.value)})]},field);
    const slider=(title,field,value,set,min,max)=>b.jsxs("label",{className:"wave-mod-field wave-mod-range",children:[
      b.jsx("span",{children:title+" "+value+"%"}),b.jsx(IslandRange,{type:"range","aria-label":title,"data-wave-field":field,min,max,step:5,value,onChange:e=>set(Number(e.target.value))})]});
    return b.jsx(lr,{title:"Визуализация музыки",icon:b.jsx("span",{"aria-hidden":true,children:"≋"}),children:b.jsxs("div",{className:"wave-mod-options",children:[
      b.jsx(WaveSelect,{field:"spectrumMode",label:"Эффект на фоне",value:mode,options:[["bars","Столбики"],["wave","Волны"],["aurora","Северное сияние"],["helix","Двойная спираль"],["sparks","Искры"],["off","Выключены"]],onChange:setMode}),
      mode!=="off"&&slider("Высота эффекта","spectrumHeight",height,setHeight,10,100),
      mode!=="off"&&colorField("Цвет эффекта","spectrumTint",tint,setTint),
      b.jsx(WaveSelect,{field:"coverPulse",label:"Пульсация обложки",value:pulse?"on":"off",options:[["on","Включена"],["off","Выключена"]],onChange:n=>setPulse(n==="on")}),
      pulse&&slider("Сила пульсации","coverStrength",strength,setStrength,10,150),
      pulse&&colorField("Цвет пульсации 1","pulseFirst",first,setFirst),
      pulse&&colorField("Цвет пульсации 2","pulseSecond",second,setSecond),
      b.jsx("button",{type:"button",className:"wave-mod-reset",onClick:()=>{setMode("bars");setHeight(65);setTint("#9edfff");setPulse(true);setStrength(100);setFirst("#61dafb");setSecond("#cf88ff")},children:"Сбросить визуализацию"})
    ]})});
  }
function WaveGlassSettings() {
    const [color,saveColor]=useWavePreference("waveGlassColor","#0f1621");
    const tint=hex=>{applyWavePanelPreference("waveGlassColor",hex);saveColor(hex)};
    const [opacity, setOpacity] = useWavePreference("waveGlassOpacity", 42);
    const [motion, setMotion] = useWavePreference("waveGlassMotion", true);
    return b.jsx(lr, {
      title: "Стекло и анимация",
      icon: b.jsx("span", { "aria-hidden": true, children: "◈" }),
      children: b.jsxs("div", {
        className: "wave-mod-options",
        children: [
          b.jsxs("div",{className:"wave-mod-field",children:[
            b.jsx("span",{children:"Цвет стекла"}),b.jsx("span",{style:{marginLeft:"auto"},children:color.toUpperCase()}),
            b.jsx(IslandColor,{type:"color","data-wave-field":"glassColor",value:color,onChange:e=>tint(e.target.value),style:{width:52,height:30,cursor:"pointer"}})
          ]}),
          b.jsx("button",{type:"button",className:"wave-mod-reset",onClick:()=>tint("#0f1621"),children:"Вернуть стандартный цвет"}),
          b.jsxs("label", {
            className: "wave-mod-field wave-mod-range",
            children: [
              b.jsxs("span", { children: ["Плотность стекла ", b.jsx("output", { children: `${opacity}%` })] }),
              b.jsx(IslandRange, {
                "data-wave-field": "opacity",
                type: "range", min: 20, max: 80, step: 2, value: opacity,
                onChange: (event) => setOpacity(Number(event.target.value)),
              }),
            ],
          }),
          b.jsx(WaveSelect, {
            field: "motion",
            label: "Анимация нажатия",
            value: motion ? "on" : "off",
            options: [["on", "Пружинящая"], ["off", "Без движения"]],
            onChange: (next) => setMotion(next === "on"),
          }),
          b.jsx("button", {
            type: "button", className: "wave-mod-reset",
            onClick: () => { tint("#0f1621"); setOpacity(42); setMotion(true); },
            children: "Сбросить настройки стекла",
          }),
        ],
      }),
    });
  }

