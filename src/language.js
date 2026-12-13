      function yaLanguageIsland(service){
        const key="yaMusic.firstLanguage.v1";
        function mount(){
          try{if(localStorage.getItem(key))return}catch{}
          if(!document.body || document.getElementById("ya-language-island"))return;
          const strings={
            ru:["Русский","Выберите язык","Продолжить"],
            en:["English","Choose your language","Continue"],
            kk:["Қазақша","Тілді таңдаңыз","Жалғастыру"],
            uz:["O‘zbekcha","Tilni tanlang","Davom etish"]
          };
          const codes=Object.keys(strings).filter(k=>service.getAvailableLanguages().includes(k));
          if(!codes.length)return;
          const dlg=document.createElement("dialog");
          dlg.id="ya-language-island";
          dlg.setAttribute("aria-labelledby","yli-title");
          dlg.innerHTML=`<style>
          #ya-language-island{position:fixed;inset:0;margin:auto;padding:26px 20px 20px;width:min(380px,calc(100vw - 28px));max-height:calc(100dvh - 28px);box-sizing:border-box;overflow:auto;border:1px solid #e6f4ff4a;border-radius:36px;background:linear-gradient(140deg,#d2f3ff26,transparent 48%,#b5caff13),#0b172b99;box-shadow:inset 0 1px 1px #fff5,inset 0 -1px 1px #a5c9ff26,0 24px 64px #01081766;backdrop-filter:blur(34px) saturate(155%);color:white;color-scheme:dark;font:500 16px/1.35 var(--ym-font-text,"YS Text",sans-serif);-webkit-app-region:no-drag}
          #ya-language-island::backdrop{background:#050a134d;backdrop-filter:blur(7px)}
          #ya-language-island h2{color:white;font:var(--ym-font-weight-bold,700) 24px/1.15 var(--ym-font-heading,"YSMusic Headline",sans-serif);margin:0 12px 16px;text-align:left;outline:none}
          #ya-language-island .yli-grid{display:grid;gap:4px;position:relative;isolation:isolate}
          #ya-language-island label{position:relative;display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;padding:0 14px;min-height:48px;color:#ffffffda;border-radius:999px;cursor:pointer;font:inherit}
          #ya-language-island input{position:absolute;inset:0;margin:0;width:100%;height:100%;opacity:0;cursor:pointer}
          #ya-language-island label:hover{background:#ffffff0d}
          #ya-language-island label:has(:checked){color:#fff}
          #ya-language-island .yli-glass{position:absolute;inset:0 0 auto;height:48px;pointer-events:none;z-index:-1;border-radius:999px;transform:translateY(var(--row,0px));background:linear-gradient(150deg,#edfaff36,#e3f7ff0a 60%,#c2eaff22),#91caff19;box-shadow:inset 0 0 0 1px #e0f6ff54,inset 0 1px 1px #ffffff90,0 4px 12px #030e2430}
          #ya-language-island label svg{visibility:hidden;stroke-dasharray:24;pointer-events:none}
          #ya-language-island input:checked~svg{visibility:visible}
          #ya-language-island label span{translate:0}
          #ya-language-island input:checked+span{translate:4px 0}
          #ya-language-island label:has(:focus-visible),#ya-language-island button:focus-visible{outline:2px solid #fff;outline-offset:2px}
          #ya-language-island button{display:block;width:100%;height:48px;border:0;border-radius:999px;margin-top:18px;background:linear-gradient(120deg,#fff,#deefff);box-shadow:inset 0 1px 2px white,0 4px 20px #02173238;color:#111820;font:700 16px/1 var(--ym-font-text,"YS Text",sans-serif);cursor:pointer}
          #ya-language-island button:hover{background:#edf4fc}
          @keyframes yliEnter{from{opacity:0;clip-path:inset(43% 32% round 99px);scale:.9}to{opacity:1;clip-path:inset(-1px round 36px);scale:1}}
          @keyframes yliTick{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}
          @keyframes yliText{from{opacity:.3;translate:0 4px}to{opacity:1;translate:0}}
          @media(prefers-reduced-motion:no-preference){
            html:not([data-wave-glass-motion="off"]) #ya-language-island[open]{animation:yliEnter .42s cubic-bezier(.16,.84,.28,1) backwards}
            html:not([data-wave-glass-motion="off"]) #ya-language-island :is(label,button){transition:scale .16s,background-color .16s}
            html:not([data-wave-glass-motion="off"]) #ya-language-island :is(button,label):active{scale:.98}
            html:not([data-wave-glass-motion="off"]) #ya-language-island .yli-glass{transition:transform .39s cubic-bezier(.22,.92,.3,1.12)}
            html:not([data-wave-glass-motion="off"]) #ya-language-island label span{transition:translate .28s ease}
            html:not([data-wave-glass-motion="off"]) #ya-language-island input:checked~svg{animation:yliTick .26s .16s ease-out backwards}
            html:not([data-wave-glass-motion="off"]) #ya-language-island :is(h2,button) span{display:inline-block;animation:yliText .23s ease-out}
          }</style>
          <h2 tabindex="-1" id="yli-title"></h2>
          <form><div class="yli-grid" role="radiogroup" aria-labelledby="yli-title"><div class="yli-glass" aria-hidden="true"></div></div>
          <button type="submit"><span></span></button></form>`;
          let chosen=codes.includes("ru")?"ru":codes[0];
          const render=()=>{
            dlg.lang=chosen;
            dlg.querySelector(".yli-glass").style.setProperty("--row",codes.indexOf(chosen)*52+"px");
            ["h2","button"].forEach((tag,index)=>{
              const text=document.createElement("span");text.textContent=strings[chosen][index+1];dlg.querySelector(tag).replaceChildren(text);
            });
          };
          codes.forEach((code)=>{
            const lab=document.createElement("label"),radio=document.createElement("input");
            lab.lang=code;
            radio.type="radio";radio.name="yaLanguage";radio.value=code;radio.checked=code===chosen;
            radio.onchange=()=>{chosen=code;render()};
            lab.innerHTML='<span></span><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 11.5l4.4 4.4L18 6" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
            lab.firstElementChild.textContent=strings[code][0];lab.prepend(radio);dlg.querySelector(".yli-grid").append(lab);
          });
          render();
          dlg.addEventListener("keydown",ev=>ev.stopPropagation());
          dlg.addEventListener("close",()=>dlg.remove());
          dlg.querySelector("form").onsubmit=async ev=>{
            ev.preventDefault();
            const btn=dlg.querySelector("button");if(btn.disabled)return;
            btn.disabled=true;
            if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&document.documentElement.dataset.waveGlassMotion!=="off")
              await dlg.animate([{opacity:1,scale:1},{opacity:0,scale:.91}],{duration:170,fill:"forwards"}).finished.catch(()=>{});
            try{localStorage.setItem(key,chosen);service.setLanguage(chosen);dlg.close()}
            catch(err){try{localStorage.removeItem(key)}catch{}btn.disabled=false;dlg.getAnimations().forEach(x=>x.cancel());console.error(err)}
          };
          document.body.append(dlg);dlg.showModal();dlg.querySelector("h2").focus({preventScroll:true});
        }
        const start=()=>setTimeout(mount,300);
        if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
      }
