      function yaWelcome(signedIn){
        const key="yamusic.welcome.shown";
        const id="yamusic-welcome";
        if(!signedIn){
          document.getElementById(id)?.remove();
          try{localStorage.removeItem(key)}catch{}
          return;
        }
        try{if(localStorage.getItem(key)==="1")return}catch{}
        const timer=setTimeout(()=>{
          if(document.getElementById(id))return;
          const el=document.createElement("div");
          el.id=id;
          el.setAttribute("role","status");
          el.setAttribute("aria-live","polite");
          el.textContent="Спасибо, что выбрали YaMusic!";
          document.body.appendChild(el);
          try{localStorage.setItem(key,"1")}catch{}
          const motion=!matchMedia("(prefers-reduced-motion: reduce)").matches && document.documentElement.dataset.waveGlassMotion!=="off";
          if(motion)el.animate([{opacity:0,transform:"translateY(-15px) scale(.86)"},{opacity:1,transform:"translateY(2px) scale(1.025)",offset:.72},{opacity:1,transform:"none"}],{duration:380,easing:"ease-out"});
          setTimeout(()=>{
            if(!motion){el.remove();return}
            el.animate([{opacity:1},{opacity:0,transform:"translateY(-10px) scale(.95)"}],{duration:210,easing:"ease-in",fill:"forwards"}).onfinish=()=>el.remove();
          },4000);
        },650);
        return ()=>clearTimeout(timer);
      }
