              b.jsxs("div",{className:"wave-mod-field",style:{position:"relative"},children:[
                b.jsx("span",{children:"Цвет темы"}),
                b.jsx("span",{style:{marginLeft:"auto",fontVariantNumeric:"tabular-nums"},children:n.toUpperCase()}),
                b.jsx(IslandColor,{"data-wave-field":"themeAccent",value:n,onChange:event=>saveThemeAccent(event.target.value,e,t,o)})
              ]}),
              b.jsxs(Lo, {
                condition: true,
