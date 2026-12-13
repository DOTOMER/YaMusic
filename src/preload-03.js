
// The glass theme runs only in the desktop music renderer.
if (window.location.protocol === "music-application:") {
  window.addEventListener("DOMContentLoaded", () => {
    const svgNS = "http://www.w3.org/2000/svg";
    function svgNode(name, attributes) {
      const element = document.createElementNS(svgNS, name);
      for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
      return element;
    }

    const svg = svgNode("svg", { width: 0, height: 0, "aria-hidden": "true" });
    svg.style.position = "absolute";
    const clearBlack = svgNode("filter", { id: "wave-clear-black", "color-interpolation-filters": "sRGB" });
    clearBlack.append(svgNode("feColorMatrix", {
      type: "matrix",
      values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  .85 1 .55 0 0"
    }));
    const alpha = svgNode("feComponentTransfer", {});
    alpha.append(svgNode("feFuncA", { type: "gamma", amplitude: 1, exponent: .7, offset: 0 }));
    clearBlack.append(alpha);
    svg.append(clearBlack);
    const root = document.documentElement;
    function mountFilters() {
      if (!svg.isConnected) root.append(svg);
      root.style.setProperty("--wave-clear-black", 'url("#wave-clear-black")');
    }
    mountFilters();
    new MutationObserver(() => {
      if (!svg.isConnected) mountFilters();
    }).observe(root, { childList: true });

    const vibeSettingsControls = '.VibeSettings_root__ufZlV :is(.VibeSettings_actions__ckbMt button, .VibeRestrictions_root__efJez button)';
    const navbarIslandControls = '.NavbarDesktop_root__scYzp [data-test-id^="NAVBAR_NAVIGATION_ITEM_"]';
    const scrollTimers=new WeakMap();
    document.addEventListener("scroll",event=>{
      const el=event.target===document?document.scrollingElement:event.target;
      if(!(el instanceof HTMLElement)||el.scrollHeight<=el.clientHeight)return;
      if(!scrollTimers.has(el))el.setAttribute("data-ya-scrolling","");
      clearTimeout(scrollTimers.get(el));
      scrollTimers.set(el,setTimeout(()=>{
        el.removeAttribute("data-ya-scrolling");
        scrollTimers.delete(el);
      },640));
    },{capture:true,passive:true});
    {
      let drag;
      const endDrag=(e,cancel=false)=>{
        if(!drag || (e.pointerId!=null && e.pointerId!==drag.id))return;
        const {box,id,offset,initial,close}=drag;
        drag=null;
        if(box.hasPointerCapture(id))box.releasePointerCapture(id);
        const dismiss=!cancel && offset>=Math.min(75,box.offsetHeight*.18);
        box.style.translate=initial;
        box.removeAttribute('data-ya-drag');
        const done=()=>{if(!dismiss||!box.isConnected)return;
          if(close)close.click();else box.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',keyCode:27,bubbles:true,cancelable:true}))};
        if(reduceMotion.matches || root.dataset.waveGlassMotion==="off" || !offset)return done();
        box.animate([{translate:'0 '+offset+'px'},{translate:dismiss?'0 '+(offset+50)+'px':'0 0',opacity:dismiss?0:1}],
          {duration:dismiss?115:220,easing:'ease-out'}).onfinish=done;
      };
      window.addEventListener('pointerdown',e=>{
        if(e.button!==0||!e.isPrimary||drag||!(e.target instanceof Element))return;
        const box=e.target.closest('.Equalizer_modal__yW0lz,:is(.QualitySettingsModal_root__f3gE2,:is([role=dialog],[role=menu]):not([data-test-id=MOBILE_FULLSCREEN_PLAYER_MODAL]):has(.QualitySettings_root__bsEFH))');
        if(!box||e.target.closest('button,input,select,a,[role=slider],[role=switch],[role=button]'))return;
        if(!e.target.closest('.Equalizer_modalHeader__BaeWi') && e.clientY-box.getBoundingClientRect().top>36)return;
        const close=box.querySelector('[data-test-id="EQUALIZER_MODAL_CLOSE_BUTTON"],.Equalizer_modalHeader__BaeWi button');
        if(!close&&!box.matches(':is(.QualitySettingsModal_root__f3gE2,:is([role=dialog],[role=menu]):not([data-test-id=MOBILE_FULLSCREEN_PLAYER_MODAL]):has(.QualitySettings_root__bsEFH))'))return;
        box.setPointerCapture(e.pointerId);
        drag={id:e.pointerId,box,start:e.clientY,offset:0,initial:box.style.translate,close};
        box.setAttribute('data-ya-drag','');
        e.preventDefault();e.stopPropagation();
      },true);
      window.addEventListener('pointermove',e=>{
        if(!drag||drag.id!==e.pointerId)return;
        drag.offset=Math.max(0,e.clientY-drag.start);
        drag.box.style.translate='0 '+drag.offset+'px';
      },true);
      window.addEventListener('pointerup',e=>endDrag(e),true);
      for(const name of ['pointercancel','lostpointercapture','blur'])window.addEventListener(name,e=>endDrag(e,true),true);
    }
    let rowFrame=0;
    window.addEventListener('pointermove',ev=>{
      if(rowFrame||!(ev.target instanceof Element)||root.dataset.waveGlassMotion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      const row=ev.target.closest('.CarouselWithColumnsBlock_column__oMRES .HorizontalCardContainer_root__YoAAP');
      if(!row)return;
      rowFrame=requestAnimationFrame(()=>{
        rowFrame=0;
        const rect=row.getBoundingClientRect();
        row.style.setProperty('--wave-light-x',(ev.clientX-rect.left)+'px');
        row.style.setProperty('--wave-light-y',(ev.clientY-rect.top)+'px');
      });
    },{passive:true});
    const islandCardButtons = ":is(.ShortcutsModal_modalHeader__IYJ9m button,.AboutAppModal_modalHeader__q1NPj button,.AboutAppModal_link__i3P3P),[data-test-id=FULLSCREEN_VIDEO_PLAYER_CLOSE_BUTTON],:is(.VideoPlayerBarDesktop_root__OxypO button,.VideoPlayerBarContainerDesktop_root__Aw4GO .ClipCard_playButton__0Wyss,.VideoPlayerBarContainerDesktop_carouselControls__OwWar button),.CarouselWithColumnsBlock_column__oMRES .HorizontalCardContainer_root__YoAAP:has(.Meta_titleContainer__gDuXr) .CommonControlsBar_controls__QrogT button,.BaseNotification_controls__wl3PO button,.PlayerBarMobile_infoButtons__JXxfv button,[data-test-id=TRACK_CONTEXT_MENU] > [role=menu] > :is(button,a,[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio]),:is(.FullscreenPlayerMobile_header__8KH28,.FullscreenPlayerMobile_footerContainer__aupK1,.SonataFullscreenControlsMobile_root__H6MQ7,.FullscreenPlayerMobileContent_trackInfo__IPGjo) button,.TrackAboutModalDesktop_header__7Zl2n button,[data-test-id=TRACK_ABOUT_MODAL_CLOSE_BUTTON],.TrailerFooter_root__LKXby :is(button,a),.TrailerHeader_playButton__MGmhZ,.TrailerModal_header__0h1zj button,.ConcertCard_button__GQxNL,.ConcertCardWithImage_button__osv22,.NeuromusicButton_button__kT4GN,.EqualizerPresets_button__D8s_l,.EqualizerPresets_container__ABVY8 [role=menuitem],.QualitySettings_expandedItem__kCxQb,.Equalizer_header__oL2Ii [role=switch]";
    const boundedControls = [
      islandCardButtons,
      navbarIslandControls,
      '[data-test-id="MY_VIBE_PLAY_BUTTON"], [data-test-id="MY_VIBE_PAUSE_BUTTON"]',
      vibeSettingsControls,
      '[class*="InStyle_root__"] [class*="InStyle_tab__"]',
      '.NewRelease_root__W0T4a :is(.NewReleaseCard_button__WPk82, .NewRelease_trailerButton__OYAW6)',
      '[class*="AlbumPage_root__"] [class*="CommonPageHeader_controls__"] :is(button, a)',
      '[class*="AlbumPage_root__"] [class*="CommonTrack_root__"] button',
      'html:has([class*="AlbumPage_root__"]) [class*="InnerHeader_actions__"] button',
      ':is(.AlbumCard_controls__yuO40, .ArtistCard_controls__jsqqI, .PlaylistCard_controls__Ej8Rz, .UpcomingAlbumCard_controls__fQ50f) button',
      'button[class*="CarouselControls_control__"]',
      '[class*="MusicHistoryPage_root__"] [class*="MusicHistoryPage_tab__"]',
      '[class*="MusicHistoryPage_root__"] [class*="MusicHistoryPage_header__"] button',
      '[class*="PageHeaderArtist_controls__"] :is(button, a)',
      '[class*="ArtistPage_root__"] [class*="NewReleaseCard_button__"]',
      'html:has([class*="ArtistPage_root__"]) [class*="InnerHeader_actions__"] button',
      '[class*="PlaylistPage_root__"] [class*="PlaylistPageHeader_header__"] button:not([class*="PageHeaderPlaylistCover_coverButton__"])',
      '[class*="PlaylistPage_root__"] [class*="PlaylistFilters_filter__"]',
      '[class*="PlayButtonWithCover_root__"] button[class*="PlayButtonWithCover_playButton__"]',
      '[class*="CompositeHeader_static__"] [class*="Tab_root__"]',
      '[class*="Vibes_root__"] [class*="Vibes_tab__"]',
      '[class*="LikesAndHistoryItem_root__"]',
      '[class*="AlbumPromoCard_button__"]',
      '[class*="Vibes_root__"] [class*="VibeButton_root__"]'
    ].join(",");
    const controls = [
      boundedControls,
      '[class*="FullscreenPlayerDesktopControls_sonataControls__"] button',
      '[class*="FullscreenPlayerDesktopControls_root__"] button:is([class*="FullscreenPlayerDesktopControls_playQueueButton__"], [class*="FullscreenPlayerDesktopControls_menuButton__"], [class*="FullscreenPlayerDesktopControls_likeButton__"], [class*="FullscreenPlayerDesktopControls_speedButton__"])',
      '[class*="BaseSonataControlsDesktop_sonataButton__"]',
      '[class*="VibeBlock_button__"]',
      '[class*="VibeBlock_settingsButton__"] button',
      '[class*="NavbarDesktop_navigation__"] :is(a, button)',
      '[class*="SearchPage_tab__"] :is(a, button), button[class*="SearchPage_tab__"], a[class*="SearchPage_tab__"]',
      '[class*="UserProfile_userId__"] button',
      '[class*="FullscreenPlayerDesktop_closeButton__"], [class*="FullscreenPlayerDesktopControls_syncLyricsButton__"]',
      '[class*="SearchPage_root__"] [class*="Tab_root__"]',
      '[class*="EditorialVibes_controls__"] :is(a, button)',
      'button[class*="VibeCardView_root__"], a[class*="VibeCardView_root__"]' 
    ].join(",");
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = new WeakMap();
    let active = null;
    let pressed = null;
    let pressedPointer = null;
    let pullOrigin = null;
    let pullAnimation = null;
    let pullTransform = "none";
    const pullReleases = new WeakMap();

    function pullWithinBounds(a, b, d, x, y) {
      const { width, height } = pullOrigin.bounds;
      const fitX = (width - 2 * Math.abs(x)) / (a * width + Math.abs(b) * height);
      const fitY = (height - 2 * Math.abs(y)) / (d * height + Math.abs(b) * width);
      const fit = Math.min(1, fitX, fitY);
      return `matrix(${a * fit}, ${b * fit}, ${b * fit}, ${d * fit}, ${x}, ${y})`;
    }

    function movePull(event) {
      if (!pullOrigin || event.pointerId !== pressedPointer) return;
      if (reduceMotion.matches || root.dataset.waveGlassMotion === "off") {
        pullAnimation?.cancel();
        pullAnimation = null;
        return;
      }

      const dx = event.clientX - pullOrigin.x;
      const dy = event.clientY - pullOrigin.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 1 && !pullAnimation) return;
      const directionX = dx / (distance || 1);
      const directionY = dy / (distance || 1);
      const amount = 1 - Math.exp(-((distance / 28) ** 2));
      const stretch = pullOrigin.stretch * amount;
      const shift = pullOrigin.shift * amount;
      const cross = stretch * directionX * directionY;
      const a = 1 + stretch * directionX ** 2;
      const d = 1 + stretch * directionY ** 2;
      const x = shift * directionX;
      const y = shift * directionY;
      pullTransform = pullOrigin.bounds
        ? pullWithinBounds(a, cross, d, x, y)
        : `matrix(${a}, ${cross}, ${cross}, ${d}, ${x}, ${y})`;
      const frame = { transform: pullTransform, composite: "add" };
      if (pullAnimation) {
        pullAnimation.effect.setKeyframes([frame, frame]);
      } else {
        pullAnimation = pressed.animate([frame, frame], { duration: 1, fill: "both" });
      }
    }

    const myWave = '[data-test-id="MY_VIBE_PLAY_BUTTON"], [data-test-id="MY_VIBE_PAUSE_BUTTON"]';
    const echoes = new Set();
    window.addEventListener("click", event => {
      const button = event.target.closest?.(myWave);
      if (!button || button.matches(':disabled,[aria-disabled="true"]') ||
          reduceMotion.matches || root.dataset.waveGlassMotion === "off") return;
      for (const echo of echoes) echo.remove();
      echoes.clear();
      const pause = button.dataset.testId === "MY_VIBE_PAUSE_BUTTON";
      const rect = button.getBoundingClientRect();
      for (const delay of [0, 105]) {
        const echo = document.createElement("div");
        echo.style.cssText = "position:fixed;pointer-events:none;z-index:9999;border-radius:999px;border:1px solid #fff9;box-shadow:0 0 16px #ffbdde66,inset 0 0 18px #ffefa844;opacity:0;box-sizing:border-box";
        Object.assign(echo.style, {
          left: rect.left + "px", top: rect.top + "px",
          width: rect.width + "px", height: rect.height + "px"
        });
        document.body.append(echo);
        echoes.add(echo);
        const frames = [
          { transform:"scale(.86,.76)", opacity:0 },
          { transform:"scale(1,1)", opacity:delay ? .38 : .8, offset:.22 },
          { transform:"scale(1.48,2.4)", opacity:0 }
        ];
        const pulse = echo.animate(frames, {
          delay, duration:pause ? 420 : 620, direction:pause ? "reverse" : "normal",
          easing:pause ? "ease-in" : "cubic-bezier(.18,.58,.35,1)"
        });
        pulse.onfinish = pulse.oncancel = () => { echo.remove(); echoes.delete(echo); };
      }
    }, true);

    function animatePress(element, down) {
      if (reduceMotion.matches || root.dataset.waveGlassMotion === "off") {
        motion.get(element)?.cancel();
        return;
      }
      const currentScale = getComputedStyle(element).scale;
      const from = currentScale === "none" ? "1" : currentScale;
      motion.get(element)?.cancel();
      const wide = element.matches(boundedControls);
      const fullPress = element.matches(islandCardButtons) || element.matches(myWave) || element.matches(vibeSettingsControls) || element.matches(navbarIslandControls);
      const frames = down
        ? [{ scale: from }, { scale: fullPress ? ".94" : wide ? ".994" : ".98" }]
        : [
            { scale: from, offset: 0 },
            { scale: fullPress ? "1.025" : wide ? "1" : "1.012", offset: .46 },
            { scale: fullPress ? ".993" : wide ? ".998" : ".995", offset: .73 },
            { scale: "1", offset: 1 }
          ];
      motion.set(element, element.animate(frames, {
        duration: down ? 125 : 330,
        easing: down ? "cubic-bezier(.2,.8,.25,1)" : "cubic-bezier(.2,.65,.3,1)",
        fill: down ? "forwards" : "none"
      }));
    }

    function clearPress(event) {
      if (!pressed || (event && event.pointerId !== pressedPointer)) return;
      if (pullAnimation) {
        pullAnimation.cancel();
        pullAnimation = null;
        if (!reduceMotion.matches && root.dataset.waveGlassMotion !== "off") {
          const { a, b, c, d, e, f } = new DOMMatrixReadOnly(pullTransform);
          const rebound = -.19;
          const undershoot = pullOrigin?.bounds
            ? pullWithinBounds(1, 0, 1, e * rebound, f * rebound)
            : `matrix(${1 + (a - 1) * rebound}, ${b * rebound}, ${c * rebound}, ${1 + (d - 1) * rebound}, ${e * rebound}, ${f * rebound})`;
          const release = pressed.animate(
            [
              { transform: pullTransform, composite: "add", offset: 0, easing: "cubic-bezier(.2,.72,.36,1)" },
              { transform: undershoot, composite: "add", offset: .56, easing: "cubic-bezier(.22,.6,.36,1)" },
              { transform: "none", composite: "add", offset: 1 }
            ],
            { duration: 345 }
          );
          pullReleases.set(pressed, release);
        }
      }
      pullOrigin = null;
      pressed.removeAttribute("data-wave-glass-pressed");
      animatePress(pressed, false);
      pressed = null;
      pressedPointer = null;
    }

    function lightAt(event) {
      const target = event.target instanceof Element ? event.target.closest(controls) : null;
      const next = pressed && event.pointerId === pressedPointer ? pressed : target?.matches(':disabled, [aria-disabled="true"]') ? null : target;
      if (next !== active) {
        active?.removeAttribute("data-wave-glass-active");
        active = next;
        if (active && !active.matches(myWave)) active.setAttribute("data-wave-glass-active", "");
      }
      if (!active) return;
      const bounds = active.getBoundingClientRect();
      const x = Math.max(0, Math.min(bounds.width, event.clientX - bounds.left));
      const y = Math.max(0, Math.min(bounds.height, event.clientY - bounds.top));
      active.style.setProperty("--wave-light-x", `${x}px`);
      active.style.setProperty("--wave-light-y", `${y}px`);
    }

    let pendingMove = 0;
    let latestMove;
    window.addEventListener("pointermove", (event) => {
      if (pressed && event.pointerId !== pressedPointer) return;
      latestMove = event;
      if (pendingMove) return;
      pendingMove = requestAnimationFrame(() => {
        pendingMove = 0;
        movePull(latestMove);
        lightAt(latestMove);
      });
    }, { passive: true });

    function cancelPendingMove() {
      cancelAnimationFrame(pendingMove);
      pendingMove = 0;
    }
    window.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || !event.isPrimary) return;
      cancelPendingMove();
      clearPress();
      lightAt(event);
      if (!active) return;
      pressed = active;
      pressedPointer = event.pointerId;
      pullReleases.get(pressed)?.cancel();
      const bounds = pressed.getBoundingClientRect();
      const diameter = Math.min(bounds.width, bounds.height);
      const radius = getComputedStyle(pressed).borderTopLeftRadius;
      const radiusPixels = radius.endsWith("%") ? parseFloat(radius) * diameter / 100 : parseFloat(radius);
      const circular = Math.max(bounds.width, bounds.height) < diameter * 1.2 && radiusPixels >= diameter * .42;
      const homeControl = pressed.matches(boundedControls);
      if (diameter > 0 && (circular || homeControl)) {
        const stretch = circular ? .14 : Math.min(.09, 8 / Math.max(bounds.width, bounds.height));
        const shift = circular ? Math.min(3, diameter * .07) : 2;
        pullOrigin = { x: event.clientX, y: event.clientY, stretch, shift, bounds: homeControl ? bounds : null };
      }
      if (!pressed.matches(myWave)) pressed.setAttribute("data-wave-glass-pressed", "");
      animatePress(pressed, true);
    }, { passive: true });
    window.addEventListener("pointerup", (event) => {
      cancelPendingMove();
      clearPress(event);
      lightAt(event);
    }, { passive: true });
    window.addEventListener("pointercancel", (event) => {
      cancelPendingMove();
      clearPress(event);
    }, { passive: true });
    window.addEventListener("blur", () => {
      cancelPendingMove();
      clearPress();
      active?.removeAttribute("data-wave-glass-active");
      active = null;
    });
  }, { once: true });
}

if (window.location.origin === "https://passport.yandex.ru") {
  function showsPushCode(form) {
    const heading = [...form.querySelectorAll("h1, h2, [role='heading']")].some(
      (element) => /код из пуш[-‑– ]уведомления/iu.test(element.textContent)
    );
    if (heading) return true;
    const methods = [...form.querySelectorAll("button")].map((button) => button.textContent.trim());
    return methods.includes("Войти по картинке") && methods.includes("Войти с паролем");
  }

  window.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const back = target?.closest(".back-button-wrapper, button[aria-label='Назад']");
    const form = back?.closest(".auth-layout.yandex-layout");
    if (!form || back.disabled || !showsPushCode(form)) return;

    window.setTimeout(() => {
      if (back.isConnected && back.getClientRects().length && showsPushCode(form)) {
        electron.ipcRenderer.send("YAMUSIC_AUTH_BACK_FALLBACK");
      }
    }, 850);
  }, { capture: true });
}
