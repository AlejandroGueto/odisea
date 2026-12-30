/* La Odisea | Aplicación sin dependencias externas. */
(() => {
'use strict'
const $=(s,d=document)=>d.querySelector(s), $$=(s,d=document)=>Array.from(d.querySelectorAll(s))
const main=$('main'), dialog=$('#dialog'), levels=window.ETAPAS, locks=window.CERROJOS, guide=window.GUIA
const film="https://www.youtube.com/watch?v=zzhNDKJjElw", storeKey='odisea:itaca:2', n=levels.length
const esc=a=>String(a??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const norm=s=>String(s).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/ς/g,'σ').replace(/[^a-z0-9α-ω]/g,'')
const icon=(name,size=19)=>'<svg width="'+size+'" height="'+size+'" class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(ICONOS[name]||'')+'</svg>'
const btn=(a,t,ic='',cl='btn',attr='')=>'<button type="button" class="'+cl+'" data-a="'+a+'" '+attr+'>'+(ic?icon(ic):'')+t+'</button>'
const ib=(a,t,ic,cl='ib')=>btn(a,'',ic,cl,'title="'+esc(t)+'" aria-label="'+esc(t)+'"')
const link=(url,t,cl='inlink')=>'<a class="'+cl+'" href="'+url+'" target="_blank" rel="noopener noreferrer">'+t+' '+icon('ArrowUpRight',16)+'</a>'
const num=i=>String(i+1).padStart(2,'0'), pad=v=>String(v).padStart(2,'0')
const head=(k,h,p='')=>'<div class="pageTitle"><span class="over">'+k+'</span><h1>'+h+'</h1>'+(p?'<p>'+p+'</p>':'')+'</div>'
const titleBar=(l,r)=>'<div class="flex between">'+l+r+'</div>'
const keyOf=(i,j,k)=>[i,j,k].join('-')
let toastTime,arenaExit=null,cacheOK=true,foldTitle='',modalAfter=null
function notify(t){const e=$('#toast');clearTimeout(toastTime);e.textContent=t;e.classList.add('visible');toastTime=setTimeout(()=>e.classList.remove('visible'),3800)}
const say=t=>{$('#announce').textContent=t}
const blank=()=>({version:2,idx:0,started:false,answers:levels.map(()=>0),done:levels.map(()=>false),hints:levels.map(()=>0),errors:levels.map(()=>0),notes:levels.map(()=>''),saved:[],large:false,speed:1,lang:'grc',final:false,startedAt:null})
const corpus=levels.flatMap((l,i)=>l.parts.flatMap((p,j)=>p.words.map((w,k)=>({w,i,j,k,key:keyOf(i,j,k),search:norm(w.join(' '))}))))
const byKey=new Map(corpus.map(v=>[v.key,v]))
function restore(obj) {
 if(obj?.version!==2||!levels[obj.idx]||!Number.isInteger(obj.idx)||!['answers','done','hints','errors','notes'].every(k=>Array.isArray(obj[k])&&obj[k].length===n))throw Error()
 const a=blank()
 for(let i=0;i<n;i++){
   for(const k of ['answers','hints','errors']){if(!Number.isSafeInteger(obj[k][i])||obj[k][i]<0||obj[k][i]>(k==='answers'?3:1e6))throw Error();a[k][i]=obj[k][i]}
   a.done[i]=obj.done[i]===true&&a.answers[i]===3
   a.notes[i]=String(obj.notes[i]||'').slice(0,8000)
 }
 a.saved=Array.isArray(obj.saved)?[...new Set(obj.saved.filter(t=>byKey.has(t)))]:[]
 a.final=a.done.every(Boolean)&&obj.final===true
 a.idx=obj.idx;a.started=!!obj.started;a.large=!!obj.large;a.speed=[.65,.8,1,1.15].includes(obj.speed)?obj.speed:1
 a.lang=obj.lang==='es'?'es':'grc';a.startedAt=Number(obj.startedAt)||null;return a
}
let st=blank()
try{const raw=localStorage.getItem(storeKey);if(raw)st=restore(JSON.parse(raw))}catch{cacheOK=false}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(st));cacheOK=true}catch{if(cacheOK)notify('Guarda una copia en Cuaderno antes de salir. El navegador no conserva los cambios.');cacheOK=false}}
const count=()=>st.done.filter(Boolean).length, total=a=>a.reduce((u,v)=>u+v,0)
const next=()=>{const i=st.done.indexOf(false);return i===-1?st.idx:i}
const current=()=>levels[st.idx], completed=i=>st.done[i]
const playlist=i=>'https://titus.uni-frankfurt.de/texte/etcs/grie/homer/odyssee/odyss'+String(levels[i].book).padStart(3,'0')+'.htm'
let page='inicio',tab='leer',sentence=0,allText=false,translations=false,analysisMode=false,quizInfo=null,hint=false,mark=null,searchTerm='',onlySaved=false,filterIndex=-1,filterType='',bookIndex=0,bookSearch='',tool='voces',activeWord=null
function showModal(title,content,cls='',after=null){
 if(dialog.open)closeModal()
 dialog.className=cls;dialog.innerHTML='<div class="dialogBar flex between"><h2 id="modalName">'+title+'</h2>'+ib('close','Cerrar','X')+'</div><div class="modalBody">'+content+'</div>'
 modalAfter=after;dialog.showModal();document.body.classList.add('modalOpen')
}
function closeModal(){if(!dialog.open)return;dialog.close();document.body.classList.remove('modalOpen');dialog.innerHTML='';const action=modalAfter;modalAfter=null;if(action)action()}
dialog.addEventListener('cancel',e=>{e.preventDefault();closeModal()})
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX>=0){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}})
function showFilm(){stopVoice();showModal('El regreso a Ítaca','<div class="film"><iframe width="960" height="540" title="La Odisea de Homero · El regreso a Ítaca, de Alejandro Güeto" src="https://www.youtube.com/embed/zzhNDKJjElw?rel=0&amp;hl=es&amp;playsinline=1" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>'+titleBar('<p>Cortometraje de Alejandro Güeto · 21 min</p>',link(film,'Ver en YouTube','btn quiet')),'cinema')}
function settings(){showModal('Cómo jugar','<ol class="steps"><li><b>Lee y escucha.</b> Abre cualquier etapa del mapa. Pulsa una palabra griega para consultar su análisis y guardarla.</li><li><b>Investiga.</b> Compara tu versión con la traducción, abre el comentario y consulta la biblioteca.</li><li><b>Resuelve.</b> Supera tres pruebas y abre el cerrojo. Atenea ofrece pistas y puedes volver al texto sin perder aciertos.</li><li><b>Regresa a Ítaca.</b> Las quince letras forman la última clave. Puedes practicar aparte en Juegos.</li></ol><p>'+ (cacheOK?'Tu avance se guarda en este navegador. En Cuaderno puedes descargar una copia y llevarla a otro equipo.':'El guardado local está bloqueado. Descarga una copia en Cuaderno antes de salir.')+'</p>'+btn('size',st.large?'Texto normal':'Ampliar texto','Type','btn quiet')+' '+btn('go:cuaderno','Mi cuaderno','NotebookPen'))}
const about=()=>showModal('Fuentes y créditos','<p><b>La Odisea · El regreso a Ítaca</b><br>Un escape room de Alejandro Güeto para Griego de Bachillerato.</p><p>Los textos son adaptaciones escolares en prosa con formas épicas y áticas. Las quince etapas siguen el viaje en orden cronológico. El poema tiene veinticuatro cantos y comienza cuando el viaje ya está avanzado.</p><h3>Para leer a Homero</h3><ul><li>'+link('https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0012.tlg002.perseus-grc2/','Odisea en griego · Perseus')+'</li><li>'+link(playlist(0),'Texto griego · TITUS, Universidad de Fráncfort')+'</li><li>'+link('https://dcc.dickinson.edu/homer-odyssey/xix-361%E2%80%93404','Euriclea y la cicatriz · Dickinson College Commentaries')+'</li></ul><h3>Lecturas y recursos</h3><p>Las lecturas son síntesis de voz de <a href="https://github.com/espeak-ng/espeak-ng" target="_blank" rel="noopener">eSpeak NG</a> en griego antiguo y español de España. Se han adaptado los sonidos al uso escolar erasmiano. La lectura griega es aproximada y puede diferir de la pronunciación de clase. Consulta la guía de sonidos en Biblioteca.</p><p>Portada creada con ChatGPT. Iconos de Lucide y tipos Noto. <a href="licencias.txt" target="_blank" rel="noopener">Licencias</a>.</p><p>Los datos del cuaderno se guardan en este dispositivo. El reproductor de YouTube solo se carga si abres la película.</p>')
let nativeVoice='',utter=null
const spanishVoices=()=>window.speechSynthesis?.getVoices?.().filter(v=>v.localService&&/^es[-_]/i.test(v.lang)).sort((a,b)=>Number(b.lang==='es-ES')-Number(a.lang==='es-ES'))||[]
function fillVoices(){
 const selector=$('#native')
 if(!selector)return
 const vs=spanishVoices()
 if(!vs.some(v=>v.voiceURI===nativeVoice))nativeVoice=''
 selector.innerHTML='<option value="">Incluida · con sincronización</option>'+vs.map(v=>'<option value="'+esc(v.voiceURI)+'" '+(v.voiceURI===nativeVoice?'selected':'')+'>'+esc(v.name)+' · '+esc(v.lang)+'</option>').join('')
 const wrapper=$('#voiceSelector')
 if(wrapper)wrapper.hidden=!vs.length
}
window.speechSynthesis?.addEventListener?.('voiceschanged',fillVoices)
function localRead(i,j,full,start=j){
 const voice=spanishVoices().find(v=>v.voiceURI===nativeVoice)
 if(!voice||!window.SpeechSynthesisUtterance)return hear(i,j,'es',full)
 stopVoice()
 const msg=new SpeechSynthesisUtterance(levels[i].parts[j].es)
 utter=msg;msg.voice=voice;msg.lang=voice.lang;msg.rate=st.speed
 const words=$$('[data-sound^="es-'+j+'-"]')
 words.forEach(t=>t.classList.add('sounding'))
 msg.onend=()=>{if(msg!==utter)return;words.forEach(t=>t.classList.remove('sounding'));utter=null
  if(full&&j+1<levels[i].parts.length)localRead(i,j+1,true,start)
  else if($('#loop')?.checked)localRead(i,start,full)
  else updateMedia()
 }
 msg.onerror=()=>{if(msg!==utter)return;stopVoice();nativeVoice='';fillVoices();notify('Se usará la lectura incluida.');hear(i,j,'es',full)}
 window.speechSynthesis.speak(msg);updateMedia()
}
let audio=null,playing=null,audioFrame=0,isolated=null,playToken=0
const buffers=new Map()
async function individual(key){
 stopVoice()
 const {i,j,k}=byKey.get(key), list=TIEMPOS['grc'+(i+1)], timings=list[j].words
 const src='audio/grc'+(i+1)+'.mp3',token=playToken,from=timings[k]/1000,end=(timings[k+1]??list[j+1]?.start??Infinity)/1000
 try{
  synth ||= new (window.AudioContext||window.webkitAudioContext)()
  await synth.resume()
  if(!buffers.has(i)){
    const r=await fetch(src);if(!r.ok)throw Error()
    buffers.set(i,await synth.decodeAudioData(await r.arrayBuffer()))
  }
  if(playToken!==token)return
  const buffer=buffers.get(i),start=Math.max(0,from-.004),duration=Math.min(buffer.duration,end)-start
  const source=synth.createBufferSource(), gain=synth.createGain()
  source.buffer=buffer;source.playbackRate.value=st.speed;source.connect(gain);gain.connect(synth.destination)
  const t=synth.currentTime
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(1,t+.004)
  gain.gain.setValueAtTime(1,t+duration/st.speed-.008);gain.gain.linearRampToValueAtTime(0,t+duration/st.speed)
  isolated=source;source.onended=()=>{if(isolated===source)isolated=null}
  source.start(t,start,duration)
 }catch{if(playToken===token)hear(i,j,'grc',false,from*1000,end*1000)}
}
const time=s=>Math.floor(s/60)+':'+pad(Math.floor(s%60))
function paintAudio(){
 if(!playing||!audio)return
 const {i,lang,from,to}=playing,ms=audio.currentTime*1000
 if(ms>=to){playing.end();return}
 const sync=TIEMPOS[lang+(i+1)],j=Math.max(0,sync.findLastIndex(t=>t.start<=ms)),k=sync[j].words.findLastIndex(w=>w<=ms)
 const found=$('[data-sound="'+lang+'-'+j+'-'+k+'"]',main)
 if(found!==mark){if(mark)mark.classList.remove('sounding');mark=found;if(mark)mark.classList.add('sounding')}
 const range=$('#scrub');if(range&&Number.isFinite(audio.duration)){range.value=String(1000*audio.currentTime/audio.duration);$('#elapsed').textContent=time(audio.currentTime)+' / '+time(audio.duration)}
 audioFrame=requestAnimationFrame(paintAudio)
}
function updateMedia(){
 const play=$('#play');if(play&&utter){play.innerHTML=icon('Square')+'Detener';return}if(play){play.innerHTML=(playing&&!audio.paused?icon('Pause')+'Pausa':icon('Play')+(playing?'Seguir':allText?'Escuchar todo':'Escuchar frase'))}
}
function stopVoice(){playToken++;if(isolated){isolated.stop();isolated=null}if(utter){utter=null;window.speechSynthesis.cancel();$$(".sounding").forEach(e=>e.classList.remove("sounding"))}cancelAnimationFrame(audioFrame);if(audio){audio.onended=audio.ontimeupdate=audio.onerror=audio.onloadedmetadata=null;audio.pause();audio.removeAttribute('src');audio.load()}playing=null;audio=null;if(mark)mark.classList.remove('sounding');mark=null;updateMedia();if($('#scrub')){$('#scrub').value=0;$('#elapsed').textContent='0:00'}}
async function hear(i,j,lang,full=false,start=null,stopAt=null){
 stopVoice()
 const key=lang+(i+1),sync=TIEMPOS[key],from=start??sync[j].start,to=stopAt??(full?Infinity:(sync[j+1]?.start??Infinity))
 const a=new Audio('audio/'+key+'.mp3');audio=a;playing={i,j,lang,from,to,full}
 a.playbackRate=st.speed;a.defaultPlaybackRate=st.speed;a.preservesPitch=true
 const fail=()=>{if(audio===a){stopVoice();notify('No se pudo iniciar el audio. Comprueba la conexión o abre el MP3.')}return false}
 a.onerror=fail
 playing.end=a.onended=()=>{if(a===audio){const again=$('#loop')?.checked;stopVoice();if(again&&!dialog.open)hear(i,j,lang,full)}}
 if(!full&&Number.isFinite(to))a.ontimeupdate=()=>{if(audio===a&&a.currentTime*1000>=to)playing.end()}
 try{a.currentTime=from/1000;await a.play();if(audio!==a)return false;updateMedia();paintAudio();return true}catch{return fail()}
}
function header(){
 const nav=[['inicio','Inicio','House'],['ruta','Travesía','Compass'],['juegos','Juegos','Gamepad2'],['biblioteca','Biblioteca','BookOpen'],['cuaderno','Cuaderno','NotebookPen']]
 const active=page==='etapa'||page==='final'?'ruta':['lexico','taller'].includes(page)?'biblioteca':page
 $('#head').innerHTML='<div class="top frame"><button class="brand" data-a="go:inicio"><img alt="" src="lechuza.svg" width="38" height="38"> La Odisea</button><nav aria-label="Principal">'+nav.map(([a,b,c])=>btn('go:'+a,b,c,'navbtn',a===active?'aria-current="page"':'')).join('')+'</nav><div class="barTools">'+ib('size',st.large?'Texto normal':'Ampliar texto','Type')+ib('help','Cómo jugar','CircleHelp')+'</div></div>'
 document.documentElement.classList.toggle('large',st.large)
}
function go(name,keep=false){
 closeModal();stopVoice();if(arenaExit){arenaExit();arenaExit=null}
 page=name;header()
 if(!keep&&location.hash!=='#'+name){try{history.pushState(null,'','#'+name)}catch{ /* modo local */ }}
 const render={inicio:home,ruta:route,etapa:stage,juegos:arena,biblioteca:library,cuaderno:notes,lexico:lex,taller:lab,final:finish}
 if(!Object.hasOwn(render,page))page='inicio'
 main.innerHTML=render[page]()
 if(page==='juegos')arenaExit=window.abrirJuegos($('#arena'),levels,st.idx,notify,hear,stopVoice)
 if(page==='lexico')lexRows()
 if(page==='biblioteca')bookRows()
 if(page==='taller')labUpdate()
 if(page==='etapa')wireReading()
 document.title=page==='inicio'?'La Odisea · El regreso a Ítaca · Alejandro Güeto':($('h1',main)?.textContent||'La Odisea')+' · La Odisea de Alejandro Güeto'
 window.scrollTo(0,0);main.focus({preventScroll:true})
}
function progress(){return '<span class="progress"><span style="width:'+100*count()/n+'%"></span></span>'}
function home(){
 const i=st.started&&!completed(st.idx)?st.idx:next(),fin=count()===n
 return '<section class="hero"><div class="frame"><div class="intro"><span class="over"><i></i> Escape room · Griego antiguo</span><h1>La Odisea</h1><p class="subtitle">El regreso a Ítaca</p><p class="lead">El mar te separa de casa. Descifra los mensajes de los dioses y consigue las quince letras que abren las puertas de Ítaca.</p><div class="flex">'+btn(fin?'go:final':'stage:'+i,(fin?'Volver a Ítaca':st.started?'Continuar el viaje':'Comenzar el viaje')+icon('ArrowRight'),'', 'btn gold')+btn('film','Ver película','CirclePlay','btn glass')+'</div><p class="signature">Una aventura de Alejandro Güeto</p></div></div></section>'+
 '<div class="frame homeBody"><div class="flex between"><div><div class="over">De Troya a Ítaca</div><h2>Tu travesía</h2></div>'+btn('go:ruta','Ver las 15 etapas '+icon('ArrowRight'),'','subtle')+'</div>'+
 '<div class="shipLog">'+icon('Ship',36)+'<div>'+titleBar('<b>'+ (fin?'Las quince letras reunidas':(st.started?'Siguiente escala':'Punto de partida')+' · '+levels[i].place)+'</b>','<span>'+count()+' de 15</span>')+progress()+'</div></div>'+
 '<div class="homegrid">'+[['juegos','Gamepad2','Juegos','Entrena con seis juegos de lengua y memoria.'],['biblioteca','BookOpen','Biblioteca','Consulta los cuadros, la obra y sus personajes.'],['lexico','Languages','Analizador','Busca cualquier forma de los quince pasajes.'],['cuaderno','NotebookPen','Cuaderno','Reúne tus palabras, notas y reliquias.']].map(([a,b,c,d])=>'<button class="tile" data-a="go:'+a+'">'+icon(b,26)+'<span><b>'+c+'</b><small>'+d+'</small></span>'+icon('ChevronRight')+'</button>').join('')+'</div></div>'
}
function compass(){
 let path='',dots=''
 levels.forEach((g,i)=>{
  const row=Math.floor(i/5),col=i%5,x=92+(row%2?4-col:col)*193,y=68+row*130+(i%2?18:-3)
  path+=(i?' L':'M')+x+' '+y
  const cls=st.done[i]?'cleared':st.idx===i?'now':''
  dots+='<g class="'+cls+'" role="button" tabindex="0" data-a="stage:'+i+'" aria-label="Etapa '+(i+1)+' · '+g.place+'"><circle cx="'+x+'" cy="'+y+'" r="25"/><text x="'+x+'" y="'+(y+6)+'">'+(completed(i)?'✓':num(i))+'</text><text x="'+x+'" y="'+(y+50)+'" class="location">'+g.place+'</text></g>'
 })
 return '<svg class="map" viewBox="0 0 956 407" aria-label="Mapa narrativo de las quince etapas"><defs><pattern id="waves" width="38" height="22" patternUnits="userSpaceOnUse"><path d="M1 11q9-8 18 0t18 0" fill="none" stroke="#92c8bd" opacity=".14"/></pattern></defs><rect width="100%" height="100%" fill="url(#waves)"/><path d="'+path+'" stroke="#e8bd71" stroke-width="2" fill="none" stroke-dasharray="4 7" />'+dots+'</svg>'
}
function route(){
 return '<section class="frame inner">'+head('El mapa del viaje','De Troya a Ítaca','Elige la etapa que quieras. En cada puerto conseguirás una reliquia y una letra de la clave final.')+
 titleBar('<div class="count">'+icon('KeyRound')+count()+' de 15 cerrojos abiertos</div>',btn(count()===n?'go:final':'stage:'+next(),count()===n?'Abrir la puerta':'Siguiente etapa '+icon('ArrowRight'),'','btn'))+
 compass()+'<div class="routeList">'+levels.map((g,i)=>'<button data-a="stage:'+i+'" class="tile '+(st.done[i]?'complete':'')+'">'+icon(g.icon,26)+'<span><small>'+num(i)+' · '+g.place+'</small><b>'+g.title+'</b><small>'+(completed(i)?'Completada · Letra '+locks[i].sign:g.topic)+'</small></span>'+icon(completed(i)?'CircleCheck':'ChevronRight')+'</button>').join('')+'</div></section>'
}
function openStage(i){
 if(!levels[i])return
 st.idx=i;st.started=true;st.startedAt ||= Date.now();save()
 tab='leer';sentence=0;allText=false;translations=false;analysisMode=false;quizInfo=null;hint=false;go('etapa')
}
const tableFor=(p,i,j,print=false)=>'<div class="scroll"><table class="wordTable"><thead><tr><th>Forma</th><th>Lema</th><th>Morfología</th><th>Función sintáctica</th><th>Glosa</th></tr></thead><tbody>'+p.words.map(([w,l,m,s,t],k)=>'<tr><th scope="row" lang="grc">'+(print?w:btn('word:'+keyOf(i,j,k),w,'','bare greek'))+'</th><td lang="grc" class="greek">'+l+'</td><td>'+m+'</td><td>'+s+'</td><td>'+t+'</td></tr>').join('')+'</tbody></table></div>'
function word(key){
 stopVoice();const {w,i,j,k}=byKey.get(key);activeWord=key
 const saved=st.saved.includes(key)
 const group=levels[i].parts[j]
 showModal(w[0],'<div class="over">'+levels[i].place+' · Frase '+(j+1)+'</div><p class="greek context" lang="grc">'+group.words.map((v,id)=>id===k?'<mark>'+v[0]+'</mark>':v[0]).join(' ')+'.</p><dl>'+['Lema','Morfología','Sintaxis','En contexto'].map((l,id)=>'<dt>'+l+'</dt><dd '+(id===0?'class="greek" lang="grc"':'')+'>'+w[id+1]+'</dd>').join('')+'</dl><div class="flex">'+btn('bookmark:'+key,saved?'Quitar del cuaderno':'Guardar palabra','Bookmark')+btn('isolate:'+key,'Oír palabra','Ear','btn quiet')+btn('listenword:'+key,'Oír en contexto','Volume2','btn quiet')+'</div><p>'+group.note+'</p>'+titleBar(btn('word:'+keyOf(i,j,(k+group.words.length-1)%group.words.length),'Anterior','ChevronLeft','subtle'),btn('word:'+keyOf(i,j,(k+1)%group.words.length),'Siguiente '+icon('ChevronRight'),'','subtle')),'wordModal',stopVoice)
}
function reading(){
 const g=current(),i=st.idx,es=st.lang==='es',clip=st.lang+(i+1),len=g.parts.length
 return '<div class="panel reader">'+
 titleBar('<h2>'+icon('BookOpenText',23)+' El pasaje</h2>','<div class="seg">'+['grc','es'].map((lang,idx)=>btn('lang:'+lang,idx?'Español':'Griego antiguo','','','aria-pressed="'+(st.lang===lang)+'"')).join('')+'</div>')+
 '<div class="audiobox"><div class="flex">'+btn('play',allText?'Escuchar todo':'Escuchar frase','Play','btn','id="play"')+ib('stop','Detener','Square')+'<label class="inline"><input id="loop" type="checkbox"> Repetir</label><select aria-label="Velocidad de lectura" id="speed">'+[.65,.8,1,1.15].map(t=>'<option value="'+t+'" '+(st.speed===t?'selected':'')+'>'+String(t).replace('.',',')+'×</option>').join('')+'</select><a class="ib" href="audio/'+clip+'.mp3" title="Descargar lectura completa en MP3" aria-label="Descargar lectura completa en MP3" download>'+icon('Download')+'</a></div>'+
 (es?'<label id="voiceSelector" hidden>Voz española <select id="native"></select><small>Las voces locales resaltan frases. La barra y la descarga corresponden al audio incluido.</small></label>':'')+'<div class="track"><input id="scrub" aria-label="Posición en el pasaje completo" type="range" min="0" max="1000" value="0"><span id="elapsed">0:00</span></div><small>Lectura sintética · '+(es?'Español de España':'Griego antiguo · '+btn('book:0','Guía de pronunciación','','bare'))+'</small></div>'+
 '<div class="flex phraseNav">'+btn('alltext','Todo el texto','','chip','aria-pressed="'+allText+'"')+g.parts.map((_,j)=>btn('part:'+j,'Frase '+(j+1),'','chip','aria-pressed="'+(!allText&&sentence===j)+'"')).join('')+'</div>'+
 '<p class="tip">'+(es?'Escucha la traducción. Vuelve a «Griego antiguo» para analizar cada forma.':'Pulsa cualquier palabra para ver su lema, morfología, función y traducción.')+'</p>'+
 g.parts.map((p,j)=>{
   if(!allText&&sentence!==j)return ''
   const gr='<p class="greek passage" lang="grc">'+p.words.map((w,k)=>btn('word:'+keyOf(i,j,k),w[0],'','token','data-sound="grc-'+j+'-'+k+'"')).join(' ')+'.</p>'
   const tr='<p class="spanish">'+p.es.split(/\s+/).map((w,k)=>'<span data-sound="es-'+j+'-'+k+'">'+w+'</span>').join(' ')+'</p>'
   return '<section class="fragment">'+(allText?titleBar('<span class="over">Frase '+(j+1)+'</span>',ib('single:'+j,'Escuchar la frase '+(j+1),'Volume2')):'')+(es?tr:gr)+(translations?(es?gr:tr):'')+
     (analysisMode?'<div class="syntax"><b>Cómo se construye</b><p>'+p.note+'</p></div>'+tableFor(p,i,j):'')+'</section>'
 }).join('')+
 '<div class="flex">'+btn('translation',translations?'Ocultar versión paralela':'Ver las dos lenguas','Languages','btn quiet','aria-pressed="'+translations+'"')+btn('analysis',analysisMode?'Ocultar análisis':'Análisis completo','ScanText','btn quiet','aria-pressed="'+analysisMode+'"')+'</div>'+
 '<div class="rowFoot">'+(sentence>0&&!allText?btn('part:'+(sentence-1),'Anterior','ArrowLeft','subtle'):'<span></span>')+(!allText&&sentence<len-1?btn('part:'+(sentence+1),'Siguiente frase '+icon('ArrowRight')):btn('tab:reto',completed(i)?'Ver solución y reliquia':'Ir a las pruebas '+icon('ArrowRight'),'','btn gold'))+'</div></div>'
}
function wireReading(){
 fillVoices();const scrub=$('#scrub');if(!scrub)return
 scrub.onchange=()=>{
   const fraction=Number(scrub.value)/1000,key=st.lang+(st.idx+1),timing=TIEMPOS[key],i=st.idx,lang=st.lang
   let a=audio||new Audio('audio/'+key+'.mp3')
   const seek=()=>{if(page!=='etapa'||st.idx!==i||tab!=='leer'||lang!==st.lang||!Number.isFinite(a.duration))return
     const ms=Math.min(fraction,.999)*a.duration*1000
     if(!allText){allText=true;refreshReader()}
     hear(i,0,lang,true,ms)
   }
   if(a.readyState>=1)seek();else {a.onloadedmetadata=seek;a.onerror=()=>notify('No se pudo abrir la lectura.')}
 }
}
function refreshReader(focus){
 stopVoice()
 const repeat=$('#loop')?.checked
 $('#stageContent').innerHTML=reading();wireReading()
 if(repeat)$('#loop').checked=true
 if(focus)$('[data-a="'+focus+'"]',main)?.focus({preventScroll:true})
}
const navStage=(v,t,ic)=>btn('tab:'+v,t,ic,'sectionBtn','aria-pressed="'+(tab===v)+'"')
function stage(){
 const i=st.idx,g=levels[i]
 return '<section class="frame inner stage">'+titleBar(btn('go:ruta','Mapa del viaje','ChevronLeft','subtle'),'<div class="flex">'+btn('film','Película','CirclePlay','subtle')+btn('print:sheet','Ficha de aula','Printer','subtle')+'</div>')+
 '<div class="stageBanner"><div><div class="over">Etapa '+num(i)+' / 15 · '+g.place+'</div><h1>'+g.title+'</h1><p>'+g.intro+'</p></div><div class="medal">'+icon(g.icon,61)+'</div></div>'+
 '<div class="sectionNav">'+navStage('leer','Lectura','Headphones')+navStage('reto','Pruebas · '+st.answers[i]+'/3','KeyRound')+navStage('nota','Cuaderno','NotebookPen')+'</div>'+
 '<div class="columns"><div id="stageContent">'+(tab==='leer'?reading():tab==='reto'?challenge():journal(i))+'</div>'+
 '<aside><div class="panel athena"><div class="flex"><img src="lechuza.svg" width="32" height="32" alt=""><h3>Consejo de Atenea</h3></div><p>'+g.athena+'</p>'+btn('focus','Ver la explicación','Lightbulb','btn glass')+'</div>'+
 '<div class="panel more"><div class="over">Para investigar</div><h3>'+g.topic+'</h3>'+btn('related','Consultar la biblioteca','Library','subtle')+btn('stagelex','Vocabulario del pasaje','Languages','subtle')+'<hr><small>Adaptación escolar · Canto '+g.ref+'</small>'+link(playlist(i),'Leer el canto original')+'</div>'+
 '<div class="panel more">'+titleBar('<b>Clave de Ítaca</b>',icon('KeyRound'))+letters()+'<small>'+count()+' de 15 letras recuperadas</small></div></aside></div></section>'
}
const letters=()=>'<div class="letters" aria-label="Letras obtenidas">'+locks.map((z,i)=>'<span class="'+(completed(i)?'got':'')+'">'+(completed(i)?z.sign:'·')+'</span>').join('')+'</div>'
function journal(i){
 const g=levels[i]
 return '<section class="panel"><div class="over">Tu interpretación</div><h2>'+g.title+'</h2><p>'+g.discuss+'</p><label for="notes">Traducción y notas de la etapa</label><textarea id="notes" rows="9" maxlength="8000" placeholder="Ensaya tu traducción o responde a la pregunta…">'+esc(st.notes[i])+'</textarea><p class="tip" id="noteSave">'+(cacheOK?'Guardado automático en este dispositivo.':'Descarga tus notas antes de salir.')+'</p><div class="flex">'+btn('tab:leer','Volver al texto','BookOpen','btn quiet')+btn('go:cuaderno','Abrir cuaderno','NotebookPen')+'</div></section>'
}
const answerOrder=(()=>{const a=[];for(let i=0;i<45;i++){let p=[0,1,2];for(let j=2;j>0;j--){let k=Math.floor(Math.random()*(j+1));[p[k],p[j]]=[p[j],p[k]]}a.push(p)}return a})()
function challenge(){
 const i=st.idx,g=current(),q=st.answers[i],z=locks[i]
 if(completed(i))return solved(i)
 if(q===3&&!quizInfo?.ok){
   return '<section class="panel puzzle"><div class="over">'+icon('LockKeyhole')+' Cerrojo de '+g.place+'</div><h2>'+z.title+'</h2><p>'+z.story+'</p><div class="riddle">'+esc(z.clue)+'</div>'+assist(z.help)+
   '<form id="unlock"><label for="guess">Tu clave</label><div class="flex"><input id="guess" maxlength="80" autocomplete="off" required placeholder="Escribe aquí la solución"><button class="btn gold" type="submit">'+icon('KeyRound')+' Abrir</button></div><div id="verdict" role="status"></div></form><hr>'+btn('tab:leer','Releer el pasaje','BookOpen','subtle')+'</section>'
 }
 const index=quizInfo?.ok?q-1:q,question=g.questions[index]
 return '<section class="panel quiz"><div class="over">Prueba '+(index+1)+' de 3 · '+['Comprensión','Morfología','Sintaxis y traducción'][index]+'</div><h2>'+question[0]+'</h2><div class="answers">'+answerOrder[i*3+index].map((x,pos)=>{
   const right=quizInfo?.ok&&x===0,wrong=!quizInfo?.ok&&quizInfo?.chosen===x
   return btn('answer:'+x,'<span class="choice">'+String.fromCharCode(65+pos)+'</span><span>'+question[1+x]+'</span>'+(right?icon('Check'):wrong?icon('X'):''),'','option '+(right?'right':wrong?'wrong':''),quizInfo?.ok?'disabled':'')
 }).join('')+'</div>'+
 (quizInfo?.ok?'<div class="feedback" role="status"><b>¡Correcto!</b> '+question[4]+'</div>'+btn('advance',(q===3?'Abrir el enigma':'Siguiente prueba')+icon('ArrowRight')):(quizInfo?'<div class="feedback error" role="status">Revisa tu elección. Puedes consultar el texto y volver a intentarlo.</div>':'')+assist(question[5]))+
 '<hr>'+btn('tab:leer','Volver al pasaje','BookOpen','subtle')+'</section>'
}
function assist(h){return '<div class="helpRow">'+btn('hint',hint?'Ocultar pista':'Pedir una pista','Lightbulb','subtle')+(hint?'<p role="status">'+h+'</p>':'')+'</div>'}
function solved(i){
 const l=levels[i],z=locks[i]
 return '<div class="panel solved"><div class="over">'+icon('LockKeyholeOpen')+' Cerrojo abierto</div><h2>'+l.reward+'</h2><p>Has ganado la letra <strong class="piece">'+z.sign+'</strong></p><p><b>'+z.solution+'</b> · '+z.why+'</p><details><summary>Repasar las tres pruebas</summary>'+l.questions.map(q=>'<p><b>'+q[0]+'</b></p><p>'+q[1]+' '+q[4]+'</p>').join('')+'</details><div class="flex">'+btn(count()===n?'go:final':'stage:'+next(),(count()===n?'Puerta de Ítaca':'Siguiente escala')+icon('ArrowRight'),'','btn gold')+btn('tab:nota','Reflexión','NotebookPen','btn quiet')+'</div></div>'
}
function updateChallenge(focus){
 $('#stageContent').innerHTML=challenge()
 const t=$('[data-a="tab:reto"]');t.innerHTML=icon('KeyRound')+'Pruebas · '+st.answers[st.idx]+'/3'
 if(focus)$('#stageContent '+focus)?.focus({preventScroll:true})
}
function checkLock(s){
 const i=st.idx,z=locks[i];if(completed(i)||st.answers[i]!==3)return;if(!norm(s)){$('#verdict').textContent='Escribe una clave con letras o números.';return}
 if(![z.solution,...z.accept].map(norm).includes(norm(s))){
   st.errors[i]++;save();$('#verdict').textContent='El cerrojo sigue cerrado. Revisa la pista y prueba otra clave.';$('#guess').select();return
 }
 st.done[i]=true;hint=false;quizInfo=null;save();go('etapa',true);notify('¡Etapa superada! Has ganado la letra '+z.sign+'.')
}
function finish(){
 if(count()!==n)return route()
 return '<section class="frame inner narrow"><div class="panel last">'+icon(st.final?'Trophy':'KeyRound',56)+'<div class="over">La puerta del palacio</div><h1>'+(st.final?'Ya estás en Ítaca':'El último mensaje')+'</h1>'+letters()+
 (st.final?'<p>Penélope ha reconocido a Odiseo. Entre todas las historias que podría haber inventado, solo él podía contar cómo talló el lecho en un olivo vivo.</p><p>Has reunido 15 reliquias y superado las 45 pruebas y los 15 cerrojos. ¿Qué crees que ha cambiado más en veinte años, Ítaca u Odiseo?</p><div class="flex">'+btn('diploma','Crear diploma','Award','btn gold')+btn('go:cuaderno','Ver mi cuaderno','NotebookPen')+btn('film','Ver la película','CirclePlay','btn quiet')+'</div>':
 '<p>Lee las letras en el orden de las etapas. Separa las palabras en grupos de 2, 7, 1 y 5 letras. ¿Qué título forman?</p><form id="lastKey"><label for="finalWord">Mensaje de la tripulación</label><input id="finalWord" autocomplete="off" required maxlength="80"><button class="btn gold" type="submit">Entrar en Ítaca</button><div id="lastStatus" role="status"></div></form>')+'</div></section>'
}
function arena(){return '<section class="frame inner">'+head('Práctica libre','Juegos de entrenamiento','Entrena con una etapa o mezcla todo el viaje. Tus resultados aquí no cambian los cerrojos de la aventura.')+'<div id="arena"></div></section>'}
function resources(){
 return '<div class="sectionNav">'+[['biblioteca','Guía','Library'],['lexico','Analizador','Languages'],['taller','Taller','Wrench']].map(([a,b,c])=>btn('go:'+a,b,c,'sectionBtn','aria-pressed="'+(page===a)+'"')).join('')+'</div>'
}
function backTo(){return st.started?btn('go:etapa','Volver a '+current().place,'ArrowLeft','subtle'):btn('go:ruta','Mapa de etapas','Map','subtle')}
function sampleSounds(){
 const sounds=[['ει','δεινὸν'],['ου','τοῦ'],['υ','ξύλον'],['η','ἦλθεν'],['ω','Κύκλωψ'],['ζ','Ζεφύρου'],['γγ','ἐγγὺς'],['aspiración','Ἑρμοῦ'],['iota suscrita','τῷ'],['θ','θάλατταν'],['χ','Ἀχαιοὶ'],['ψ','ψυχὴν']]
 return '<h3>Escucha y repite</h3><p>Pulsa una palabra para oírla en griego antiguo. Compara los diptongos de <span lang="grc">δεινὸν</span> y <span lang="grc">τοῦ</span>. ¿En cuál oyes una sola vocal?</p><div class="flex">'+sounds.map(([label,w])=>{
   const item=corpus.find(o=>o.w[0]===w)
   return item?btn('isolate:'+item.key,'<span lang="grc">'+w+'</span> · '+label,'Volume2','chip'):''
 }).join('')+'</div><hr>'
}
function library(){
 const b=guide[bookIndex]
 return '<section class="frame inner">'+titleBar('<h1>Biblioteca</h1>',backTo())+resources()+
 '<div class="libraryGrid"><aside class="panel bookmenu"><label for="bkfind">Buscar en las '+guide.length+' fichas</label><input id="bkfind" type="search" value="'+esc(bookSearch)+'" placeholder="Aoristo, Penélope…"><div id="bookList"></div></aside>'+
 '<article class="panel paper" id="guidePage">'+titleBar('<div class="over">'+b.tag+' · Ficha '+num(bookIndex)+'</div>',ib('print:book','Imprimir ficha','Printer'))+'<h2>'+b.title+'</h2>'+(bookIndex===0?sampleSounds():'')+b.html+'<hr><h3>Practica con un pasaje</h3><div class="flex">'+b.stages.map(num=>btn('stage:'+(num-1),levels[num-1].place,'','chip')).join('')+'</div></article></div></section>'
}
function bookRows(){
 $('#bookList').innerHTML=guide.map((f,j)=>norm(f.tag+' '+f.title+' '+f.html.replace(/<[^>]*>/g,' ')).includes(norm(bookSearch))?btn('book:'+j,'<small>'+num(j)+'</small>'+f.title,'','chapter','aria-pressed="'+(bookIndex===j)+'"'):'').join('')||'<p>Sin coincidencias. Prueba con un solo término.</p>'
}
function lex(){
 return '<section class="frame inner">'+titleBar('<h1>Analizador</h1>',backTo())+resources()+'<section class="panel"><div class="over">'+corpus.length+' palabras en contexto</div><h2>Del texto al diccionario</h2><p>Busca formas, lemas, funciones o traducciones, con o sin tildes y espíritus. Selecciona una palabra para oír la frase y guardar esa aparición.</p>'+
 '<div class="filters"><label>Buscar<input type="search" id="lexFind" value="'+esc(searchTerm)+'" placeholder="ἐποίησα, ποιέω, aoristo, mar…"></label><label>Etapa<select id="lexLevel"><option value="-1">Todas las etapas</option>'+levels.map((g,i)=>'<option value="'+i+'" '+(filterIndex===i?'selected':'')+'>'+num(i)+' · '+g.place+'</option>').join('')+'</select></label><label>Clase<select id="lexType">'+['','Verbo','Sustantivo','Artículo','Adjetivo','Pronombre','Adverbio','Preposición','Partícula','Conjunción','Numeral'].map(k=>'<option value="'+k+'" '+(filterType===k?'selected':'')+'>'+(k||'Todas las clases')+'</option>').join('')+'</select></label></div>'+
 '<div class="flex">'+btn('clearseek','Limpiar','RotateCcw','subtle')+btn('saveonly','Mis palabras','Bookmark','chip','aria-pressed="'+onlySaved+'"')+btn('keyboard','Teclado griego','Keyboard','chip')+btn('csv','Exportar tabla','Download','chip')+'</div><div class="flex keys" id="keys" hidden>'+[...'αβγδεζηθικλμνξοπρσςτυφχψω'].map(v=>btn('type:'+v,v,'','chip greek')).join('')+btn('type:-','Borrar','','chip')+'</div><p id="found" role="status"></p><div id="matches"></div></section></section>'
}
function filtered(){
 const look=norm(searchTerm)
 return corpus.filter(o=>{
  const morph=o.w[2],typ=/^(Presente|Imperfecto|Futuro|Perfecto|Aoristo|Infinitivo|Participio|Verbo)/i.test(morph)?'Verbo':morph.startsWith('Nombre')?'Sustantivo':morph.split(/[ ,]/)[0]
  return (!onlySaved||st.saved.includes(o.key))&&(filterIndex===-1||o.i===filterIndex)&&(!filterType||typ===filterType)&&o.search.includes(look)
 }).sort((a,b)=>{const order=v=>norm(v.w[0])===look?0:norm(v.w[1])===look?1:2;return order(a)-order(b)})
}
function lexRows(limit=30){
 const match=filtered()
 $('#found').textContent=match.length+' coincidencias en el corpus'
 $('#matches').innerHTML=match.slice(0,limit).map(({w,key,i,j})=>'<button class="result" data-a="word:'+key+'"><span class="greek" lang="grc">'+w[0]+'</span><span><b>'+w[1]+'</b> · '+w[4]+'<small>'+w[2]+'</small></span><small>'+levels[i].place+' · '+(j+1)+'</small>'+icon(st.saved.includes(key)?'Bookmark':'ChevronRight')+'</button>').join('')+(limit<match.length?btn('more:'+(limit+30),'Ver más resultados','Plus','btn quiet'):'')+(!match.length?'<p>Prueba con menos letras o cambia el filtro de etapa. El analizador incluye las formas y lemas de estos quince textos.</p>':'')
}
function lab(){
 const list=[['voces','Isopsefía'],['hora','Clepsidra'],['repaso','Tarjetas'],['eco','Epítetos'],['musica','Lira del aedo']]
 return '<section class="frame inner">'+titleBar('<h1>Taller</h1>',backTo())+resources()+'<section class="panel"><div class="flex">'+list.map(([k,t])=>btn('tool:'+k,t,'','chip','aria-pressed="'+(tool===k)+'"')).join('')+'</div><div id="labBody"></div></section></section>'
}
let timerId=null,remain=300,cardNo=0,flip=false,verse=0,synth=null
const epithets=[['πολύμητις','Ὀδυσσεύς','Odiseo, rico en recursos','¿En qué momento lo salva un plan que no exige fuerza?'],['γλαυκῶπις','Ἀθήνη','Atenea, la de ojos brillantes','¿Qué cambia en una escena cuando el narrador la presenta de este modo?'],['ῥοδοδάκτυλος','Ἠώς','Eos, la de dedos de rosa','¿Cómo representarías con colores el comienzo de otra jornada?'],['πολύτλας','Ὀδυσσεύς','Odiseo, el de gran resistencia','Elige la escena en la que le resulta más difícil contener las lágrimas.'],['περίφρων','Πηνελόπεια','Penélope, la prudente','¿Cómo pone a prueba la inteligencia del extranjero?']]
function deck(){return st.saved.length?st.saved.map(k=>byKey.get(k)):levels.map((g,i)=>corpus.find(o=>o.i===i&&o.w[2].startsWith('Sustantivo'))||corpus.find(o=>o.i===i))}
function clockTick(){const el=$('#clock');if(el)el.textContent=pad(Math.floor(remain/60))+':'+pad(remain%60)}
function labUpdate(){
 let out=''
 if(tool==='voces')out='<h2>Isopsefía</h2><p>Cada letra griega tiene un valor numérico. Prueba con Ὀδυσσεύς. Se omiten acentos, espíritus e iota suscrita. La sigma final vale 200.</p><label>Palabra en griego<input id="abacus" value="Ὀδυσσεύς" lang="grc" maxlength="80"></label><div id="abatext" aria-live="polite"></div><div class="flex">'+[...'αβγδεϛζηθικλμνξοπϟρστυφχψωϡ'].map((l,i)=>btn('ab:'+l,l+' · '+(1+i%9)*10**Math.floor(i/9),'','chip')).join('')+btn('ab:clear','Borrar','','chip')+'</div>'
 if(tool==='hora')out='<h2>Clepsidra de estudio</h2><p>Reserva un tiempo para traducir sin mirar las soluciones. El reloj sigue contando mientras consultas las etapas.</p><div id="clock" role="timer"></div><div class="flex">'+[1,3,5,10,15,25].map(t=>btn('minutes:'+t,t+' min','','chip')).join('')+btn('timer',timerId?'Pausa':'Empezar',timerId?'Pause':'Play')+'</div>'
 if(tool==='repaso'){const d=deck();cardNo=(cardNo+d.length)%d.length;let item=d[cardNo];out='<h2>Tarjetas de vocabulario</h2><p>'+(st.saved.length?'Repasa las palabras que has guardado.':'Muestra de los quince pasajes. Guarda palabras para crear tu propia baraja.')+'</p><button class="flash" data-a="flip"><small>'+levels[item.i].place+' · '+(cardNo+1)+' / '+d.length+'</small><strong>'+(flip?item.w[4]:item.w[0])+'</strong>'+(flip?item.w[2]:'Pulsa para girar')+'</button><div class="flex">'+btn('card:-1','Anterior','ArrowLeft','btn quiet')+btn('listenword:'+item.key,'Escuchar frase','Volume2','btn quiet')+btn('card:1','Siguiente '+icon('ArrowRight'))+'</div>'}
 if(tool==='eco'){const a=epithets[verse];out='<h2>El taller de los epítetos</h2><p>Una fórmula une al personaje con un rasgo que el público puede reconocer. Lee en voz alta y crea un epíteto propio.</p><div class="flash"><strong lang="grc">'+a[0]+' '+a[1]+'</strong>'+a[2]+'</div><p>'+a[3]+'</p>'+btn('verse','Otra fórmula','RefreshCw')}
 if(tool==='musica')out='<h2>La lira del aedo</h2><p>Prueba estas siete cuerdas simuladas y crea un acompañamiento para recitar. Es una recreación musical libre.</p><div class="strings">'+['Mi','Fa','Sol','La','Si','Do','Re'].map((a,i)=>btn('string:'+i,a,'','string')).join('')+'</div>'+btn('tune','Tocar una melodía','Music','btn quiet')
 $('#labBody').innerHTML=out;clockTick();abacus()
}
function pluck(ix,delay=0){
 try{
   synth ||= new (window.AudioContext||window.webkitAudioContext)()
   synth.resume()
   const t=synth.currentTime+delay,f=[329.63,349.23,392,440,493.88,523.25,587.33][ix]
   for(const [m,v] of [[1,.2],[2,.06],[3,.03],[4,.01]]){const o=synth.createOscillator(),g=synth.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+1.4);o.connect(g);g.connect(synth.destination);o.start(t);o.stop(t+1.5)}
 }catch{notify('El navegador no admite sonido instrumental.')}
}
function abacus(){
 if(!$('#abacus'))return
 let sum=0;const alphabet='αβγδεϛζηθικλμνξοπϟρστυφχψωϡ'
 const chars=[...$('#abacus').value.normalize('NFD').toLowerCase().replace(/ς/g,'σ')]
 const parts=chars.map(c=>{const i=alphabet.indexOf(c);if(i<0)return '';const v=(1+i%9)*10**Math.floor(i/9);sum+=v;return c+' = '+v}).filter(Boolean)
 $('#abatext').innerHTML='<h3>'+sum+'</h3><p>'+parts.join(' · ')+'</p>'
}
function notes(){
 return '<section class="frame inner">'+head('Bitácora de aprendizaje','Mi cuaderno',cacheOK?'Tu trabajo se guarda en este navegador. Descarga una copia para continuar en otro equipo.':'El navegador no permite guardar. Descarga una copia antes de salir.')+
 '<div class="flex">'+btn('download','Guardar partida','Download')+btn('import','Abrir copia','Upload','btn quiet')+'<input type="file" id="restore" accept="application/json,.json" hidden>'+btn('print:log','Imprimir cuaderno','Printer','btn quiet')+'</div>'+
 '<div class="noteGrid"><div class="panel"><h2>Clave de Ítaca</h2>'+letters()+'<p>'+count()+' de 15 reliquias · '+total(st.answers)+' de 45 pruebas resueltas</p>'+btn(count()===n?'go:final':'go:ruta',count()===n?'Puerta de Ítaca':'Volver a la travesía','Compass','btn gold')+'</div><div class="panel"><h2>Mis palabras</h2><p>'+st.saved.length+' formas guardadas. Pulsa una palabra en un pasaje y elige «Guardar palabra».</p>'+btn('words','Ver mi selección','Bookmark','btn quiet')+' '+btn('tool:repaso','Tarjetas','BookMarked','btn quiet')+'</div></div>'+
 '<h2>Diario por etapas</h2><div class="panel diary">'+levels.map((g,i)=>'<div class="entry">'+icon(completed(i)?'CircleCheck':g.icon,23)+'<div><b>'+num(i)+' · '+g.title+'</b><small>'+ (st.done[i]?g.reward:'Pruebas '+st.answers[i]+'/3')+' · Pistas '+st.hints[i]+' · Intentos fallidos '+st.errors[i]+'</small>'+(st.notes[i]?'<p>'+esc(st.notes[i].slice(0,130))+'</p>':'')+'</div>'+ib('note:'+i,'Escribir en '+g.place,'SquarePen')+ib('print:sheet:'+i,'Imprimir ficha de '+g.place,'Printer')+'</div>').join('')+'</div><div class="flex end">'+btn('reset','Reiniciar la aventura','RefreshCw','subtle')+'</div></section>'
}
function download(name,data,type){
 const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)
}
let pendingState=null
async function restoreFile(file){
 if(!file)return
 try{
  if(file.size>650000)throw Error()
  pendingState=restore(JSON.parse(await file.text()))
  showModal('Recuperar la partida','<p>La copia contiene '+total(pendingState.answers)+' pruebas resueltas. Al abrirla se reemplazarán las notas y el avance actuales de este navegador.</p><div class="flex">'+btn('download','Guardar partida actual','Download','btn quiet')+btn('confirmLoad','Abrir esta copia','Upload')+'</div>')
 }catch{notify('No se ha podido abrir la copia. Selecciona un archivo JSON descargado desde el cuaderno.')}
}
function printDoc(kind,i=st.idx,student=''){
 let html='<div class="over">La Odisea · Alejandro Güeto · Griego antiguo</div>',g=levels[i]
 if(kind==='diploma')html+='<section class="cert"><h1>El regreso a Ítaca</h1><p>Diploma de la travesía de Odiseo</p><h2>'+esc(student)+'</h2><p>Ha superado las 45 pruebas y los 15 cerrojos del viaje de Troya a Ítaca.</p><p>'+new Date().toLocaleDateString('es-ES')+'</p><p>Firma del docente _____________________</p></section>'
 if(kind==='log')html+='<h1>Cuaderno de bitácora</h1><p>Etapas superadas '+count()+'/15 · Pruebas resueltas '+total(st.answers)+'/45</p>'+levels.map((v,j)=>'<section><h2>'+num(j)+' · '+v.title+'</h2><p>'+v.discuss+'</p><p class="preserve">'+esc(st.notes[j]||'—')+'</p><small>'+st.answers[j]+' de 3 pruebas · '+(completed(j)?v.reward:'Cerrojo pendiente')+'</small></section>').join('')+'<h2>Vocabulario personal</h2>'+st.saved.map(k=>'<p>'+byKey.get(k).w.join(' · ')+'</p>').join('')
 if(kind==='sheet'||kind==='solutions'){
  html+='<h1>'+num(i)+' · '+g.title+'</h1><p>Nombre ______________________ Grupo __________ Fecha __________</p><p>'+g.intro+'</p><p>Adaptación escolar · Canto '+g.ref+'</p>'
  html+=g.parts.map((p,j)=>'<p class="greek">'+(j+1)+'. '+p.words.map(w=>w[0]).join(' ')+'.</p>'+(kind==='sheet'?'<p class="lineSpace">Traducción</p>':'<p>'+p.es+'</p><p>'+p.note+'</p>'+tableFor(p,i,j,true))).join('')
  html+=g.questions.map((q,j)=>'<section><p><strong>'+(j+1)+'. '+q[0]+'</strong></p><p>'+(kind==='sheet'?answerOrder[i*3+j].map((p,m)=>String.fromCharCode(m+65)+') '+q[p+1]).join(' · '):q[1]+' '+q[4])+'</p></section>').join('')
  html+='<section><h3>'+locks[i].title+'</h3><p class="preserve">'+esc(locks[i].story+'\n'+locks[i].clue)+'</p><p>'+(kind==='solutions'?locks[i].solution+' · '+locks[i].why:'Clave ____________________')+'</p></section><p>'+g.discuss+'</p>'
 }
 if(kind==='book')html+='<h1>'+guide[bookIndex].title+'</h1>'+guide[bookIndex].html
 $('#print').innerHTML=html;document.body.classList.add('printing');window.print();document.body.classList.remove('printing')
}
function fileChooser(i){showModal('Material para el aula','<p>'+levels[i].title+' · Selecciona el documento para imprimir o guardar como PDF.</p><div class="flex">'+btn('output:sheet:'+i,'Ficha sin respuestas','FileText')+btn('output:solutions:'+i,'Análisis y soluciones','BookMarked','btn quiet')+'</div>')}

function setTab(t){
 stopVoice();tab=t
 $$('.sectionBtn',main).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a==='tab:'+t)))
 $('#stageContent').innerHTML=tab==='leer'?reading():tab==='reto'?challenge():journal(st.idx)
 if(t==='leer')wireReading()
 $('.sectionNav')?.scrollIntoView?.({block:'start'})
}
function act(action,el){
 const [a,b,c]=action.split(':'),i=st.idx,j=Number(b)
 switch(a){
 case 'go':return go(b)
 case 'about':return about()
 case 'help':return settings()
 case 'film':return showFilm()
 case 'close':return closeModal()
 case 'size':st.large=!st.large;save();header();if(dialog.open)closeModal();return notify(st.large?'Texto ampliado':'Tamaño normal')
 case 'stage':return openStage(j)
 case 'tab':return setTab(b)
 case 'focus':return showModal(current().topic,'<p>'+current().focus+'</p>'+btn('related','Consultar la biblioteca','Library'))
 case 'related':bookIndex=[2,8,17,7,5,9,12,11,13,11,10,6,10,11,9][i];bookSearch='';return go('biblioteca')
 case 'lang':st.lang=b;save();return refreshReader(action)
 case 'analysis':analysisMode=!analysisMode;return refreshReader(action)
 case 'translation':translations=!translations;return refreshReader(action)
 case 'part':sentence=j;allText=false;refreshReader(action);return $('.reader')?.scrollIntoView?.({block:'start'})
 case 'alltext':allText=true;return refreshReader(action)
 case 'single':return st.lang==='es'&&nativeVoice?localRead(i,j,false):hear(i,j,st.lang)
 case 'isolate':return individual(b)
 case 'listenword':{const item=byKey.get(b);return hear(item.i,item.j,'grc')}
 case 'word':return word(b)
 case 'bookmark':{
   if(st.saved.includes(b))st.saved=st.saved.filter(v=>v!==b);else st.saved.push(b)
   save();if(el)el.innerHTML=icon('Bookmark')+(st.saved.includes(b)?'Quitar del cuaderno':'Guardar palabra')
   if(page==='lexico')lexRows()
   return notify(st.saved.includes(b)?'Palabra guardada.':'Palabra retirada del cuaderno.')
 }
 case 'play':
  if(utter)return stopVoice()
  if(st.lang==='es'&&nativeVoice)return localRead(i,allText?0:sentence,allText)
  if(!audio)return hear(i,allText?0:sentence,st.lang,allText)
  if(audio.paused){const resumed=audio;audio.play().then(()=>{if(audio===resumed){updateMedia();cancelAnimationFrame(audioFrame);paintAudio()}}).catch(()=>notify('Vuelve a iniciar la lectura.'))}
  else {audio.pause();cancelAnimationFrame(audioFrame);updateMedia()}return
 case 'stop':return stopVoice()
 case 'hint':hint=!hint;if(hint){st.hints[i]++;save()}if($('#unlock')){const old=$('#guess').value;updateChallenge('#guess');$('#guess').value=old}else updateChallenge('[data-a="hint"]');return
 case 'answer':
  if(quizInfo?.ok||st.answers[i]>=3)return
  quizInfo={chosen:j,ok:j===0}
  if(j===0){st.answers[i]++;hint=false}else st.errors[i]++
  save();return updateChallenge(j===0?'[data-a="advance"]':'[data-a="answer:'+j+'"]')
 case 'advance':quizInfo=null;hint=false;updateChallenge(st.answers[i]===3?'#guess':'.option');return $('.quiz,.puzzle')?.scrollIntoView?.({block:'start'})
 case 'note':openStage(j);return setTab('nota')
 case 'words':case 'stagelex':case 'clearseek':
  filterType=searchTerm='';filterIndex=a==='stagelex'?i:-1;onlySaved=a==='words';return go('lexico')
 case 'saveonly':onlySaved=!onlySaved;el?.setAttribute('aria-pressed',String(onlySaved));return lexRows()
 case 'more':return lexRows(j)
 case 'keyboard':$('#keys').hidden=!$('#keys').hidden;return
 case 'type':searchTerm=b==='-'?searchTerm.slice(0,-1):searchTerm+b;$('#lexFind').value=searchTerm;return lexRows()
 case 'book':bookIndex=j;if(page!=='biblioteca')bookSearch='';go('biblioteca');return $('#guidePage')?.scrollIntoView?.({block:'start'})
 case 'tool':tool=b;cardNo=0;flip=false;return go('taller')
 case 'ab':$('#abacus').value=b==='clear'?'':($('#abacus').value+b).slice(0,80);return abacus()
 case 'card':stopVoice();cardNo+=j;flip=false;return labUpdate()
 case 'flip':flip=!flip;return labUpdate()
 case 'string':return pluck(j)
 case 'tune':return [2,3,4,6,5,3,2,1,2,0].forEach((q,id)=>pluck(q,id*.34))
 case 'verse':verse=(verse+1)%epithets.length;return labUpdate()
 case 'minutes':clearInterval(timerId);timerId=null;remain=j*60;return labUpdate()
 case 'timer':
  if(timerId){clearInterval(timerId);timerId=null}
  else{
   if(remain<=0)remain=300
   const goal=Date.now()+remain*1000
   timerId=setInterval(()=>{remain=Math.max(0,Math.ceil((goal-Date.now())/1000));clockTick();if(remain===0){clearInterval(timerId);timerId=null;notify('Tiempo cumplido. Revisa tu traducción.');if(page==='taller'&&tool==='hora')labUpdate()}},350)
  }
  return labUpdate()
 case 'print':if(b==='sheet')return fileChooser(c==null?i:Number(c));return printDoc(b)
 case 'output':closeModal();return printDoc(b,Number(c))
 case 'diploma':return showModal('Tu diploma','<form id="certificate"><label for="student">Nombre para imprimir</label><input id="student" required maxlength="85" autocomplete="off"><p>El nombre se utiliza solo para imprimir el diploma.</p><button class="btn gold" type="submit">Imprimir o guardar como PDF</button></form>')
 case 'csv':{
   const arr=[['Etapa','Frase','Forma','Lema','Morfología','Sintaxis','Glosa'],...filtered().map(o=>[o.i+1,o.j+1,...o.w])]
   return download('Odisea_vocabulario.csv','\uFEFF'+arr.map(line=>line.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n'),'text/csv;charset=utf-8')
 }
 case 'download':return download('Odisea_partida.json',JSON.stringify(st,null,2),'application/json')
 case 'import':$('#restore').value='';return $('#restore').click()
 case 'reset':return showModal('Reiniciar la aventura','<p>Se borrarán el avance, las notas y las palabras guardadas en este navegador. Puedes descargar una copia antes de reiniciar.</p><div class="flex">'+btn('download','Guardar copia','Download','btn quiet')+btn('confirmReset','Borrar mi partida','Trash2','btn danger')+'</div>')
 case 'confirmReset':case 'confirmLoad':
  if(a==='confirmLoad'&&!pendingState)return
  st=a==='confirmLoad'?pendingState:blank();pendingState=null;save();quizInfo=null;hint=false;tab='leer';allText=false;translations=false;analysisMode=false;filterType=searchTerm=bookSearch='';filterIndex=-1;onlySaved=false;sentence=0;cardNo=0;flip=false;clearInterval(timerId);timerId=null;remain=300;return go('inicio')
 }
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(el&&!el.disabled)act(el.dataset.a,el)})
document.addEventListener('keydown',e=>{if(e.target.matches('g[data-a]')&&['Enter',' '].includes(e.key)){e.preventDefault();act(e.target.dataset.a)}})
document.addEventListener('input',e=>{
 const v=e.target.value
 switch(e.target.id){
  case 'notes':st.notes[st.idx]=v;save();break
  case 'lexFind':searchTerm=v;lexRows();break
  case 'bkfind':bookSearch=v;bookRows();break
  case 'abacus':abacus();break
 }
})
document.addEventListener('change',e=>{
 switch(e.target.id){
 case 'native':stopVoice();nativeVoice=e.target.value;break
 case 'speed':if(utter)stopVoice();st.speed=Number(e.target.value);if(audio)audio.playbackRate=st.speed;save();break
 case 'lexType':filterType=e.target.value;lexRows();break
 case 'lexLevel':filterIndex=Number(e.target.value);lexRows();break
 case 'restore':restoreFile(e.target.files[0]);break
 }
})
document.addEventListener('submit',e=>{
 if(e.target.closest('#arena'))return
 e.preventDefault()
 if(e.target.id==='unlock')checkLock($('#guess').value)
 if(e.target.id==='lastKey'){
   if(norm($('#finalWord').value)==='elregresoaitaca'&&count()===n){st.final=true;save();go('final',true)}
   else $('#lastStatus').textContent='Lee las letras de izquierda a derecha. La segunda palabra comienza por R.'
 }
 if(e.target.id==='certificate'){const name=$('#student').value;closeModal();printDoc('diploma',st.idx,name)}
})
const routeHash=()=>{const p=location.hash.slice(1);return ['inicio','ruta','juegos','biblioteca','lexico','etapa','final','cuaderno','taller'].includes(p)?p:'inicio'}
window.addEventListener('popstate',()=>go(routeHash(),true))
window.addEventListener('pagehide',stopVoice)
go(routeHash(),true)
if(!cacheOK)notify('Guarda una copia en Cuaderno antes de salir de este dispositivo.')
})();

