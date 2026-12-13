  function neutralTheme(hex){
    if(!/^#([0-9a-f]{2})\1\1$/i.test(hex)) return "";
    const dark=parseInt(hex.slice(1,3),16)<118;
    const ink=dark?"#fff":"#000";
    const shade=dark?"white":"black";
    return `
    html:is(.ym-dark-theme,.ym-light-theme),html :is(.ym-dark-theme,.ym-light-theme){
      --ym-controls-color-primary-default-enabled:${hex}!important;
      --ym-controls-color-primary-default-hovered:color-mix(in srgb,${hex} 88%,${shade})!important;
      --ym-controls-color-primary-default-pressed:color-mix(in srgb,${hex} 78%,${shade})!important;
      --ym-controls-color-primary-on_default-enabled:${ink}!important;
      --ym-controls-color-primary-outline-selected_stroke:${hex}!important;
      --ym-logo-color-primary-variant:${hex}!important;
      --ym-logo-color-primary-player:${hex}!important;
    }
    html .ym-dark-theme,html.ym-dark-theme{
      --ym-background-color-primary-enabled-popover:#191919!important;
      --ym-background-color-primary-enabled-content:${dark?"#0c0c0c":"#181818"}!important;
      --ym-controls-color-primary-outline-enabled:#292929!important;
      --ym-controls-color-primary-outline-hovered:#414141!important;
    }
    [class*="NavbarDesktop_logo"] svg,[class*="Logo_root__"] svg{
      filter:drop-shadow(0 0 1px ${ink})!important;
    }
    [data-test-id="VIBE_ANIMATION"] canvas,[class*="VibeAnimation_root__"] canvas{
      filter:grayscale(1) brightness(${dark?0.62:1.35})!important;
    }
    `;
  }
