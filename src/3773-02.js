          if(a.el?.classList.contains("SyncLyricsScroller_root__amiLm") &&
             !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
             document.documentElement.dataset.waveGlassMotion!=="off"){
            u.preventDefault();
            const step=v*h.sensitivity, now=performance.now();
            const prev=a.yaLyricsMotion, wrap=a.wrapperEl;
            const from=a.getTranslate();
            const carry=prev && Math.sign(step)===prev.sign && now-prev.time<110;
            const base=carry?a.translate:from;
            const end=Math.max(a.maxTranslate(),Math.min(a.minTranslate(),base+step));
            if(prev){clearTimeout(prev.timer);prev.animation?.cancel()}
            const st=a.yaLyricsMotion={sign:Math.sign(step),time:now};
            a.setTransition(0);
            a.setTranslate(end);
            o("scroll",u);
            const duration=Math.abs(step)<40?0:96;
            if(duration && Math.abs(end-from)>1){
              st.animation=wrap.animate([
                {transform:"translate3d(0,"+from+"px,0)"},
                {transform:"translate3d(0,"+end+"px,0)"}
              ],{duration,easing:"cubic-bezier(.25,.28,.54,1)"});
            }
            st.timer=setTimeout(()=>{
              if(a.destroyed || a.yaLyricsMotion!==st)return;
              a.yaLyricsMotion=null;
              if(!a.el?.isConnected)return;
              a.updateActiveIndex();
              a.updateSlidesClasses();
            },175);
            return false;
          }
