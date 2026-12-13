const yaSkins=(()=>{
 const key='yamusic.player.art.v1';
 const icon=(body)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+body+'</svg>');
 const built=[
 ['sonic','Соник',icon('<g stroke="#092960" stroke-width="3" stroke-linejoin="round"><path fill="#1167eb" d="M75 26Q55 0 12 13L32 27Q10 30 2 47L26 48Q9 55 6 76L32 67L24 87L53 79Q78 83 88 61L94 18L77 31Z"/><path fill="#217cff" d="M33 37L35 8L57 28M74 32L92 13L89 46"/><path fill="#ffc48b" stroke="none" d="M38 31L39 16L50 28M81 33L89 22L87 39"/><path fill="white" d="M37 61Q33 20 64 44Q82 20 83 60Z"/><path fill="#ffcc96" d="M34 59Q42 51 62 57Q91 47 91 63Q81 85 51 81Q24 77 34 59Z"/></g><path fill="#083f38" d="M54 43q7-4 6 14h-7ZM73 41q7-3 5 14h-6Z"/><ellipse cx="85" cy="56" rx="10" ry="6" fill="#081725"/><path d="M53 67Q59 75 73 66" fill="none" stroke="#43273a" stroke-width="3" stroke-linecap="round"/><path d="M29 86L40 78L68 85L60 94Z" fill="#fff"/>')],
 ['vinyl','Винил',icon('<circle cx="50" cy="50" r="46" fill="#101321" stroke="#c3efff" stroke-width="3"/><g fill="none" stroke="#52617d" stroke-width="2"><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="31"/><circle cx="50" cy="50" r="25"/></g><circle cx="50" cy="50" r="18" fill="#ff6282"/><circle cx="50" cy="50" r="6" fill="#fff"/>')],
 ['orbit','Орбита',icon('<defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#ffe39d"/><stop offset="1" stop-color="#ac4df6"/></linearGradient></defs><circle cx="50" cy="50" r="35" fill="url(#a)"/><path d="M15 50C-25 98 127 23 84 41" fill="none" stroke="#aff9ff" stroke-width="6" stroke-linecap="round"/><circle cx="83" cy="14" r="7" fill="#fff"/>')],
 ['pulse','Пульс',icon('<path d="M9 42V58M29 25V75M50 10V90M71 30V70M91 42V58" stroke="#72ffde" stroke-width="12" stroke-linecap="round"/>')],
 ['star','Звезда',icon('<path d="M50 3Q58 42 95 50Q58 58 50 97Q42 58 5 50Q42 42 50 3" fill="#ffcc41" stroke="#fff4b7" stroke-width="4"/><path d="M50 26L56 46L74 50L55 55L50 74L45 55L26 50L45 45Z" fill="#fff"/>')]
 ].map(([id,name,src])=>({id,name,src}));
 function read(){
  try{const x=JSON.parse(localStorage.getItem(key));if(Array.isArray(x?.items))return {id:x.id,items:x.items.filter(v=>v?.src?.startsWith('data:image/webp;base64,'))}}catch{}
  return {id:'',items:[]}
 }
 function use(){
  const [state,set]=E.useState({id:'',items:[]});
  E.useEffect(()=>{const update=()=>set(read());window.addEventListener(key,update);update();return()=>window.removeEventListener(key,update)},[]);
  return state
 }
 function save(data){
  localStorage.setItem(key,JSON.stringify(data));window.dispatchEvent(new Event(key))
 }
 function marker({fallback}){
  const state=use(),art=[...built,...state.items].find(v=>v.id===state.id);
  return art?c.jsx('img',{className:'yaSeekArt',alt:'',src:art.src,draggable:false}):fallback
 }
 function gallery({settings,user,paywall}){
  const state=use(),[error,msg]=E.useState(''),input=E.useRef(null);
  function select(id,items=state.items){
   if(id&&!user.hasPlus)return paywall.openModal();
   try{if(settings.selectedThumbId!==r.TZj.DEFAULT)settings.setCustomPlayerThumb(r.TZj.DEFAULT);save({id,items});msg('')}catch{msg('Не удалось сохранить. Удалите один из своих значков.')}
  }
  async function upload(e){
   const f=e.target.files[0];e.target.value='';if(!f)return;
   if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>10485760)return msg('Выберите PNG, JPG или WebP до 10 МБ.');
   let img;
   try{
    img=await createImageBitmap(f);
    const canvas=document.createElement('canvas');canvas.width=canvas.height=160;
    const k=160/Math.max(img.width,img.height),w=img.width*k,h=img.height*k;
    canvas.getContext('2d').drawImage(img,(160-w)/2,(160-h)/2,w,h);
    const item={id:crypto.randomUUID(),name:f.name.replace(/\.[^.]+$/,''),src:canvas.toDataURL('image/webp',.94)};
    select(item.id,[...read().items,item]);
   }catch{msg('Не удалось открыть изображение. Попробуйте другой файл.')}finally{img?.close()}
  }
  return c.jsxs(E.Fragment,{children:[
   [{id:'',name:'Стандартный'},...built,...state.items].map(v=>c.jsxs('div',{className:'yaArtCell',children:[
    c.jsxs('button',{type:'button',className:'yaArtChoice','aria-pressed':v.id===state.id,title:v.name,onClick:()=>select(v.id),children:[
     v.src?c.jsx('img',{alt:'',src:v.src}):c.jsx('span',{className:'yaArtDefault'}),
     c.jsx('span',{children:v.name})]}),
    state.items.includes(v)&&c.jsx('button',{type:'button',className:'yaArtRemove','aria-label':'Удалить '+v.name,onClick:()=>select(state.id===v.id?'':state.id,state.items.filter(x=>x!==v)),children:'×'})
   ]},v.id||'default')),
   c.jsxs('button',{type:'button',className:'yaArtChoice',onClick:()=>user.hasPlus?input.current.click():paywall.openModal(),children:[c.jsx('span',{className:'yaArtPlus',children:'＋'}),'Свой значок']}),
   c.jsx('input',{hidden:true,ref:input,type:'file',accept:'image/png,image/jpeg,image/webp',onChange:upload}),
   c.jsx('small',{className:'yaArtHint',role:'status',children:error||'PNG, JPG или WebP до 10 МБ. Свои значки хранятся на этом устройстве.'})
  ]})
 }
 return {gallery,marker,useArt(){const state=use();return [...built,...state.items].find(v=>v.id===state.id)?.src}}
})();
