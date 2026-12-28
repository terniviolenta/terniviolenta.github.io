/* Terni Violenta nel browser: avvia l'emulatore e porta al Commodore 64 tastiera, controller e pulsanti sullo schermo. */
(()=>{'use strict';
const $=s=>document.querySelector(s),box=$('#gioca'),game=$('#game'),attendi=ms=>new Promise(r=>setTimeout(r,ms));
let gm=null,muto=false;
const avviso=(t,ms=3500)=>{const a=$('#avviso');a.textContent=t;a.hidden=false;clearTimeout(avviso.t);avviso.t=setTimeout(()=>a.hidden=true,ms)};

/* --- verso il C64: il joystick in porta 2 e la tastiera --- */
const DIR=[4,5,6,7];                       // su, giu', sinistra, destra; 0 e' il fuoco
const chi=new Map();                       // comando -> da chi e' tenuto premuto
const KC={Enter:13,Space:32,Escape:27,Backspace:8,F1:112,F2:113,F3:114,F4:115,F5:116,F6:117,F7:118,F8:119,Comma:188,Period:190,Minus:189,Slash:191};
for(let i=0;i<26;i++)KC['Key'+String.fromCharCode(65+i)]=65+i;for(let i=0;i<10;i++)KC['Digit'+i]=48+i;
const lettera=c=>c==='Space'?' ':c.startsWith('Key')?c[3].toLowerCase():c.startsWith('Digit')?c[5]:({Comma:',',Period:'.',Minus:'-',Slash:'/'})[c]||c;
function manda(c,giu){
  if(!gm)return;
  if(typeof c==='number'){gm.functions.simulateInput(0,c,giu?1:0);return}
  bersaglio().dispatchEvent(new KeyboardEvent(giu?'keydown':'keyup',{code:c,key:lettera(c),keyCode:KC[c],which:KC[c],bubbles:true,cancelable:true}));
}
const bersaglio=()=>EJS_emulator.elements.parent;
/* Un tocco deve durare qualche quadro del C64, e due tasti non devono cadere nello stesso quadro: se il dispositivo e' lento il gioco
   non li vedrebbe. Percio' si passa da una fila, che va al passo dell'emulatore e non dell'orologio */
const fila=[],dal=new Map();let ultimo=-9,gira=false;
function passa(){
  if(!gm)return;const f=gm.getFrameNum(),visti=new Set;if(f<ultimo){ultimo=-9;dal.clear()}
  for(let i=0;i<fila.length;){const[c,giu]=fila[i];
    if(visti.has(c)||(giu?typeof c!=='number'&&f<ultimo+2:f<(dal.has(c)?dal.get(c):-9)+4)){visti.add(c);i++;continue}
    fila.splice(i,1);visti.add(c);manda(c,giu);if(giu){dal.set(c,f);if(typeof c!=='number')ultimo=f}}
  if(fila.length&&!gira){gira=true;requestAnimationFrame(()=>{gira=false;passa()})}}
function premi(c,da){if(c==='Fuoco')c=0;let s=chi.get(c);if(!s)chi.set(c,s=new Set);if(!s.size){fila.push([c,true]);passa()}s.add(da)}
function lascia(c,da){if(c==='Fuoco')c=0;const s=chi.get(c);if(!s||!s.delete(da)||s.size)return;fila.push([c,false]);passa()}
function tutto(){assi.clear();WASD.clear();fila.length=0;for(const[c,s]of chi){s.clear();manda(c,false)}}

/* --- tastiera --- */
const FRECCE={ArrowUp:4,ArrowDown:5,ArrowLeft:6,ArrowRight:7,ShiftLeft:0,ShiftRight:0,NumpadEnter:'Enter'};
/* La Z spara: e' piu' comoda di Invio. La X fa da RUN/STOP e salta i dialoghi: a schermo intero Esc se lo prende il browser. Restano lettere dove serve: nella schermata della password, mentre si sceglie un tasto nuovo
   nel menu e se nel gioco sono state date a un altro comando */
const speciale=(c,cod,fa)=>{if(base<0)trova();if(base<0)return fa;const H=heap(),scritto=(o,...p)=>p.every((c,i)=>H[base+0xc000+o+i]===c);   // PASSWORD in cima, PREMI TASTO in una riga del menu
  return scritto(96,16,1,19,19,23,15,18,4)||Array.from({length:18},(_,r)=>r*40+265).some(o=>scritto(o,16,18,5,13,9))||H.subarray(base+MEMORIA.kmap,base+MEMORIA.kmap+MEMORIA.n).includes(cod)?c:fa};
const codice=e=>{if(e.code in FRECCE)return FRECCE[e.code];if(/^[a-z]$/i.test(e.key)){const c='Key'+e.key.toUpperCase();return c==='KeyZ'?speciale(c,12,0):c==='KeyX'?speciale(c,23,'Escape'):c}return KC[e.code]?e.code:null};
const giu=new Map();
addEventListener('keydown',e=>{if(e.isTrusted)tasto(e,true)},true);
addEventListener('keyup',e=>{if(e.isTrusted)tasto(e,false)},true);
const tasti4=()=>{let x=0,y=0;for(const c of giu.values())if(c in MF){x+=MF[c][0];y+=MF[c][1]}versi(x,y,.1,'tastiera')};
const molla=k=>{const c=giu.get(k);giu.delete(k);if(c in MW){WASD.delete(c);guida()}else if(c in MF)tasti4();else lascia(c,'tastiera'+k)};
function tasto(e,p){
  if(!gm||e.metaKey||e.ctrlKey||e.altKey){if(!p&&giu.has(e.code))molla(e.code);return}
  if(p&&e.target.closest&&e.target.closest('button,a')&&['Enter','Space'].includes(e.code)&&e.target.matches(':focus-visible')&&!inGioco)return;
  if(p){if(giu.has(e.code)){e.preventDefault();e.stopPropagation();return}const c=codice(e);if(c===null)return;giu.set(e.code,c);if(c in MW){WASD.add(c);guida()}else if(c in MF)tasti4();else premi(c,'tastiera'+e.code)}
  else{if(!giu.has(e.code))return;molla(e.code)}
  e.preventDefault();e.stopPropagation();
}
let inGioco=true;                          // falso mentre si gira tra i pulsanti con Tab
addEventListener('keydown',e=>{if(e.key==='Tab')inGioco=false},true);addEventListener('pointerdown',()=>inGioco=true,true);
const sospendi=()=>{giu.clear();tutto()};addEventListener('blur',sospendi);document.addEventListener('visibilitychange',()=>{if(document.hidden)sospendi()});

/* --- pulsanti sullo schermo --- */
const t=$('#tastiera');for(const c of'1234567890QWERTYUIOPASDFGHJKLZXCVBNM'){const b=document.createElement('button');b.textContent=c;b.dataset.c=(c<'A'?'Digit':'Key')+c;t.append(b)}
for(const[n,c]of[['Cancella','Backspace'],['Spazio','Space'],['Invio','Enter']]){const b=document.createElement('button');b.textContent=n;b.dataset.c=c;b.className='l';t.append(b)}
for(const b of document.querySelectorAll('[data-c]')){const c=b.dataset.c;
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('giu');try{b.setPointerCapture(e.pointerId)}catch(_){}premi(c,'dito'+e.pointerId);if(navigator.vibrate&&e.pointerType==='touch')navigator.vibrate(8)});
  const su=e=>{b.classList.remove('giu');lascia(c,'dito'+e.pointerId)};for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,su);
  b.addEventListener('contextmenu',e=>e.preventDefault());
  b.addEventListener('click',e=>{if(e.detail===0){premi(c,'clic');setTimeout(()=>lascia(c,'clic'),120)}});
}
$('#btast').onclick=()=>{t.hidden=!t.hidden;$('#btast').setAttribute('aria-expanded',String(!t.hidden))};
/* --- direzioni. Leva, controller e tastiera dicono solo dove si vuole andare; qui si decide che cosa premere --- */
const leva=$('#leva'),pomo=$('#pomo'),assi=new Map(),WASD=new Set;let dito=null;
const MW={KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]},MF={4:[0,-1],5:[0,1],6:[-1,0],7:[1,0]};
function versi(x,y,z,da){const d=Math.hypot(x,y);if(d>z)assi.set(da,[x/d,y/d]);else assi.delete(da);guida()}
const ottavi=(x,y)=>{const v=[false,false,false,false];if(x||y){const o=(Math.round(Math.atan2(y,x)/Math.PI*4)+8)%8;v[3]=o===0||o===1||o===7;v[1]=o>=1&&o<=3;v[2]=o>=3&&o<=5;v[0]=o>=5}return v};
/* La guida facile guarda nella memoria del C64 dove punta il muso dell'auto e preme lei acceleratore, freno e volante.
   MEMORIA la scrive tools/pagina.js: due pezzi del motore da riconoscere e l'indirizzo di due variabili */
let base=-1,cercata=0,facile=matchMedia('(pointer:coarse)').matches;try{const f=localStorage.getItem('guida');if(f)facile=f==='facile'}catch(_){}
const heap=()=>(EJS_emulator.Module||gm.Module).HEAPU8,R=a=>heap()[base+a];
function trova(){
  if(!MEMORIA||performance.now()<cercata)return;cercata=performance.now()+1500;
  const H=heap(),U=new Uint32Array(H.buffer,0,H.length>>2),b=s=>s.match(/../g).map(q=>parseInt(q,16)),[a1,f1]=[MEMORIA.a,b(MEMORIA.fa)],[a2,f2]=[MEMORIA.b,b(MEMORIA.fb)],k=(f1[0]|f1[1]<<8|f1[2]<<16|f1[3]<<24)>>>0;
  for(let i=U.indexOf(k);i>=0;i=U.indexOf(k,i+1)){const z=i*4-a1;if(z>=0&&f1.every((v,n)=>H[z+a1+n]===v)&&f2.every((v,n)=>H[z+a2+n]===v)){base=z;return}}}
// si guida davvero? non in pausa, nei dialoghi, sulla mappa, nei menu
const alvolante=()=>{if(!gm||!facile)return false;if(base<0)trova();return base>=0&&R(0x480)===1&&!R(0x45)&&!R(0x95)&&!R(MEMORIA.chiede)&&!R(MEMORIA.inov)};
const auto={sterza:false,retro:0,ferma:0,px:0,py:0};
function autista(x,y){
  const f=gm.getFrameNum(),v=[false,false,false,false];
  if(!x&&!y){auto.sterza=false;auto.retro=0;auto.ferma=f;return v}
  const vel=R(0x4a0)<<24>>24,muso=R(0x490),meta=Math.atan2(x,-y)/Math.PI*32,d=((meta-muso)%64+96)%64-32,ad=Math.abs(d);
  // fermo contro qualcosa: un pezzetto in retromarcia, sterzando dalla parte giusta
  const px=(R(0x400)|R(0x410)<<8)/16,py=(R(0x420)|R(0x430)<<8)/16;
  if(Math.hypot(px-auto.px,py-auto.py)>3||f<auto.ferma){auto.px=px;auto.py=py;auto.ferma=f}
  if(!auto.retro&&f-auto.ferma>32){auto.retro=f+34}
  if(auto.retro&&(f>auto.retro||f<auto.retro-40)){auto.retro=0;auto.ferma=f}
  if(auto.sterza?ad<1.5:ad>=4)auto.sterza=!auto.sterza;
  if(auto.sterza){const destra=(d>0)!==(vel<0);v[destra?3:2]=true}
  if(auto.retro)v[1]=true;
  else if(ad>18){if(vel>36)v[1]=true;else if(vel<24)v[0]=true}      // inversione: piano, che gira stretto
  else if(ad>9){if(vel<66)v[0]=true}
  else v[0]=true;
  return v}
const frecce=[...leva.querySelectorAll('path')];
function guida(){
  let x=0,y=0;for(const v of assi.values()){x+=v[0];y+=v[1]}
  frecce.forEach((p,i)=>p.classList.toggle('si',assi.has('leva')&&ottavi(...assi.get('leva'))[[0,3,1,2][i]]));
  if(!gm)return;const io=alvolante();
  if(io)for(const c of WASD){x+=MW[c][0];y+=MW[c][1]}
  for(const c in MW)WASD.has(c)&&!io?premi(c,'wasd'):lascia(c,'wasd');      // a piedi e nella password sono lettere
  const v=io?autista(x,y):ottavi(x,y);DIR.forEach((c,i)=>v[i]?premi(c,'guida'):lascia(c,'guida'))}
const sempre=()=>{guida();requestAnimationFrame(sempre)};
const segnaguida=()=>{const b=$('#bguida');b.textContent='Guida: '+(facile?'facile':'classica');b.setAttribute('aria-pressed',String(facile))};segnaguida();
$('#bguida').onclick=()=>{facile=!facile;try{localStorage.setItem('guida',facile?'facile':'classica')}catch(_){}segnaguida();avviso(facile?'Guida facile: punta dove vuoi andare':'Guida classica: su accelera, i lati sterzano')};
// lo schermo girato di un quarto gira anche il dito
const muovi=e=>{const r=leva.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;if(box.classList.contains('ruota'))[x,y]=[y,-x];const m=Math.max(1,Math.hypot(x,y)/.6);versi(x,y,.22,'leva');pomo.style.transform=`translate(${x/m*110}%,${y/m*110}%)`};
leva.addEventListener('pointerdown',e=>{e.preventDefault();if(dito!==null)return;dito=e.pointerId;try{leva.setPointerCapture(dito)}catch(_){}muovi(e)});
leva.addEventListener('pointermove',e=>{if(e.pointerId===dito)muovi(e)});
for(const n of['pointerup','pointercancel','lostpointercapture'])leva.addEventListener(n,e=>{if(e.pointerId!==dito)return;dito=null;versi(0,0,1,'leva');pomo.style.transform=''});
leva.addEventListener('contextmenu',e=>e.preventDefault());

/* --- controller --- */
const PULS={0:'Fuoco',1:'Space',2:'KeyQ',3:'KeyH',4:'F1',5:'Escape',6:'F5',7:'F7',8:'KeyM',9:'KeyP'};let prima={},pad=false;
function controller(){
  const g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(g=>g&&g.connected&&g.buttons.length>8);
  if(g){if(!pad){pad=true;avviso('Controller collegato: A è fuoco, B sale e scende')}
    for(const n in PULS){const p=g.buttons[n]&&g.buttons[n].pressed;if(p&&!prima[n])premi(PULS[n],'pad'+n);if(!p&&prima[n])lascia(PULS[n],'pad'+n);prima[n]=p}
    const b=n=>g.buttons[n]&&g.buttons[n].pressed?1:0,x=b(15)-b(14),y=b(13)-b(12);if(x||y)versi(x,y,.5,'pad');else versi(g.axes[0]||0,g.axes[1]||0,.45,'pad');
  }else if(pad){pad=false;for(const n in prima)if(prima[n])lascia(PULS[n],'pad'+n);prima={};versi(0,0,1,'pad')}
  requestAnimationFrame(controller)}

/* --- salvataggio in questo browser --- */
const db=()=>new Promise((s,n)=>{const r=indexedDB.open('terniviolenta',1);r.onupgradeneeded=()=>r.result.createObjectStore('partite');r.onsuccess=()=>s(r.result);r.onerror=()=>n(r.error)});
const op=async(m,f)=>{const d=await db();return new Promise((s,n)=>{const r=f(d.transaction('partite',m).objectStore('partite'));r.onsuccess=()=>{s(r.result);d.close()};r.onerror=()=>n(r.error)})};
$('#bsalva').onclick=async()=>{if(!gm)return;try{sospendi();const s=gm.getState();await op('readwrite',o=>o.put({v:VERSIONE,s:new Uint8Array(s)},'rapida'));$('#bcarica').disabled=false;avviso('Partita salvata in questo browser')}catch(e){console.error(e);avviso('Non riesco a salvare: usa la password del gioco')}};
/* Una partita salvata col suono leggero non entra in un emulatore col suono pieno: si carica a meta', la mappa diventa lettere e il gioco si ferma.
   Il motore del suono si riconosce dal salvataggio stesso (il pezzo SIDEXTENDED e' piu' lungo), cosi' valgono anche le partite gia' salvate */
const doveSta=(s,t,da=0)=>{const b=[...t].map(c=>c.charCodeAt(0));for(let i=s.indexOf(b[0],da);i>=0;i=s.indexOf(b[0],i+1))if(b.every((c,k)=>s[i+k]===c))return i;return -1};
const leggero=s=>{const a=doveSta(s,'SIDEXTENDED');return a>=0&&doveSta(s,'DRIVE8',a)-a>300};
const alleggerisci=()=>{gm.setVariable('vice_sid_engine','FastSID');gm.setVariable('vice_resid_sampling','fast');window.LEGGERO=true};
$('#bcarica').onclick=async()=>{if(!gm)return;try{const p=await op('readonly',o=>o.get('rapida'));if(!p)return avviso('Non c\'è ancora nessuna partita salvata');if(p.v!==VERSIONE)return avviso('Il gioco è stato aggiornato: riparti con la password');sospendi();if(leggero(p.s)&&!window.LEGGERO){alleggerisci();const f=gm.getFrameNum();for(let i=0;i<60&&gm.getFrameNum()<f+10;i++)await attendi(50)}gm.loadState(p.s);avviso('Si riparte da dove avevi salvato')}catch(e){console.error(e);avviso('Non riesco a riprendere la partita')}};
$('#briavvia').onclick=()=>{if(gm&&confirm('Ricominciare dall\'inizio? Quello che non hai salvato va perso.')){sospendi();gm.restart()}};
$('#baudio').onclick=()=>{muto=!muto;if(gm)EJS_emulator.setVolume(muto?0:.8);$('#baudio').textContent=muto?'Audio: no':'Audio: sì'};
/* --- schermo intero: quello vero dove il browser lo concede, altrimenti la pagina ingrandita (iPhone) --- */
const tocco=matchMedia('(pointer:coarse)'),vero=()=>document.fullscreenElement||document.webkitFullscreenElement;
function misura(){
  const p=box.classList.contains('pieno');box.classList.toggle('ruota',p&&tocco.matches&&innerHeight>innerWidth);
  $('#bpieno').textContent=p?'Esci':'Schermo intero';if(!p){box.classList.remove('altro');$('#baltro').setAttribute('aria-expanded','false')}
  // girata, la tela darebbe all'emulatore altezza al posto di larghezza
  const c=game.querySelector('canvas');if(c&&!c.dritta){c.dritta=true;c.getBoundingClientRect=()=>{const r=Element.prototype.getBoundingClientRect.call(c);return box.classList.contains('ruota')?new DOMRect(r.x,r.y,r.height,r.width):r}}}
const grande=si=>{if(box.classList.contains('pieno')===si)return;box.classList.toggle('pieno',si);sospendi();misura();dispatchEvent(new Event('resize'))};
const esci=()=>{if(vero())(document.exitFullscreen||document.webkitExitFullscreen).call(document);grande(false)};
$('#besci').onclick=esci;
$('#bpieno').onclick=()=>{if(box.classList.contains('pieno'))return esci();grande(true);const f=box.requestFullscreen||box.webkitRequestFullscreen;
  if(f)Promise.resolve(f.call(box,{navigationUI:'hide'})).then(()=>tocco.matches&&screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{});
  if(!tocco.matches)avviso('X salta i dialoghi, Esc esce da schermo intero',5000);else if(innerHeight>innerWidth)avviso('Gira il telefono in orizzontale')};
$('#baltro').onclick=()=>$('#baltro').setAttribute('aria-expanded',String(box.classList.toggle('altro')));
addEventListener('keydown',e=>{if(e.isTrusted&&e.code==='Escape'&&!vero())grande(false)},true);
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>grande(!!vero()));
let girando=false;for(const n of['resize','orientationchange'])addEventListener(n,()=>{if(girando)return;girando=true;misura();setTimeout(()=>{girando=false;misura()},200)});

/* --- avvio --- */
const spento=v=>{for(const i of['#bsalva','#bcarica','#briavvia'])$(i).disabled=v};spento(true);
$('#via').onclick=()=>{
  $('#via').disabled=true;if(matchMedia('(pointer:coarse) and (orientation:landscape)').matches)box.scrollIntoView();$('#stato').textContent='Preparo il Commodore 64...';
  Object.assign(window,{EJS_player:'#game',EJS_core:'vice_x64sc',EJS_gameUrl:'scarica/Terni-Violenta.crt?v='+VERSIONE,EJS_gameName:'Terni Violenta',EJS_pathtodata:'emulatore/',EJS_language:'it-IT',EJS_startOnLoaded:true,EJS_threads:false,EJS_disableDatabases:false,EJS_disableLocalStorage:true,EJS_noAutoFocus:true,EJS_volume:.8,EJS_color:'#c8202f',EJS_backgroundColor:'#000',
    EJS_VirtualGamepadSettings:[],EJS_defaultControls:{0:{},1:{},2:{},3:{}},
    EJS_defaultOptions:{vice_c64_model:'C64 PAL',vice_sid_model:'6581',vice_drive_true_emulation:'disabled',vice_drive_sound_emulation:'disabled',vice_mapper_x:'---',vice_mapper_select:'---',vice_mapper_l2:'---',vice_mapper_r2:'---',vice_mapper_statusbar:'---',vice_mapper_joyport_switch:'---',vice_mapper_reset:'---',vice_analogmouse:'disabled'},
    EJS_onGameStart:partito});
  const s=document.createElement('script');s.src='emulatore/loader.js';s.onerror=()=>errore();document.body.append(s);
  const vedi=setInterval(()=>{const e=window.EJS_emulator;if(gm)return clearInterval(vedi);if(!e)return;if(e.failedToStart){clearInterval(vedi);return errore()}if(e.textElem&&e.textElem.innerText)$('#stato').textContent=e.textElem.innerText},150);
};
const errore=()=>{$('#stato').textContent='Qui l\'emulatore non parte. Aggiorna il browser oppure scarica il gioco dalla presentazione.'};
async function partito(){
  gm=EJS_emulator.gameManager;EJS_emulator.changeSettingOption('keyboardInput','enabled');gm.setKeyboardEnabled(true);
  $('#avvio').hidden=true;spento(false);if(muto)EJS_emulator.setVolume(0);controller();sempre();misura();
  // se il dispositivo non regge i 50 quadri al secondo, si alleggerisce il suono
  await attendi(4000);let lente=0;
  while(!window.LEGGERO){if(!document.hidden){const a=gm.getFrameNum(),t0=performance.now();await attendi(3000);const q=(gm.getFrameNum()-a)/(performance.now()-t0)*1000;window.QUADRI=q;
      if(!document.hidden&&q<46&&++lente===2){alleggerisci();return}if(q>=46)lente=0}else await attendi(1000)}
}
})();
