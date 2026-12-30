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
const about=()=>showModal('Fuentes y créditos','<p><b>La Odisea · El regreso a Ítaca</b><br>Un escape room de Alejandro Güeto para Griego de Bachillerato.</p><p>Los textos son adaptaciones escolares en prosa con formas épicas y áticas. Las quince etapas siguen el viaje en orden cronológico. El poema tiene veinticuatro cantos y comienza cuando el viaje ya está avanzado.</p><h3>Para leer a Homero</h3><ul><li>'+link('https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0012.tlg002.perseus-grc2/','Odisea en griego · Perseus')+'</li><li>'+link(playlist(0),'Texto griego · TITUS, Universidad de Fráncfort')+'</li><li>'+link('https://dcc.dickinson.edu/homer-odyssey/xix-361%E2%80%93404','Euriclea y la cicatriz · Dickinson College Commentaries')+'</li></ul><h3>Lecturas y recursos</h3><p>Lecturas neuronales con <a href="https://huggingface.co/KittenML/kitten-tts-2-mini" target="_blank" rel="noopener">Kitten TTS 2 Mini</a>. La voz Carmen interpreta una transcripción fonética del griego antiguo y Diego lee la traducción en español. Se han adaptado los sonidos al uso escolar erasmiano. La lectura griega es aproximada y puede diferir de la pronunciación de clase. Consulta la guía de sonidos en Biblioteca.</p><p>Portada y medallones creados con ChatGPT. Costas de <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>. Contorno simplificado de Panarea a partir de <a href="https://github.com/guglielmo/geojson-italy" target="_blank" rel="noopener">ISTAT / geojson-italy</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>). Iconos de Lucide y tipos Noto. <a href="licencias.txt" target="_blank" rel="noopener">Licencias</a>.</p><p>Los datos del cuaderno se guardan en este dispositivo. El reproductor de YouTube solo se carga si abres la película.</p>')
let nativeVoice='',utter=null
const spanishVoices=()=>window.speechSynthesis?.getVoices?.().filter(v=>v.localService&&/^es[-_]/i.test(v.lang)).sort((a,b)=>Number(b.lang==='es-ES')-Number(a.lang==='es-ES'))||[]
function fillVoices(){
 const selector=$('#native')
 if(!selector)return
 const vs=spanishVoices()
 if(!vs.some(v=>v.voiceURI===nativeVoice))nativeVoice=''
 selector.innerHTML='<option value="">Diego · audio sincronizado</option>'+vs.map(v=>'<option value="'+esc(v.voiceURI)+'" '+(v.voiceURI===nativeVoice?'selected':'')+'>'+esc(v.name)+' · '+esc(v.lang)+'</option>').join('')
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
function individual(key){return solo(byKey.get(key).w[0],key)}
async function solo(form,key){
 stopVoice()
 const [i,from,to]=window.PALABRAS[form]
 const src='audio/lex'+i+'.mp3?v=atlas2',token=playToken
 const clicked=document.activeElement
 const clean=()=>{clicked?.classList.remove('listening')}
 clicked?.classList.add('listening')
 try{
  synth ||= new (window.AudioContext||window.webkitAudioContext)()
  await synth.resume()
  if(!buffers.has(i)){
    const r=await fetch(src);if(!r.ok)throw Error()
    buffers.set(i,await synth.decodeAudioData(await r.arrayBuffer()))
    if(buffers.size>3)buffers.delete(buffers.keys().next().value)
  }
  if(playToken!==token){clean();return}
  const buffer=buffers.get(i),start=from/1000,duration=(to-from)/1000
  const source=synth.createBufferSource(), gain=synth.createGain()
  source.buffer=buffer;source.connect(gain);gain.connect(synth.destination)
  const t=synth.currentTime
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(1,t+.005)
  gain.gain.setValueAtTime(1,t+duration-.009);gain.gain.linearRampToValueAtTime(0,t+duration)
  isolated=source;source.onended=()=>{if(isolated===source)isolated=null;clean()}
  source.start(t,start,duration)
 }catch{
  clean();if(playToken!==token)return
  const fallback=new Audio(src);audio=fallback
  fallback.currentTime=from/1000
  fallback.ontimeupdate=()=>{if(audio===fallback&&fallback.currentTime*1000>=to)stopVoice()}
  fallback.onerror=()=>{if(audio===fallback)notify('No se pudo cargar la palabra. Revisa la conexión.')}
  try{await fallback.play()}catch{if(audio===fallback)notify('Abre la página publicada para escuchar la palabra.')}
 }
}
const time=s=>Math.floor(s/60)+':'+pad(Math.floor(s%60))
// El sonido puede seguir cuando el navegador reduce los repintados.
// Tanto el contador como la palabra destacada siguen el reloj de la pista.
let syncTimer=null
function clearSync(){
 cancelAnimationFrame(audioFrame)
 clearInterval(syncTimer)
 syncTimer=null
}
function startSync(){
 clearSync()
 let lastTime=-1
 const player=audio
 syncTimer=setInterval(()=>{
  if(!playing||audio!==player||player.paused)return
  if(lastTime!==player.currentTime)syncText()
 },140)
 function frame(){
  if(!playing||audio!==player||player.paused)return
  lastTime=player.currentTime
  syncText()
  if(player===audio&&!player.paused)audioFrame=requestAnimationFrame(frame)
 }
 frame()
}
function syncText(){
 if(!playing||!audio)return
 const {i,lang,from,to}=playing,ms=audio.currentTime*1000
 if(ms>=to){playing.end();return}
 const sync=TIEMPOS[lang+(i+1)]
 let j=0,k=-1
 while(j+1<sync.length&&sync[j+1].start<=ms)j++
 while(k+1<sync[j].words.length&&sync[j].words[k+1]<=ms)k++
 const found=$('[data-sound="'+lang+'-'+j+'-'+k+'"]',main)
 if(found!==mark){if(mark)mark.classList.remove('sounding');mark=found;if(mark)mark.classList.add('sounding')}
 const range=$('#scrub');if(range&&Number.isFinite(audio.duration)){range.value=String(1000*audio.currentTime/audio.duration);$('#elapsed').textContent=time(audio.currentTime)+' / '+time(audio.duration)}

}
function updateMedia(){
 const play=$('#play');if(play&&utter){play.innerHTML=icon('Square')+'Detener';return}if(play){play.innerHTML=(playing&&!audio.paused?icon('Pause')+'Pausa':icon('Play')+(playing?'Seguir':allText?'Escuchar todo':'Escuchar frase'))}
}
function stopVoice(){playToken++;if(isolated){isolated.stop();isolated=null}if(utter){utter=null;window.speechSynthesis.cancel();$$(".sounding").forEach(e=>e.classList.remove("sounding"))}clearSync();if(audio){audio.onended=audio.ontimeupdate=audio.onerror=audio.onloadedmetadata=null;audio.pause();audio.removeAttribute?.('src');audio.load?.()}playing=null;audio=null;if(mark)mark.classList.remove('sounding');mark=null;updateMedia();if($('#scrub')){$('#scrub').value=0;$('#elapsed').textContent='0:00'}}
// Las lecturas son breves. Cargar el archivo completo permite saltar a una
// frase aunque el servidor o el navegador no acepte solicitudes por rangos.
const readings=new Map()
async function loadReading(key){
 if(readings.has(key))return readings.get(key)
 const url='audio/'+key+'.mp3?v=atlas2'
 if(location.protocol==='file:'||typeof fetch!=='function'||typeof URL.createObjectURL!=='function')return url
 try{
  const response=await fetch(url)
  if(!response.ok)throw Error()
  const data=await response.arrayBuffer()
  if(data.byteLength<4000)throw Error()
  if(!readings.has(key))readings.set(key,URL.createObjectURL(new Blob([data],{type:'audio/mpeg'})))
  return readings.get(key)
 }catch{return url}
}
// Segundo sistema de reproducción. Algunos navegadores pueden decodificar
// el MP3 pero rechazan la reproducción en un elemento de audio.
const decodedReadings=new Map()
async function readBuffer(key,track){
 if(decodedReadings.has(key))return decodedReadings.get(key)
 let reason='No se pudo abrir la grabación.'
 for(const url of new Set([track,'audio/'+key+'.mp3'])){
  try{
   const r=await fetch(url)
   if(!r.ok){reason='No se recibió el MP3 (HTTP '+r.status+').';continue}
   const data=await r.arrayBuffer()
   if(data.byteLength<4000||new Uint8Array(data)[0]===60){reason='La descarga de la lectura está incompleta.';continue}
   const buffer=await synth.decodeAudioData(data)
   if(decodedReadings.size>=3)decodedReadings.delete(decodedReadings.keys().next().value)
   decodedReadings.set(key,buffer)
   return buffer
  }catch(e){reason=e.name==='EncodingError'?'No se pudo decodificar el MP3.':'No se pudo descargar la lectura.'}
 }
 throw new Error(reason)
}
function bufferPlayer(buffer,start,stop,rate){
 let current=start,at=0,node=null
 const player={
  duration:buffer.duration,readyState:4,paused:true,onended:null,
  get currentTime(){return node?Math.min(buffer.duration,current+(synth.currentTime-at)*rate):current},
  set playbackRate(v){
   if(node){
    current=player.currentTime
    at=synth.currentTime
    node.playbackRate.setValueAtTime(v,at)
   }
   rate=v
  },
  pause(){
   if(node){
    current=player.currentTime
    node.onended=null
    node.stop()
    node.disconnect()
    node=null
   }
   player.paused=true
  },
  async play(){
   if(!player.paused)return
   if(synth.state!=='running')await synth.resume()
   if(audio!==player||node)return
   at=synth.currentTime
   node=synth.createBufferSource()
   node.buffer=buffer
   node.playbackRate.value=rate
   node.connect(synth.destination)
   node.onended=()=>player.onended?.()
   node.start(at,current,Math.max(.001,Math.min(buffer.duration,stop)-current))
   player.paused=false
  }
 }
 return player
}
function primeSound(){
 if(!window.AudioContext&&!window.webkitAudioContext)return
 try{
  synth ||= new (window.AudioContext||window.webkitAudioContext)()
  if(synth.state==='suspended')synth.resume().catch(()=>{})
 }catch{}
}
async function hear(i,j,lang,full=false,start=null,stopAt=null){
 stopVoice()
 const key=lang+(i+1),sync=TIEMPOS[key],from=start??sync[j].start,to=stopAt??(full?Infinity:(sync[j+1]?.start??Infinity))
 const token=playToken
 primeSound()
 const track=typeof fetch==='function'?await loadReading(key):'audio/'+key+'.mp3?v=atlas2'
 if(token!==playToken)return false
 const activate=a=>{
  audio=a
  playing={i,j,lang,from,to,full}
  playing.end=a.onended=()=>{if(a===audio){const again=$('#loop')?.checked;stopVoice();if(again&&!dialog.open)hear(i,j,lang,full)}}
  a.ontimeupdate=()=>{if(audio===a&&!a.paused)syncText()}
 }
 const fallback=async()=>{
  if(token!==playToken)return false
  try{
   if(!synth)throw new Error('El navegador no ha podido reproducir la lectura.')
   const buffer=await readBuffer(key,track)
   if(token!==playToken)return false
   const player=bufferPlayer(buffer,from/1000,to/1000,st.speed)
   activate(player)
   await player.play()
   if(audio!==player)return false
  }catch(e){
   if(token===playToken){stopVoice();notify((e.name==='Error'?e.message:'No se pudo activar el sonido.')+' Puedes descargar el MP3.')}
   return false
  }
  updateMedia();startSync();return true
 }
 if(decodedReadings.has(key))return fallback()
 const a=new Audio(track)
 activate(a)
 a.playbackRate=st.speed;a.defaultPlaybackRate=st.speed;a.preservesPitch=true
 let recovery
 const fail=()=>{
  if(recovery)return recovery
  if(audio!==a)return false
  a.onerror=a.ontimeupdate=a.onended=null
  a.pause();clearSync()
  recovery=fallback()
  return recovery
 }
 a.onerror=fail
 try{if(from>0)a.currentTime=from/1000;await a.play()}catch{return fail()}
 if(recovery)return recovery
 if(audio!==a)return false
 updateMedia();startSync();return true
}

function header(){
 const nav=[['inicio','Inicio','House'],['ruta','Travesía','Compass'],['juegos','Juegos','Gamepad2'],['biblioteca','Biblioteca','BookOpen'],['cuaderno','Cuaderno','NotebookPen']]
 const active=page==='etapa'||page==='final'?'ruta':['lexico','taller','monstruos'].includes(page)?'biblioteca':page
 $('#head').innerHTML='<div class="top frame"><button class="brand" data-a="go:inicio"><img alt="" src="lechuza.svg" width="38" height="38"> La Odisea</button><nav aria-label="Principal">'+nav.map(([a,b,c])=>btn('go:'+a,b,c,'navbtn',a===active?'aria-current="page"':'')).join('')+'</nav><div class="barTools">'+ib('size',st.large?'Texto normal':'Ampliar texto','Type')+ib('help','Cómo jugar','CircleHelp')+'</div></div>'
 document.documentElement.classList.toggle('large',st.large)
}
function go(name,keep=false){
 closeModal();stopVoice();if(arenaExit){arenaExit();arenaExit=null}
 if(name==='cultura'){bookIndex=cultureIndex;subFilter='Cultura';bookSearch='';name='biblioteca'}
 page=name;header()
 const routeId=page==='biblioteca'?(bookIndex===cultureIndex?'cultura':bookIndex===0?'biblioteca':'ficha-'+(bookIndex+1)):name
 if(!keep&&location.hash!=='#'+routeId){try{history.pushState(null,'','#'+routeId)}catch{ /* modo local */ }}
 const render={inicio:home,monstruos:pantheon,ruta:route,etapa:stage,juegos:arena,biblioteca:library,cuaderno:notes,lexico:lex,taller:lab,final:finish}
 if(!Object.hasOwn(render,page))page='inicio'
 main.innerHTML=render[page]()
 if(page==='juegos')arenaExit=window.abrirJuegos($('#arena'),levels,st.idx,notify,hear,stopVoice)
 if(page==='lexico')lexRows()
 if(page==='biblioteca'){bookRows();enhanceTables()}
 if(page==='monstruos')mythCards()
 if(page==='taller')labUpdate()
 if(page==='etapa')wireReading()
 document.title=page==='inicio'?'La Odisea · El regreso a Ítaca · Alejandro Güeto':($('h1',main)?.textContent||'La Odisea')+' · La Odisea de Alejandro Güeto'
 window.scrollTo(0,0);main.focus({preventScroll:true})
 if(page==='biblioteca'&&bookIndex>0)$('#guidePage')?.scrollIntoView?.({block:'start'})
 if(page==='ruta'||page==='etapa')mapView()
}
function progress(){return '<span class="progress"><span style="width:'+100*count()/n+'%"></span></span>'}
function home(){
 const i=st.started&&!completed(st.idx)?st.idx:next(),fin=count()===n
 return '<section class="hero"><div class="frame"><div class="intro"><span class="over"><i></i> Escape room · Griego antiguo</span><h1>La Odisea</h1><p class="subtitle">El regreso a Ítaca</p><p class="lead">El mar te separa de casa. Descifra los mensajes de los dioses y consigue las quince letras que abren las puertas de Ítaca.</p><div class="flex">'+btn(fin?'go:final':st.started?'stage:'+i:'go:ruta',(fin?'Volver a Ítaca':st.started?'Continuar el viaje':'Comenzar el viaje')+icon('ArrowRight'),'', 'btn gold')+btn('film','Ver película','CirclePlay','btn glass')+'</div><p class="signature">Una aventura de Alejandro Güeto</p></div></div></section>'+
 '<div class="frame homeBody"><div class="flex between"><div><div class="over">De Troya a Ítaca</div><h2>Tu travesía</h2></div>'+btn('go:ruta','Mapa y 15 etapas '+icon('ArrowRight'),'','subtle')+'</div>'+
 '<div class="shipLog">'+icon('Ship',36)+'<div>'+titleBar('<b>'+ (fin?'Las quince letras reunidas':(st.started?'Siguiente escala':'Punto de partida')+' · '+levels[i].place)+'</b>','<span>'+count()+' de 15</span>')+progress()+'</div></div>'+
 '<div class="homegrid">'+[['juegos','Gamepad2','Juegos','Entrena con seis juegos de lengua y memoria.'],['biblioteca','BookOpen','Biblioteca','Explora los cuadros, la cultura y la guía de monstruos.'],['lexico','Languages','Analizador','Busca cualquier forma de los quince pasajes.'],['cuaderno','NotebookPen','Cuaderno','Reúne tus palabras, notas y reliquias.']].map(([a,b,c,d])=>'<button class="tile" data-a="go:'+a+'">'+icon(b,26)+'<span><b>'+c+'</b><small>'+d+'</small></span>'+icon('ChevronRight')+'</button>').join('')+'</div></div>'
}
const ports=[
 ['Troya','Hisarlık, costa de Anatolia','Tras la toma de Troya, la flota zarpa hacia el sur. En el poema se detiene entre los cícones y el viento la desvía tras doblar el cabo Malea.',977,246,1010,202,'Troya'],
 ['Lotófagos','Isla de Yerba, Túnez','Un fruto hace olvidar el regreso. Esta lectura mediterránea sitúa la tentación en la costa norteafricana.',210,635,268,620,'Lotófagos'],
 ['Polifemo','Ladera oriental del Etna, Sicilia','El país de los cíclopes se ha relacionado con Sicilia. Odiseo convierte el nombre de «Nadie» en un medio de escapar.',415,387,354,422,'Polifemo'],
 ['Eolia','Estrómboli, islas Eolias','La isla flotante de Eolo se ha buscado en este archipiélago volcánico. El odre abierto frustra el primer regreso a Ítaca.',426,321,384,294,'Eolia'],
 ['Lestrigones','Estrecho de Bonifacio, Córcega','Los acantilados y el puerto estrecho recuerdan a la descripción del canto X. Solo se salva la nave que Odiseo dejó fuera.',123,155,167,119,'Lestrigones'],
 ['Eea','Monte Circeo, Lacio','La tradición itálica vincula el promontorio con la isla de Circe. Aquí los compañeros pierden la figura humana.',320,164,293,119,'Eea'],
 ['El Océano','Desembocadura del Aqueronte, Epiro','En el relato, Odiseo llega al confín del Océano. La asociación con el Aqueronte es una interpretación posterior. Después vuelve a Eea.',692,292,763,282,'El Océano'],
 ['Sirenas','Entorno de Capri, Campania','Tras dejar a Circe por segunda vez, la nave se acerca al canto de las Sirenas. La tripulación rema con cera en los oídos.',377,208,322,234,'Sirenas'],
 ['Escila y Caribdis','Estrecho de Mesina','El estrecho separa Sicilia y la península itálica. Tras superar el paso, los hombres desembarcan en Trinacia y sacrifican reses del Sol.',447,356,521,343,'Escila'],
 ['Ogigia','Archipiélago de Malta','La identificación con Malta o Gozo es una entre varias. Calipso ofrece la inmortalidad a Odiseo, que sigue deseando su casa.',378,497,370,542,'Ogigia'],
 ['Esqueria','Corfú, islas Jónicas','En el país de los feacios, vinculado tradicionalmente a Corfú, Nausícaa recibe al náufrago. Los feacios lo llevan dormido a Ítaca.',661,268,608,231,'Esqueria'],
 ['Ítaca','Ítaca, islas Jónicas','El perro Argos reconoce al mendigo por lo que ve y oye. Las últimas cuatro etapas comparten isla y se eligen por separado.',701,348,704,406,'Ítaca'],
 ['El palacio','Ítaca · el lavatorio','Euriclea reconoce una cicatriz. El punto representa la isla, no la ubicación arqueológica de un palacio.'],
 ['El mégaron','Ítaca · la sala principal','La prueba del arco da paso al enfrentamiento con los pretendientes. El mégaron es la gran sala de la casa.'],
 ['El olivo','Ítaca · el dormitorio','Penélope pone a prueba al forastero. La historia de un olivo y un lecho permite reconocer al marido.']
]
const seaLegs=[
 'M977 246 Q940 250 934 278 C930 344 881 383 845 453 S809 528 744 542 Q515 595 337 564 Q215 554 210 635',
 'M210 635 Q269 522 306 488 C369 450 493 479 415 387',
 'M415 387 Q463 352 426 321',
 'M426 321 C335 340 234 224 123 155',
 'M123 155 Q248 200 320 164',
 'M320 164 C344 230 422 307 440 359 C447 502 596 460 692 292',
 'M692 292 C582 401 463 495 442 365 Q437 259 377 208',
 'M377 208 Q404 258 447 356',
 'M447 356 Q481 461 378 497',
 'M378 497 C477 498 610 483 661 268',
 'M661 268 Q667 354 701 348'
]
let zoomMap=1, mapIndex=0, mapMode='all'
const portInfo=i=>i===0?'Yacimiento de Troya':i>=11?'Isla de referencia':'Localización propuesta'
function chartDrawing(sel){
 const portsSVG=ports.slice(0,12).map(([name,place,story,x,y,u,v,short],i)=>{
  const last=i===11,active=last?sel>=i:sel===i
  const side=[0,1,6,8].includes(i)?1:[2,3,7,10].includes(i)?-1:0
  const ty=side?v+6:v+(i===11?42:-29)
  const done=last?st.done.slice(11).every(Boolean):st.done[i]
  return '<g role="button" class="pin '+(active?'atPort ':'')+(done?'sailDone':'')+'" tabindex="0" aria-label="'+(last?'Etapas 12 a 15 · Ítaca':'Etapa '+(i+1)+' · '+name)+'" aria-pressed="'+active+'" data-a="port:'+i+'"><title>'+name+' · '+place+'</title><path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="#662f1d" stroke-width="2.6"/><path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="#ffe0a6" stroke-width="1.25"/><circle cx="'+x+'" cy="'+y+'" r="5" class="pinPoint"/><circle class="pinTarget" cx="'+u+'" cy="'+v+'" r="27"/><circle class="pinFace" cx="'+u+'" cy="'+v+'" r="'+(last?25:20)+'"/><text x="'+u+'" y="'+(v+6)+'" class="pinNum">'+(last?'12–15':i+1)+'</text><text x="'+(u+side*28)+'" y="'+ty+'" text-anchor="'+(side===1?'start':side===-1?'end':'middle')+'" class="pinLabel">'+short+'</text></g>'
 }).join('')
 let lines=''
 for(let i=0;i<12;i++)lines+='<path d="M'+(15+i*100)+' 0v714"/>'
 for(let i=0;i<6;i++)lines+='<path d="M0 '+(51+i*128)+'h1100"/>'
 const labels=[[138,63,'Córcega'],[115,316,'Cerdeña'],[455,124,'ITALIA'],[823,168,'GRECIA'],[1034,312,'ASIA MENOR'],[107,522,'ÁFRICA'],[365,367,'Sicilia'],[921,525,'Creta'],[118,408,'Mar de Cerdeña',1],[248,318,'Mar Tirreno',1],[577,501,'Mar Jónico',1],[970,392,'Mar Egeo',1],[654,621,'M A R   M E D I T E R R Á N E O',1],[585,120,'Mar Adriático',1]]
 return '<svg class="seaMap" role="group" aria-label="Carta del Mediterráneo. Elige un número para conocer la escala." viewBox="0 0 1100 714"><defs><linearGradient id="depth" x2="0.35" y2="1"><stop stop-color="#164e54"/><stop offset="1" stop-color="#082f37"/></linearGradient><linearGradient id="terra" x2="0.7" y2="1"><stop stop-color="#e4bf81"/><stop offset=".54" stop-color="#f8e0ae"/><stop offset="1" stop-color="#c5a06c"/></linearGradient><path id="coast" fill-rule="evenodd" d="'+window.COSTA+'"/></defs><rect width="1100" height="714" fill="url(#depth)"/><g stroke="#c1dfce" opacity=".14" fill="none">'+lines+'</g><use href="#coast" stroke="#548e89" stroke-width="15" opacity=".25"/><use href="#coast" stroke="#80c2ab" stroke-width="6" opacity=".42"/><use href="#coast" stroke="#ffedbc" fill="url(#terra)" stroke-width="1.15"/>'+
 '<g class="seaNames">'+labels.map(([x,y,a,m])=>'<text x="'+x+'" y="'+y+'" class="'+(m?'pelagos':'landLabel')+'">'+a+'</text>').join('')+'</g>'+
 '<g class="legs" fill="none" stroke-linecap="round">'+seaLegs.map((d,i)=>{const near=sel>0?Math.min(sel,11)-1===i:i===0;return (!near&&mapMode==='leg')||mapMode==='none'?'':'<path d="'+d+'" stroke="#072c34" stroke-width="5" opacity=".54"/><path d="'+d+'" stroke="'+(near?'#fff5b9':st.done[i]?'#82e5bd':'#f4af59')+'" stroke-dasharray="'+(near?'10 6':'5 7')+'" stroke-width="'+(near?4:2.6)+'"/>'}).join('')+'</g>'+
 '<g transform="translate(1012 607)" fill="#f3ce83" text-anchor="middle"><circle r="33" fill="none" stroke="currentColor"/><path d="M0-46 6-7 40 0 6 6 0 39 -6 6 -40 0 -6-7Z"/><path fill="#183c3d" d="M0-40 0 0 6-6ZM36 0 0 0 6 6ZM0 36 0 0 -6 6ZM-36 0 0 0 -6-6Z"/><text y="-52" font-weight="700">N</text></g>'+portsSVG+'</svg>'
}
function portPanel(i){
 const g=levels[i],p=ports[i]
 return '<div class="portTitle">'+titleBar('<span class="over">Etapa '+num(i)+' / 15</span>','<div class="flex">'+ib('port:'+((i+14)%15),'Escala anterior','ChevronLeft')+ib('port:'+((i+1)%15),'Escala siguiente','ChevronRight')+'</div>')+
 '<h3>'+p[0]+'</h3><b>'+p[1]+'</b><small>'+portInfo(i)+' · Canto '+g.ref+'</small></div><p>'+p[2]+'</p>'+
 (i>=11?'<div class="flex portsEnd">'+levels.slice(11).map((l,k)=>btn('port:'+(k+11),k+12+' · '+l.place,'','chip','aria-pressed="'+(k+11===i)+'"')).join('')+'</div>':'')+
 '<div class="portActions">'+btn(page==='etapa'&&st.idx===i?'readHere':'stage:'+i,(page==='etapa'&&st.idx===i?'Ir a la lectura':completed(i)?'Repasar etapa':'Entrar en la etapa')+icon('ArrowRight'),'', 'btn gold')+btn('stageMitos:'+i,'Personajes','Amphora','subtle')+'</div>'
}
function compass(){
 mapIndex=page==='etapa'||st.started&&!completed(st.idx)?st.idx:next();zoomMap=1;mapMode='all'
 return '<div class="atlas"><div class="chartTools">'+
 '<div class="flex">'+ib('zoom:down','Alejar mapa','Minus')+btn('zoom:fit','Vista general','Map','subtle')+ib('zoom:up','Acercar mapa','Plus')+'</div><select aria-label="Mostrar recorrido" id="legMode"><option value="all">Todo el viaje</option><option value="leg">Tramo seleccionado</option><option value="none">Solo lugares</option></select>'+btn('bigChart','Ampliar','Maximize','subtle','aria-pressed="false"')+'</div>'+
 '<div class="marineGrid"><div class="seaPan" tabindex="0" aria-label="Mapa del Mediterráneo. Usa el zoom y desplázate para explorar."><div class="chartArt">'+chartDrawing(mapIndex)+'</div></div><div class="portInfo" aria-live="polite">'+portPanel(mapIndex)+'</div></div>'+
 '<div class="atlasNote"><span>'+icon('MapPin',16)+' Los puntos marcan lugares reales. La travesía es una interpretación del poema. Las líneas indican el orden de los episodios.</span>'+link('https://www.naturalearthdata.com/','Natural Earth')+'</div></div>'
}
function mapView(which){
 const panel=$('.seaPan'),art=$('.chartArt')
 if(!panel||!art)return
 if(which==='fit')zoomMap=1
 if(which==='up')zoomMap=Math.min(4,zoomMap*1.5)
 if(which==='down')zoomMap=Math.max(1,zoomMap/1.5)
 art.style.width=zoomMap*100+'%'
 const p=ports[Math.min(mapIndex,11)]
 panel.scrollLeft=art.offsetWidth*p[5]/1100-panel.clientWidth/2
 panel.scrollTop=art.offsetHeight*p[6]/714-panel.clientHeight/2
}
function drawPort(i,focus){
 if(!ports[i])return
 mapIndex=i;$('.chartArt').innerHTML=chartDrawing(i)
 $('.portInfo').innerHTML=portPanel(i);mapView()
 if(focus?.classList.contains('pin'))$('[data-a="port:'+Math.min(i,11)+'"]',main)?.focus({preventScroll:true})
 else if(focus?.getAttribute('aria-label'))$$('.portTitle button').find(b=>b.getAttribute('aria-label')===focus.getAttribute('aria-label'))?.focus({preventScroll:true})
}
function route(){
 return '<section class="frame inner">'+titleBar('<h1>De Troya a Ítaca</h1>','<span class="count">'+icon('KeyRound')+count()+' de 15 cerrojos abiertos</span>')+
 '<p>Pulsa una escala en el mapa para situar el episodio y entrar. Las cuatro últimas etapas transcurren en Ítaca.</p>'+(count()===n?btn('go:final','Abrir la puerta','KeyRound'):'')+
 compass()+'<h2 class="ttlSteps">Las quince etapas</h2><div class="routeList">'+levels.map((g,i)=>'<button data-a="stage:'+i+'" class="tile '+(st.done[i]?'complete':'')+'">'+icon(g.icon,26)+'<span><small>'+num(i)+' · '+g.place+'</small><b>'+g.title+'</b><small>'+(completed(i)?'Completada · Letra '+locks[i].sign:g.topic)+'</small></span>'+icon(completed(i)?'CircleCheck':'ChevronRight')+'</button>').join('')+'</div></section>'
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
 '<div class="audiobox"><div class="flex">'+btn('play',allText?'Escuchar todo':'Escuchar frase','Play','btn','id="play"')+ib('stop','Detener','Square')+'<label class="inline"><input id="loop" type="checkbox"> Repetir</label><select aria-label="Velocidad de lectura" id="speed">'+[.65,.8,1,1.15].map(t=>'<option value="'+t+'" '+(st.speed===t?'selected':'')+'>'+String(t).replace('.',',')+'×</option>').join('')+'</select><a class="ib" href="audio/'+clip+'.mp3?v=atlas2" title="Descargar lectura completa en MP3" aria-label="Descargar lectura completa en MP3" download>'+icon('Download')+'</a></div>'+
 (es?'<label id="voiceSelector" hidden>Voz española <select id="native"></select><small>Las voces locales resaltan frases. La barra y la descarga corresponden al audio incluido.</small></label>':'')+'<div class="track"><input id="scrub" aria-label="Posición en el pasaje completo" type="range" min="0" max="1000" value="0"><span id="elapsed">0:00</span></div><small>Voz neuronal · '+(es?'Diego · Español':'Carmen · Griego antiguo · '+btn('book:0','Guía de pronunciación','','bare'))+'</small></div>'+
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
 enhanceTables()
 fillVoices();const scrub=$('#scrub');if(!scrub)return
 scrub.onchange=async()=>{
   const fraction=Number(scrub.value)/1000,key=st.lang+(st.idx+1),timing=TIEMPOS[key],i=st.idx,lang=st.lang
   primeSound()
   const ticket=playToken, track=await loadReading(key)
   if(ticket!==playToken)return
   let a=audio||new Audio(track)
   const seek=()=>{if(page!=='etapa'||st.idx!==i||tab!=='leer'||lang!==st.lang||!Number.isFinite(a.duration))return
     const ms=Math.min(fraction,.999)*a.duration*1000
     if(!allText){allText=true;refreshReader()}
     hear(i,0,lang,true,ms)
   }
   if(a.readyState>=1)seek();else {a.onloadedmetadata=seek;a.onerror=async()=>{try{a=await readBuffer(key,track);if(ticket===playToken)seek()}catch{if(ticket===playToken)notify('No se pudo abrir la lectura.')}}}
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
 return '<section class="frame inner stage">'+titleBar(btn('go:ruta','Todas las etapas','ChevronLeft','subtle'),'<div class="flex">'+btn('film','Película','CirclePlay','subtle')+btn('print:sheet','Ficha de aula','Printer','subtle')+'</div>')+
 '<details class="stageMap" open><summary>'+icon('Map')+' Mapa del viaje · '+g.place+'</summary>'+compass()+'</details>'+ 
 '<div class="stageBanner"><div><div class="over">Etapa '+num(i)+' / 15 · '+g.place+'</div><h1>'+g.title+'</h1><p>'+g.intro+'</p></div><div class="medal">'+icon(g.icon,61)+'</div></div>'+
 '<div class="sectionNav">'+navStage('leer','Lectura','Headphones')+navStage('reto','Pruebas · '+st.answers[i]+'/3','KeyRound')+navStage('nota','Cuaderno','NotebookPen')+'</div>'+
 '<div class="columns"><div id="stageContent">'+(tab==='leer'?reading():tab==='reto'?challenge():journal(i))+'</div>'+
 '<aside><div class="panel athena"><div class="flex"><img src="lechuza.svg" width="32" height="32" alt=""><h3>Consejo de Atenea</h3></div><p>'+g.athena+'</p>'+btn('focus','Ver la explicación','Lightbulb','btn glass')+'</div>'+
 '<div class="panel more"><div class="over">Para investigar</div><h3>'+g.topic+'</h3>'+btn('related','Consultar la biblioteca','Library','subtle')+btn('stagelex','Vocabulario del pasaje','Languages','subtle')+btn('stageMitos:'+i,'Monstruos y personajes','Amphora','subtle')+btn('go:cultura','Contexto cultural','Landmark','subtle')+'<hr><small>Adaptación escolar · Canto '+g.ref+'</small>'+link(playlist(i),'Leer el canto original')+'</div>'+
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
 return '<div class="sectionNav bookTabs">'+[['biblioteca','Guía','Library'],['monstruos','Monstruos y divinidades','Amphora'],['cultura','Cultura','Landmark'],['lexico','Analizador','Languages'],['taller','Taller','Wrench']].map(([a,b,c])=>btn('go:'+a,b,c,'sectionBtn','aria-pressed="'+((page==='biblioteca'&&guide[bookIndex].tag==='Cultura'?'cultura':page)===a)+'"')).join('')+'</div>'
}
function backTo(){return st.started?btn('go:etapa','Volver a '+current().place,'ArrowLeft','subtle'):btn('go:ruta','Mapa de etapas','Map','subtle')}
function sampleSounds(){
 const sounds=[['ει','δεινὸν'],['ου','τοῦ'],['υ','ξύλον'],['η','ἦλθεν'],['ω','Κύκλωψ'],['ζ','Ζεφύρου'],['γγ','ἐγγὺς'],['aspiración','Ἑρμοῦ'],['iota suscrita','τῷ'],['θ','θάλατταν'],['χ','Ἀχαιοὶ'],['ψ','ψυχὴν']]
 return '<h3>Escucha y repite</h3><p>Pulsa una palabra para oírla en griego antiguo. Compara los diptongos de <span lang="grc">δεινὸν</span> y <span lang="grc">τοῦ</span>. ¿En cuál oyes una sola vocal?</p><div class="flex">'+sounds.map(([label,w])=>{
   const item=corpus.find(o=>o.w[0]===w)
   return item?btn('isolate:'+item.key,'<span lang="grc">'+w+'</span> · '+label,'Volume2','chip'):''
 }).join('')+'</div><hr>'
}
const myth=window.MITOS
const cultureIndex=guide.findIndex(f=>f.tag==='Cultura')
let subFilter='',myFilter='Todos',myQuery='',myStage=-1
const badges=['Monstruos','Divinidades','Otros seres']
const medallion=i=>'<span class="seal" aria-hidden="true" style="background-position:'+([1.51,25.61,49.94,74.13,98.61][i%5])+'% '+([1.3,25.7,50,74.1,98.5][Math.floor(i/5)])+'%"></span>'
const categoryName=tag=>tag==='Otros seres'?'Héroes, pueblos y otros seres':tag
const jumpStages=numbers=>'<div class="flex">'+numbers.map(n=>btn('stage:'+(n-1),pad(n)+' · '+levels[n-1].place,'','chip')).join('')+'</div>'
const lightbox=(i)=>{
 const f=myth[i]
 const book=f.ref.split(',')[0].trim()
 const x='I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI XXII XXIII XXIV'.split(' ').indexOf(book)+1
 const list=myMatches(),pos=list.indexOf(i)
 const nav=pos>=0&&list.length>1?titleBar(btn('myth:'+list[(pos+list.length-1)%list.length],'Anterior','ChevronLeft','subtle'),btn('myth:'+list[(pos+1)%list.length],'Siguiente '+icon('ChevronRight'),'','subtle')):''
 showModal(f.name,'<div class="faceTitle">'+medallion(i)+'<div><div class="over">'+categoryName(f.type)+'</div><div class="flex"><span class="greek" lang="grc">'+f.gr+'</span>'+ib('sayName:'+i,'Oír '+f.name+' en griego antiguo','Volume2')+'</div><small>Odisea · '+f.ref+'</small></div></div><h3>'+f.trait+'</h3><p>'+f.story+'</p><p class="keyFact">'+f.meaning+'</p><details><summary>'+f.question+'</summary><p>'+f.answer+'</p></details>'+link('https://homer.johnhboyer.com/odyssey/book/'+x+'/','Leer el canto '+book+' en griego')+'<h3>En la travesía</h3>'+jumpStages(f.stages)+'<hr>'+nav,'mythModal',stopVoice)
 dialog.scrollTop=0
}
function myMatches(){
 const q=norm(myQuery)
 return myth.flatMap((f,i)=> (myFilter==='Todos'||f.type===myFilter)&&(myStage<0||f.stages.includes(myStage+1))&&norm([f.name,f.gr,f.trait,f.story,f.meaning,f.question,f.answer].join(' ')).includes(q)?[i]:[])
}
function mythCards(){
 const ids=myMatches()
 $('#myTotal').textContent=ids.length+' de '+myth.length
 $('#cabinet').innerHTML=ids.map(i=>{const f=myth[i];return '<button class="portrait" data-a="myth:'+i+'">'+medallion(i)+'<span><small>'+f.ref.split(',')[0]+' · '+(f.type==='Otros seres'?'Personajes':f.type)+'</small><b>'+f.name+'</b><span lang="grc">'+f.gr+'</span><span class="storyLine">'+f.trait+'</span></span>'+icon('ChevronRight')+'</button>'}).join('')||'<p>No hay resultados para estos filtros. '+btn('allMitos','Ver toda la galería','','bare')+'</p>'
}
function pantheon(){
 return '<section class="frame inner">'+titleBar('<h1>Monstruos y divinidades</h1>',backTo())+resources()+
 '<div class="flex between"><p>Abre cada medallón para escuchar el nombre griego y descubrir qué sucede en el poema.</p>'+btn('print:myths','Imprimir galería','Printer','subtle')+'</div>'+
 '<div class="myControls"><div class="flex">'+['Todos',...badges].map(v=>btn('myFilter:'+v,categoryName(v),'','chip','aria-pressed="'+(v===myFilter)+'"')).join('')+'</div>'+
 '<div class="flex"><input type="search" id="myQuery" aria-label="Buscar en la galería" placeholder="Polifemo, Ἀθήνη…" value="'+esc(myQuery)+'"><select id="myStage" aria-label="Filtrar por etapa"><option value="-1">Todas las etapas</option>'+levels.map((f,i)=>'<option value="'+i+'" '+(i===myStage?'selected':'')+'>'+num(i)+' · '+f.place+'</option>').join('')+'</select><small aria-live="polite" id="myTotal"></small></div></div><div id="cabinet"></div><p class="sourceLine">Los medallones son símbolos de los episodios. '+link('https://www.metmuseum.org/exhibitions/listings/2018/dangerous-beauty/exhibition-gallery','Las Sirenas en el arte antiguo · The Met')+'</p></section>'
}
const contentsIndex=guide.map(v=>norm(v.tag+' '+v.title+' '+v.html.replace(/<[^>]*>/g,'')))
const chapterTopics=['Todo','Lengua','Gramática','Verbos','Sintaxis','Literatura','Cultura']
function library(){
 const b=guide[bookIndex],culture=b.tag==='Cultura',parts=b.html.split('<h3>').slice(1).map(s=>s.split('</h3>')[0])
 const toc=parts.length<2?'':'<details class="contents"><summary>En esta ficha · '+parts.length+' apartados</summary>'+parts.map((h,k)=>btn('jump:'+k,h,'ArrowDown','subtle')).join('')+'</details>'
 const keys=[...new Set(b.html.match(/[\u0370-\u03ff\u1f00-\u1fff]+/gu)||[])].filter(w=>window.PALABRAS[w]&&w.length>2).sort((a,b)=>b.length-a.length).slice(0,7)
 const speech=bookIndex!==0&&keys.length?'<hr><h3>Vocabulario para escuchar</h3><div class="flex">'+keys.map(w=>btn('sample:'+w,'<span lang="grc">'+w+'</span>','Volume2','chip')).join('')+'</div>':''
 return '<section class="frame inner archives"><div class="libHead"><div class="over">La Odisea · Guía de estudio</div><h1>Biblioteca</h1><p>'+guide.length+' fichas de lengua, literatura y cultura griega</p><div class="flex">'+btn('go:monstruos','Monstruos y divinidades','Amphora','btn gold')+btn('go:cultura','Cultura','Landmark','btn glass')+'</div></div>'+resources()+
 '<div class="libraryGrid"><aside class="panel bookmenu" id="indexGuide"><label for="bkfind">Buscar en la guía</label><input id="bkfind" type="search" value="'+esc(bookSearch)+'" placeholder="Aoristo, Penélope…"><select id="topics" aria-label="Filtrar fichas por tema">'+chapterTopics.map((t,i)=>'<option value="'+(i?t:'')+'" '+((subFilter||'Todo')===t?'selected':'')+'>'+(i?t:'Todos los temas')+'</option>').join('')+'</select><div id="bookList"></div></aside>'+
 '<article class="panel paper" id="guidePage">'+titleBar('<div class="over">'+b.tag+' · Ficha '+num(bookIndex)+'</div>','<div class="flex">'+ib('indexGuide','Volver al índice','List')+ib('print:book','Imprimir ficha','Printer')+'</div>')+'<h2>'+b.title+'</h2>'+toc+(bookIndex===0?sampleSounds():'')+'<div class="lesson">'+b.html+'</div>'+speech+'<hr><h3>Practica con un pasaje</h3>'+jumpStages(b.stages)+
 '<hr>'+titleBar(bookIndex?btn('book:'+(bookIndex-1),'Ficha anterior','ChevronLeft','subtle'):'<span></span>',bookIndex<guide.length-1?btn('book:'+(bookIndex+1),'Ficha siguiente '+icon('ChevronRight'),'','subtle'):btn('indexGuide','Índice','List','subtle'))+
 '</article></div><div class="flex between">'+backTo()+btn('go:monstruos','Monstruos y divinidades','Amphora','subtle')+'</div></section>'
}
function bookRows(){
 const q=norm(bookSearch),list=$('#bookList')
 list.innerHTML=chapterTopics.slice(1).map(tag=>{
  if(subFilter&&subFilter!==tag)return ''
  const set=guide.map((f,j)=>f.tag===tag&&contentsIndex[j].includes(q)?btn('book:'+j,'<small>'+num(j)+'</small>'+f.title,'','chapter','aria-pressed="'+(bookIndex===j)+'"'):'').join('')
  return set?'<div class="topicName">'+tag+'</div>'+set:''
 }).join('')||'<p>Sin coincidencias. '+btn('allBooks','Ver todo','','bare')+'</p>'
 const row=$('.chapter[aria-pressed="true"]',list)
 if(row&&row.offsetTop>list.clientHeight)list.scrollTop=row.offsetTop-list.clientHeight*.35
}
function enhanceTables(){
 $$('.lesson .scroll,.reader .scroll').forEach((scroll,k)=>{
  if(scroll.dataset.ready)return
  scroll.dataset.ready='true'
  const table=$('table',scroll),cols=$$('thead th',table)
  const isFlex=/^(Caso|Persona|Tiempo|Modo|Número|Forma verbal|Género|Voz)/i.test(cols[0].textContent)
  if(isFlex)table.classList.add('forms')
  const h=scroll.previousElementSibling
  const label=h?.matches('h3')?h.textContent:'Cuadro '+(k+1)
  scroll.setAttribute('role','region');scroll.setAttribute('aria-label',label);scroll.tabIndex=0
  const box=document.createElement('div')
  box.className='tableBox'
  scroll.before(box)
  box.innerHTML='<div class="tableTools"><span>'+icon('Table2',17)+' '+(k+1)+'</span>'+(table.querySelector('.ending')?'<span class="morpheme"><b>Tema</b> + <b>terminación</b></span>':'')+btn('mask','Practicar','Eye','subtle')+btn('cards','Tarjetas','LayoutGrid','subtle')+ib('enlarge','Ampliar cuadro','Maximize')+'</div>'
  box.append(scroll)
  const cells=$$('tbody td',table)
  cells.forEach(td=>{
   const label=cols[td.cellIndex].textContent
   td.setAttribute('data-heading',label)
   if(!td.querySelector('span')&&/^[\u0370-\u03ff\u1f00-\u1fff \-,()/·.]+$/u.test(td.textContent))td.classList.add('greekCell')
   const val=document.createElement('span');val.className='cellValue';while(td.firstChild)val.append(td.firstChild);td.append(val)
  })
  if(window.matchMedia?.('(max-width:640px)').matches&&cols.length>=4)toggleCards(box,true)
 })
}
function maskTable(box,on){
 box.classList.toggle('practice',on)
 const b=$('[data-a="mask"]',box)
 b.setAttribute('aria-pressed',String(on));b.innerHTML=icon('Eye')+(on?'Mostrar todo':'Practicar')
 for(const td of $$('tbody td',box)){
  if(on){
   const wrap=document.createElement('span');wrap.className='maskedValue';wrap.hidden=true
   while(td.firstChild)wrap.append(td.firstChild)
   td.append(wrap)
   const t='Descubrir '+td.dataset.heading+' · '+td.parentElement.cells[0].textContent
   td.insertAdjacentHTML('beforeend',btn('showCell','<span class="sr">'+esc(t)+'</span>?','','mystery'))
  }else{
   const wrap=$('.maskedValue',td)
   $('.mystery',td)?.remove()
   if(wrap)wrap.replaceWith(...wrap.childNodes)
  }
 }
}
function toggleCards(box,on){
 box.classList.toggle('isCards',on)
 const b=$('[data-a="cards"]',box)
 b.setAttribute('aria-pressed',String(on));b.innerHTML=icon(on?'Table2':'LayoutGrid')+(on?'Cuadro':'Tarjetas')
}
function enlargeTable(box){
 const clone=box.cloneNode(true)
 if(clone.classList.contains('practice'))maskTable(clone,false)
 $('[data-a="enlarge"]',clone).remove()
 const title=box.previousElementSibling?.matches('h3')?box.previousElementSibling.textContent:'Cuadro de consulta'
 showModal(esc(title),clone.outerHTML,'bigTable')
}
function openBook(j,keep=false){
 if(!guide[j])return
 if(!contentsIndex[j].includes(norm(bookSearch)))bookSearch=''
 bookIndex=j
 if(subFilter!==guide[j].tag||page!=='biblioteca'){subFilter='';bookSearch=''}
 go('biblioteca',keep)
 $('#guidePage')?.scrollIntoView?.({block:'start'})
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
 if(kind==='book')html+='<h1>'+guide[bookIndex].title+'</h1>'+guide[bookIndex].html.replaceAll('<details>','<details open>')
 if(kind==='myths')html+='<h1>Monstruos y divinidades</h1>'+myMatches().map(k=>{const f=myth[k];return '<section><h2>'+f.name+' · '+f.gr+'</h2><b>Odisea · '+f.ref+'</b><p>'+f.story+'</p><p>'+f.meaning+'</p><p><strong>'+f.question+'</strong></p><p>'+f.answer+'</p></section>'}).join('')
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
 case 'go':
  if(b==='biblioteca'){subFilter=bookSearch='';bookIndex=0}
  if(b==='monstruos'){myQuery='';myFilter='Todos';myStage=-1}
  return go(b)
 case 'readHere':$('.atlas').classList.remove('expanded');return setTab('leer')
 case 'port':return drawPort(j,el)
 case 'zoom':return mapView(b)
 case 'bigChart':{
  const open=$('.atlas').classList.toggle('expanded')
  el.setAttribute('aria-pressed',String(open));el.innerHTML=icon('Maximize')+(open?'Reducir':'Ampliar')
  mapView();if(!open)$('.atlas').scrollIntoView?.({block:'nearest'});return
 }
 case 'myth':return lightbox(j)
 case 'myFilter':
  myFilter=b;$$('.myControls .chip').forEach(t=>t.setAttribute('aria-pressed',String(t===el)));return mythCards()
 case 'allMitos':myQuery='';myFilter='Todos';myStage=-1;return go('monstruos')
 case 'stageMitos':myQuery='';myFilter='Todos';myStage=j;return go('monstruos')
 case 'sayName':return solo(myth[j].gr)
 case 'sample':return solo(b)
 case 'allBooks':bookSearch=subFilter='';$('#topics').value='';$('#bkfind').value='';return bookRows()
 case 'indexGuide':$('#indexGuide').scrollIntoView?.({block:'start'});return $('#bkfind').focus({preventScroll:true})
 case 'jump':return $$('.lesson h3')[j]?.scrollIntoView?.({block:'start'})
 case 'mask':{const box=el.closest('.tableBox');return maskTable(box,!box.classList.contains('practice'))}
 case 'cards':{const box=el.closest('.tableBox');return toggleCards(box,!box.classList.contains('isCards'))}
 case 'enlarge':return enlargeTable(el.closest('.tableBox'))
 case 'showCell':{
  const cell=el.parentElement;$('.maskedValue',cell).hidden=false;el.remove();cell.tabIndex=-1;cell.focus({preventScroll:true});return
 }
 case 'about':return about()
 case 'help':return settings()
 case 'film':return showFilm()
 case 'close':return closeModal()
 case 'size':st.large=!st.large;save();header();if(dialog.open)closeModal();return notify(st.large?'Texto ampliado':'Tamaño normal')
 case 'stage':return openStage(j)
 case 'tab':return setTab(b)
 case 'focus':return showModal(current().topic,'<p>'+current().focus+'</p>'+btn('related','Consultar la biblioteca','Library'))
 case 'related':subFilter='';bookIndex=[2,8,17,7,5,9,12,11,13,11,10,6,10,11,9][i];bookSearch='';return go('biblioteca')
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
  if(!audio||!playing)return hear(i,allText?0:sentence,st.lang,allText)
  if(audio.paused){const resumed=audio;audio.play().then(()=>{if(audio===resumed){updateMedia();startSync()}}).catch(()=>notify('Vuelve a iniciar la lectura.'))}
  else {audio.pause();clearSync();updateMedia()}return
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
 case 'book':return openBook(j)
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
 case 'print':if(b==='myths'&&!myMatches().length)return notify('Selecciona al menos un personaje con los filtros.');if(b==='sheet')return fileChooser(c==null?i:Number(c));return printDoc(b)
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
  case 'myQuery':myQuery=v;mythCards();break
  case 'abacus':abacus();break
 }
})
document.addEventListener('change',e=>{
 switch(e.target.id){
 case 'native':stopVoice();nativeVoice=e.target.value;break
 case 'legMode':mapMode=e.target.value;drawPort(mapIndex);break
 case 'myStage':myStage=Number(e.target.value);mythCards();break
 case 'topics':subFilter=e.target.value;bookRows();break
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
const routeHash=()=>{const p=location.hash.slice(1)
 if(/^ficha-[0-9]+$/.test(p)&&guide[Number(p.slice(6))-1]){bookIndex=Number(p.slice(6))-1;subFilter=bookSearch='';return 'biblioteca'}
 if(p==='biblioteca'){bookIndex=0;bookSearch=subFilter=''}
 return ['inicio','ruta','monstruos','cultura','juegos','biblioteca','lexico','etapa','final','cuaderno','taller'].includes(p)?p:'inicio'}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&$('.atlas.expanded'))$('[data-a="bigChart"]')?.click()})
window.addEventListener('popstate',()=>go(routeHash(),true))
window.addEventListener('pagehide',stopVoice)
go(routeHash(),true)
if(!cacheOK)notify('Guarda una copia en Cuaderno antes de salir de este dispositivo.')
})();

