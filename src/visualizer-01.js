      
      const yaTrackMeters=new Set();
      function yaAttachMeter(g) {
        const meter=g.context.createAnalyser();
        meter.fftSize=2048;
        meter.smoothingTimeConstant=0;
        const source=g.config.useGain?g.gainNode:g.config.useAnalyser?g.analyserNode:g.sourceNode;
        source.connect(meter);
        g.yaMeter={meter,source,values:new Float32Array(meter.frequencyBinCount)};
        yaTrackMeters.add(new WeakRef(g));
      }
      if(typeof document!=="undefined"){
        const reduced=matchMedia("(prefers-reduced-motion: reduce)");
        let bass=0,avg=0,peak=.0002,last=0,art,host,player,canvas,ctx,stamp=-1,mode,mix=0,from=0,started=0,wasPlaying=false;
        const bars=new Float32Array(48),energy=new Float32Array(48);
        function clearLines(){canvas?.remove();canvas=ctx=null;bars.fill(0)}
        function drawLines(options){
          if(!canvas){
            canvas=document.createElement("canvas");
            canvas.setAttribute("aria-hidden","true");canvas.className="ya-frequency-lines";
            canvas.style.cssText="position:absolute;left:0;width:100%;pointer-events:none;z-index:-1;";
            ctx=canvas.getContext("2d");player.appendChild(canvas);
          }
          const width=player.clientWidth,h=player.clientHeight;
          const size=Math.round(Math.min(h*.42,410)),ratio=Math.min(1.5,devicePixelRatio);
          const pw=Math.round(width*ratio),ph=Math.round(size*ratio);
          const y=art?.offsetWidth?art.getBoundingClientRect():null;
          const bounds=player.getBoundingClientRect();
          const center=y?y.top+y.height/2-bounds.top-player.clientTop:h*.48;
          // Follow the moving poster, including its spring overshoot. Keep the backing store stable.
          const cx=y?Math.min(width,Math.max(0,y.left+y.width/2-bounds.left-player.clientLeft)):width/2;
          const w=width;
          if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;canvas.style.height=size+"px"}
          const shift=Math.max(0,Math.min(1,(.5-cx/w)*4));
          const edge=100-25*shift;
          canvas.style.maskImage=shift<.001?"none":"linear-gradient(to right,#000 "+(edge-12*shift)+"%,transparent "+edge+"%)";
          canvas.style.translate=(cx-w/2)+"px "+Math.round(center-size/2)+"px";
          canvas.style.top="0";
          const c=ctx,mid=size*.5,amp=(size-10)*.005*Number(options.yaSpectrumHeight||65);
          c.setTransform(pw/w,0,0,ph/size,0,0);
          c.clearRect(0,0,w,size);
          c.lineCap=c.lineJoin="round";
          c.strokeStyle=options.yaSpectrumTint||"#9edfff";
          canvas.style.opacity=String(mix);canvas.style.transform="scaleY("+mix+")";const max=Math.max(-91,...energy);
          for(let j=0;j<48;j++){
            const target=Math.max(0,Math.min(1,(energy[j]-Math.max(-92,max-48)+j*.16)/53));
            bars[j]+=(target-bars[j])*(target>bars[j] ? .65 : .18);
          }
          const count=Math.max(24,Math.min(110,Math.floor(width/18))),step=w/2/count;
          const val=i=>{const f=Math.max(0,Math.min(46.99,(1-i/count)*47/Math.max(.24,1-(y?.width||0)/w))),k=Math.floor(f);const v=bars[k]+(bars[k+1]-bars[k])*(f-k);
            return v};
          const delta=shift-(canvas.lastShift??shift);
          canvas.lastShift=shift;
          const dt=Math.min(80,Math.max(1,last-(canvas.arcTime??last)));
          canvas.arcTime=last;
          const goal=-Math.sign(delta)*Math.sin(Math.PI*shift)**2;
          canvas.bow=(canvas.bow||0)+(goal-(canvas.bow||0))*(1-Math.exp(-dt/65));
          const lift=canvas.bow*Math.min(82,mid*.43);
          const axis=i=>mid+lift*Math.sin(Math.PI*Math.abs(i)/count);
          c.save();
          if(!art?.offsetWidth)c.globalAlpha=.35;
          if(mode==="aurora"||mode==="helix"||mode==="sparks"){
            const t=last*.001,tint=options.yaSpectrumTint||"#9edfff",alpha=c.globalAlpha;
            c.fillStyle=tint;
            if(mode==="aurora"){
              const gradient=c.createLinearGradient(0,mid-amp,0,mid+amp);
              for(const [p,a] of [[0,"00"],[.38,"77"],[.54,"b0"],[1,"00"]])gradient.addColorStop(p,tint+a);
              c.fillStyle=gradient;
              for(let k=0;k<4;k++){
                c.beginPath();
                for(let side of [-1,1])for(let n=-count;n<=count;n++){
                  const i=n*side,f=val(Math.abs(i)),edge=Math.min(1,(count-Math.abs(i))/8);
                  const bend=.2*Math.sin(i*.12+t+k*.8)+.12*Math.cos(i*.21-t*.64+k);
                  c.lineTo(w/2+i*step,axis(i)+amp*edge*(bend+side*(.04+f*.62)*(1-k*.13)));
                }
                c.closePath();c.globalAlpha=alpha*.37;c.fill();
                c.globalAlpha=alpha*.16;c.lineWidth=1;c.stroke();
              }
            }else if(mode==="helix"){
              for(let strand of [-1,1]){
                c.beginPath();
                for(let i=-count*2;i<=count*2;i++){
                  const j=i*.5,f=val(Math.abs(j)),edge=Math.min(1,(count-Math.abs(j))/6);
                  const dy=amp*edge*(.13+.84*f)*Math.sin(j*.29-t*2.6);
                  c.lineTo(w/2+j*step,axis(j)+strand*dy);
                }
                c.globalAlpha=alpha*(strand===1 ? .9:.48);c.lineWidth=1.6+bass;c.stroke();
              }
              c.beginPath();
              for(let i=-count;i<count;i+=2){
                const dy=amp*Math.min(1,(count-Math.abs(i))/6)*(.13+.84*val(Math.abs(i)))*Math.sin(i*.29-t*2.6);
                c.moveTo(w/2+i*step,axis(i)-dy);c.lineTo(w/2+i*step,axis(i)+dy);
              }
              c.globalAlpha=alpha*.24;c.lineWidth=1;c.stroke();
            }else{
              for(let k=0;k<5;k++){
                c.beginPath();
                for(let i=-count;i<count;i++){
                  const f=val(Math.abs(i)),edge=Math.min(1,(count-Math.abs(i))/6);
                  const phase=(t*(.36+.07*k)+i*1.618+k*.37)%1;
                  const p=phase<0?phase+1:phase;
                  const x=w/2+step*(i+.48*Math.sin(t+i+k)),y=axis(i)+amp*(1-2*p)*(.12+.86*f);
                  const r=edge*(.6+f*2.3)*Math.sin(p*Math.PI);
                  c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2);
                }
                c.globalAlpha=alpha*(.32+k*.14);c.fill();
              }
            }
          }else if(mode==="wave"){
            for(let layer=0;layer<3;layer++){
              c.lineWidth=layer===0?2:1.2;
              for(const side of [-1,1]){
                c.beginPath();
                for(let i=-count;i<=count;i++){
                  const x=w/2+i*step,env=Math.min(1,(count-Math.abs(i))/6);
                  const f=val(Math.abs(i)),dy=side*amp*env*f*(1-layer*.23)*(.68+.32*Math.cos(i*.47+layer*1.6));
                  c.lineTo(x,axis(i)+dy);
                }
                c.strokeStyle=(options.yaSpectrumTint||"#9edfff")+["b8","72","45"][layer];c.stroke();
              }
            }
          }else{
            c.lineWidth=Math.min(4,step*.42);
            for(let i=0;i<count;i++){
              const env=Math.min(1,(count-i)/7),f=val(i),dy=Math.max(.4,amp*f*f)*env;
              c.globalAlpha=(art?.offsetWidth?1:.32)*(.14+.68*f)*env;
              c.beginPath();
              for(const sign of [-1,1]){
                const x=w/2+sign*(i+.5)*step;c.moveTo(x,axis(i+.5)-dy);c.lineTo(x,axis(i+.5)+dy);
              }
              c.stroke();
            }
          }
          c.restore();
        }
        const update=(now)=>{
          if(wasPlaying && mix===1 && now-last<30){requestAnimationFrame(update);return}
          last=now;
          const opt=document.documentElement.dataset;
          if(!player?.isConnected || now-stamp>240 || !art?.isConnected){
            stamp=now;
            const next=document.querySelector('[class*="FullscreenPlayerDesktop_root__"],[class*="FullscreenPlayerMobile_root__"]');
            if(next!==player){clearLines();player=next}
            art=player?.querySelector(".FullscreenPlayerDesktopPoster_root__d__YD,.FullscreenPlayerMobileContent_coverWrapper___Y6ll");
            host=art?.closest(".FullscreenPlayerDesktopContent_fullscreenContent__Nvety,.FullscreenPlayerMobileContent_contentContainer__ILyg5");
          }
          mode=opt.yaSpectrumMode||"bars";
          const pulse=opt.yaCoverPulse!=="false";
          if(!player?.offsetWidth || reduced.matches || opt.waveGlassMotion==="off" || (!pulse&&mode==="off")){
            host?.style.removeProperty("--ya-beat");host?.style.removeProperty("--ya-glow");mix=from=0;wasPlaying=false;clearLines();bass=avg=0;peak=.0002;
            setTimeout(()=>requestAnimationFrame(update),200);return;
          }
          let level=0,playing=false;
          energy.fill(-130);
          for(const ref of yaTrackMeters){
            const g=ref.deref();
            if(!g||g.context.state==="closed"){yaTrackMeters.delete(ref);continue}
            if(g.audioElement.paused||g.audioElement.ended||g.context.state!=="running")continue;
            const {meter,values}=g.yaMeter,hz=g.context.sampleRate/meter.fftSize;
            meter.getFloatFrequencyData(values);
            let sum=0;
            for(let k=1;k<values.length&&k*hz<=165;k++)sum+=10**(values[k]/10);
            level=Math.max(level,Math.sqrt(sum));playing=true;
            if(mode!=="off")for(let j=0;j<48;j++){
              const low=Math.max(1,Math.floor(43*240**(j/48)/hz));
              const high=Math.min(values.length,Math.max(low+1,Math.ceil(43*240**((j+1)/48)/hz)));
              for(let k=low;k<high;k++)energy[j]=Math.max(energy[j],values[k]);
            }
          }
          peak=Math.max(.00002,level,peak*.955);avg+=.12*(level-avg);
          const hit=level<.000008?0:Math.min(1,(.35*level+2.4*Math.max(0,level-avg))/peak);
          if(playing!==wasPlaying){
            from=mix;started=now;wasPlaying=playing;
          }
          const progress=Math.min(1,(now-started)/(playing?280:680));
          const ease=progress*progress*(3-2*progress);
          mix=from+((playing?1:0)-from)*ease;
          if(playing)bass=Math.max(hit,bass*.75);
          else if(!mix)bass=0;
          host?.style.setProperty("--ya-glow",pulse?mix.toFixed(3):"0");
          if(!playing){avg=0;peak=.0002}
          host?.style.setProperty("--ya-beat",pulse?(mix*bass*Number(opt.yaCoverStrength||100)/100).toFixed(3):"0");
          if(mode==="off" || (!playing && mix<=0)){
            if(canvas)clearLines();
          }else if(playing){
            drawLines(opt);
          }else if(canvas){
            canvas.style.transform="scaleY("+mix+")";
            canvas.style.opacity=String(mix);
          }
          if(playing||mix>0)requestAnimationFrame(update);else setTimeout(()=>requestAnimationFrame(update),80);
        };
        requestAnimationFrame(update);
      }
