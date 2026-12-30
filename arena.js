/* Práctica libre de La Odisea. Ningún ejercicio modifica el progreso de la aventura. */
(function(){
'use strict';
const css = `
#arena{scroll-margin-top:6rem;color:var(--ink);font-size:1rem;line-height:1.55;min-width:0;overflow-wrap:anywhere}
#arena *{box-sizing:border-box}
#arena button,#arena select{font:inherit;line-height:1.3;min-height:44px;white-space:normal;cursor:pointer}
#arena button:disabled{cursor:default}
#arena :focus-visible{outline:3px solid var(--clay);outline-offset:3px}
#arena button:focus-visible{position:relative;z-index:2}
#arena h2,#arena h3,#arena p{margin:0}
#arena h2{font:700 clamp(1.5rem,4vw,2.1rem)/1.14 var(--serif)}
#arena [lang="grc"]{font-family:var(--serif);font-size:1.35rem;line-height:1.7;letter-spacing:normal}
#arena .ar-sub{font-size:.95rem;color:#355555}
#arena .ar-tools,#arena .ar-actions,#arena .ar-line{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}
#arena .ar-tools{justify-content:space-between;gap:1rem;padding:0 0 1rem;margin-bottom:1.15rem;border-bottom:1px solid var(--line)}
#arena .ar-tools label{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap;font-weight:650;max-width:100%}
#arena select{color:var(--ink);border:1px solid var(--line);border-radius:.5rem;background:var(--paper);max-width:100%;padding:.55rem .8rem}
#arena .ar-actions{margin-top:1rem}
#arena .ar-shelf{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:1rem}
#arena .ar-box,#arena .ar-card{border:1px solid var(--line);background:var(--paper);padding:clamp(1rem,3vw,1.8rem);min-width:0;border-radius:1rem}
#arena .ar-box{display:grid;gap:1.1rem;grid-template-columns:minmax(0,1fr)}
#arena .ar-card{display:flex;flex-direction:column;justify-content:flex-start;align-items:flex-start;color:inherit;text-align:left;gap:.45rem;transition:box-shadow .15s,background .15s,border-color .15s}
#arena .ar-card:hover,#arena .ar-card:focus-visible{box-shadow:0 6px 16px #3428150f;border-color:var(--teal);background:#fffdf6}
#arena .ar-card strong{font:700 1.48rem/1.2 var(--serif);color:var(--ink)}
#arena .ar-card span:not(.ar-art){font-size:.96rem;line-height:1.55}
#arena .ar-card b{margin-top:auto;padding-top:.45rem;font-weight:700;color:var(--clay);font-size:.9rem}
#arena .ar-art{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:#e2eee8;color:var(--teal);margin-bottom:.55rem}
#arena .ar-card:nth-child(3n+2) .ar-art{background:#fbe2d2;color:var(--clay)}
#arena .ar-card:nth-child(3n+3) .ar-art{background:#f7e6be;color:#724108}
#arena .ar-tag{font-size:.76rem;line-height:1.55;letter-spacing:.11em;text-transform:uppercase;font-weight:750;color:var(--clay)}
#arena .ar-msg{background:#fff0d4;border-left:4px solid #ab611a;padding:.85rem 1rem;border-radius:.2rem .65rem .65rem .2rem;line-height:1.55}
#arena .ar-msg.good{background:#e1f1e7;border-color:var(--teal)}
#arena .ar-msg:empty{display:none}
#arena .ar-msg strong{display:block;color:var(--ink);margin-bottom:.12rem}
#arena .ar-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.55rem}
#arena .ar-flip,#arena .ar-choice,#arena .ar-key,#arena .ar-chip{border-radius:.68rem;border:1px solid #bfb699;background:#fffdf8;color:var(--ink);padding:.6rem .8rem;font-weight:550;min-width:0;height:auto;overflow-wrap:anywhere}
#arena .ar-flip{min-height:84px;font-size:.96rem;padding:.45rem;line-height:1.25}
#arena .ar-flip.down{background:var(--ink);border-color:var(--ink);box-shadow:inset 0 0 0 4px var(--ink),inset 0 0 0 5px #f7dd953d;color:#ffe9b2;letter-spacing:.07em}
#arena .ar-flip.down.alt{background:var(--teal);border-color:var(--teal);box-shadow:inset 0 0 0 4px var(--teal),inset 0 0 0 5px #f7dd953d;color:white}
#arena .ar-flip[lang="grc"]{font-size:1.15rem}
#arena .ar-choice{display:flex;align-items:center;gap:.7rem;text-align:left;line-height:1.5;padding:.75rem}
#arena .ar-choice b{background:#eee7d7;border-radius:50%;min-width:30px;text-align:center;line-height:30px;color:var(--ink)}
#arena .ar-choices{display:grid;gap:.6rem}
#arena .ar-choice.yes,#arena .ar-key.yes,#arena .ar-flip.yes{background:#dcefe1;color:#154738;border-color:var(--teal)}
#arena .ar-choice.no,#arena .ar-key.no{background:#f8e3d8;color:#7e3622;border-color:#ad604c}
#arena :is(.ar-choice,.ar-key,.ar-chip,.ar-flip):not(:disabled):hover{background:#fbebc5;border-color:#946321;color:#372512}
#arena .ar-clue{font-size:1.2rem;line-height:1.5;font-weight:650}
#arena .ar-keyboard{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.45rem;max-width:580px}
#arena .ar-key{padding:.35rem .1rem}
#arena .ar-mask{display:flex;flex-wrap:wrap;gap:.2em}
#arena .ar-mask span{width:1.12em;border-bottom:2px solid #988460;font:700 clamp(1.35rem,4vw,2rem)/1.65 var(--serif);text-align:center;min-height:1.75em}
#arena .ar-tray{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;padding:1rem;border-radius:.7rem;border:1px dashed #aa9d82;min-height:5.5rem;background:#f4eedf}
#arena .ar-chip{padding:.3rem .6rem}
#arena .ar-chip:disabled{background:transparent;color:#7d7969;text-decoration:line-through;border-color:var(--line)}
#arena .ar-cloze{padding:1rem;background:#f7f0dc;border-radius:.6rem}
#arena .ar-cloze mark{background:var(--gold);color:var(--ink);padding:0 .45rem;border-radius:.24rem}
#arena .ar-stat{font-variant-numeric:tabular-nums;font-weight:bold;color:var(--teal)}
#arena .ar-box > *{min-width:0}
#arena .ar-box .ar-actions{margin-top:0}
#arena .ar-timer{display:flex;align-items:center;flex-wrap:wrap;gap:.7rem}
#arena .ar-check{display:flex;align-items:center;gap:.55rem}
#arena .ar-check input{width:1.15rem;height:1.15rem;accent-color:var(--teal)}
#arena [hidden]{display:none!important}
@media(max-width:600px){
 #arena .ar-keyboard{grid-template-columns:repeat(6,minmax(0,1fr))}
 #arena .ar-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem}
 #arena .ar-flip{padding:.2rem;font-size:.85rem;min-height:77px}
 #arena .ar-flip[lang="grc"]{font-size:1.06rem}
 #arena .ar-tray{padding:.6rem}
 #arena .ar-tools .btn{font-size:.93rem}
}
@media(max-width:359px){#arena .ar-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;
const games=[
 ['Parejas del ágora','Destapa una forma griega y su significado. Recuerda su posición para reunir las seis parejas.','6 parejas','M4 5h11v14H4z M9 5V2h11v14h-5 M6 13l3-6 3 6 M7 11h4'],
 ['La palabra oculta','Reconstruye una forma griega letra a letra. La traducción y el análisis te sirven de pista.','6 vidas','M3 19h18M5 17l7-14 7 14M8 12h8'],
 ['El papiro roto','Devuelve las palabras al orden exacto del pasaje. Empieza por reconocer el verbo y sus complementos.','3 fragmentos','M5 4h15a2 2 0 0 1 0 4h-2M5 4a2 2 0 0 0-2 2v12 M18 6v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2h10v2a2 2 0 0 0 2 2 M7 8h7 M7 12h5'],
 ['El desafío de Atenea','Pon a prueba tu comprensión, morfología y sintaxis. Puedes jugar con reloj o sin límite de tiempo.','Trivial','M4 6l3 2 5-2 5 2 3-2-1 10-7 6-7-6z M8 10a2 2 0 1 0 .01 0M16 10a2 2 0 1 0 .01 0M11 15l1 2 1-2'],
 ['El eco de las sirenas','Escucha un fragmento en griego y busca su traducción. Puedes repetir la lectura o consultar la transcripción.','Comprensión oral','M3 10v4M7 6v12M11 3v18M15 7v10M19 5v14M23 10v4'],
 ['El hueco del escriba','Lee el pasaje incompleto y utiliza el lema y el análisis para recuperar la forma que falta.','5 palabras','m4 16 12-12 4 4L8 20l-5 1z M13 7l4 4 M7 16l2 2 M13 20h8']
];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const greek=v=>'<span lang="grc">'+esc(v)+'</span>';
const clean=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ς/g,'σ').trim();
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const distinct=(a,key)=>{const seen=new Set();return a.filter(v=>{const k=key(v);if(seen.has(k))return false;seen.add(k);return true})};
const btn=(a,t,c='quiet',extra='')=>'<button type="button" class="btn '+c+'" data-ar="'+a+'" '+extra+'>'+t+'</button>';
const act=html=>'<div class="ar-actions">'+html+'</div>';
const explain=(heading,text='',ok=false)=>'<div role="status" class="ar-msg'+(ok?' good':'')+'"><strong>'+heading+'</strong>'+text+'</div>';
const phrase=p=>p.words.map(w=>w[0]).join(' ')+'.';
window.abrirJuegos=function(root,levels,actual,notify,hear,stopVoice){
 let mode=-1, scope=levels[actual]?actual:-1, pool,words,parts,rounds,k,score,G,timer,clock=false,closed=false;
 const q=sel=>root.querySelector(sel);
 function stop(){clearInterval(timer);timer=null;if(G?.audio)stopVoice?.()}
 function put(html,focus){
   const keep=root.ownerDocument.activeElement?.dataset?.ar;
   root.innerHTML='<style>'+css+'</style>'+html;
   const dest=focus==='top'?q('h2'):q('[data-ar="'+(focus||keep||'none').replace(/[^a-z0-9:-]/g,'')+'"]:not(:disabled)');
   if(dest){dest.focus({preventScroll:focus!=='top'});if(focus==='top')root.scrollIntoView?.({block:'start',behavior:'instant'})}
   else if(keep)q('.ar-box button:not(:disabled)')?.focus({preventScroll:true})
 }
 function home(){
   stop();mode=-1;G=null;
   const options=levels.map((l,i)=>'<option value="'+i+'"'+(i===scope?' selected':'')+'>'+l.id+' · '+esc(l.title.replace(/^\d+\.\s*/,''))+'</option>').join('');
   put('<div class="ar-tools"><label>Practicar con <select aria-label="Contenido de los juegos" data-ar="scope"><option value="-1"'+(scope===-1?' selected':'')+'>Todo el viaje</option>'+options+'</select></label><p class="ar-sub">Entrena sin cambiar el progreso de la aventura.</p></div><div class="ar-shelf">'+games.map(([title,sub,n,path],i)=>'<button type="button" class="ar-card" data-ar="game:'+i+'"><span class="ar-art"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg></span><strong>'+title+'</strong><span>'+sub+'</span><b>'+n+' &nbsp; →</b></button>').join('')+'</div>')
 }
 function panel(body,stat='',focus){
   put('<div class="ar-tools">'+btn('home','← Juegos')+'<span class="ar-sub">'+(scope<0?'Todo el viaje':'Etapa '+(scope+1)+' · '+esc(levels[scope].title.replace(/^\d+\.\s*/,'')))+'</span>'+btn('restart','Nueva partida')+'</div><section class="ar-box"><div class="ar-line"><h2 tabindex="-1">'+games[mode][0]+'</h2><span class="ar-stat">'+stat+'</span></div>'+body+'</section>',focus)
 }
 function init(i){
   stop();mode=i;k=score=0;
   pool=levels.map((l,i)=>({...l,i})).filter(l=>scope<0||l.i===scope);
   parts=pool.flatMap(l=>l.parts.map((p,j)=>({...p,j,i:l.i})));
   words=parts.flatMap(p=>p.words.map((w,index)=>({w,p,index}))).filter(({w})=>clean(w[0]).length>=4&&/^[α-ω]+$/u.test(clean(w[0])));
   if(i===0){
     const dict=distinct(distinct(distinct(mix(words),v=>clean(v.w[0])),v=>clean(v.w[1])),v=>clean(v.w[4])).slice(0,6);
     G={cards:mix(dict.flatMap(({w},id)=>[0,4].map(side=>({id,side,t:w[side]})))),pair:[],found:new Set(),turns:0};
     memory('top');return
   }
   if(i===1){
     let {w,p}=mix(words)[0];G={w,p,key:clean(w[0]),guesses:[],lives:6};hang('top');return
   }
   if(i===2)rounds=mix(parts).slice(0,3);
   if(i===3){
     rounds=mix(pool.flatMap(l=>l.questions.map(data=>({i:l.i,data})))).slice(0,9);
     G={ready:true};
     panel('<p>'+rounds.length+' preguntas con explicación. Cada acierto al primer intento suma un punto. Puedes volver a intentarlo después de un fallo.</p><label class="ar-check"><input data-ar="clock" type="checkbox" '+(clock?'checked':'')+'> Activar el reloj de 45 segundos por pregunta</label>'+act(btn('start','Empezar','gold')),'','top');return
   }
   if(i===4)rounds=mix(distinct(parts,p=>clean(p.es))).slice(0,5);
   if(i===5)rounds=distinct(mix(words),o=>clean(o.w[0])).slice(0,5);
   begin()
 }
 function finished(label,detail){
    stop();
    panel('<p class="ar-tag">Partida terminada</p><p class="ar-clue">'+label+'</p><p>'+detail+'</p>'+act(btn('restart','Volver a jugar','gold')+btn('home','Elegir otro juego')),'','top')
 }
 function memory(focus){
   const s=G,N=s.cards.length/2,locked=s.pair.length===2;
   let cards=s.cards.map(({id,side,t},i)=>{
      const done=s.found.has(id),open=done||s.pair.includes(i);
      return '<button type="button" data-ar="card:'+i+'" class="ar-flip '+(done?'yes':open?'':'down'+(side?' alt':''))+'" '+(open||locked?'disabled':'')+' '+(open&&side===0?'lang="grc"':'')+' aria-label="Carta '+(i+1)+' · '+(side?'Español':'Griego')+(open?' · '+esc(t):'')+(done?' · pareja resuelta':'')+'">'+(open?(done?'✓ ':'')+esc(t):(side?'ES':'GR')+' · '+(i+1))+'</button>'
   }).join('');
   const complete=s.found.size===N;
   panel('<p>Abre dos cartas. Busca la pareja en el otro idioma. Las cartas con una marca ya están resueltas.</p><div class="ar-grid">'+cards+'</div>'+
     (locked?explain('No coinciden.','Recuerda sus posiciones para el siguiente intento.')+act(btn('hide','Darles la vuelta','gold')):complete?explain('¡Tablero completo!',N+' parejas en '+s.turns+' intentos.',true)+act(btn('restart','Otra partida','gold')+btn('home','Elegir otro juego')):'<p role="status">'+(s.pair.length?'Elige la segunda carta.':s.turns?'Pareja encontrada. Busca otra.':'Elige la primera carta.')+'</p>'),
     s.found.size+'/'+N+' parejas · '+s.turns+' intentos',focus)
 }
 const alphabet='αβγδεζηθικλμνξοπρστυφχψω';
 function hang(focus){
    const s=G,w=s.w,shown=[...s.key].map(c=>s.guesses.includes(c)?c:'_');
    const won=!shown.includes('_'),ended=won||!s.lives;
    const mask=[...w[0]].map((c,j)=>'<span>'+(shown[j]!=='_'||ended?esc(c):' ')+'</span>').join('');
    const keys=[...alphabet].map((c,i)=>{
      const used=s.guesses.includes(c);
      return '<button type="button" class="ar-key '+(used?s.key.includes(c)?'yes':'no':'')+'" data-ar="letter:'+i+'" lang="grc" '+(used||ended?'disabled':'')+'>'+c+'</button>'
    }).join('');
    const bad=s.guesses.filter(c=>!s.key.includes(c)).join(' · ');
    panel('<p>Busca la forma griega que en este pasaje significa <strong>«'+esc(w[4])+'»</strong>. Cada letra incorrecta cuesta una vida.</p><div class="ar-mask" lang="grc" role="img" aria-label="'+esc((ended?w[0]:shown.join(' ')))+'">'+mask+'</div><p class="ar-sub" role="status">'+(s.guesses.length?'Letras ausentes · '+(bad||'ninguna'):'No se distinguen tildes, espíritus ni las dos grafías de sigma.')+'</p>'+
      (ended?explain(won?'¡Palabra recuperada!':'Sin vidas. La palabra era '+greek(w[0])+'.',greek(phrase(s.p))+'<br>'+esc(s.p.es)+'<br>'+esc(w[2]),won)+act(btn('restart','Otra palabra','gold')+btn('home','Elegir otro juego')):'<div class="ar-keyboard">'+keys+'</div><details '+(s.hint?'open':'')+'><summary>Pista gramatical</summary><p>'+esc(w[2])+'</p></details>'),
      s.lives+' de 6 vidas',focus)
 }
 function guess(c){
    if(mode!==1||!G.lives||!alphabet.includes(c)||G.guesses.includes(c)||[...G.key].every(v=>G.guesses.includes(v)))return;
    G.hint=q('details')?.open;G.guesses.push(c);if(!G.key.includes(c))G.lives--;hang()
 }
 function begin(){
   stop();
   if(k===rounds.length){
     finished(score+' de '+k+' aciertos sin ayuda al primer intento.',score===k?'Has resuelto toda la serie a la primera. Prueba otra etapa.':'Has repasado '+(k-score)+' de '+k+' actividades con ayudas o reintentos. Vuelve a jugar para afianzarlas.');return
   }
   const item=rounds[k];
   G={item,done:false,assisted:false,wrong:[],selected:[],hint:false};
   if(mode===2){
     G.order=mix(item.words.map((_,j)=>j));
     if(G.order.every((j,n)=>item.words[j][0]===item.words[n][0]))G.order.push(G.order.shift());
     puzzle('top');return
   }
   if(mode===3){
     const [prompt,correct,a,b,ex,hint]=item.data;
     Object.assign(G,{prompt,correct,opts:mix([correct,a,b]),ex,hintText:hint});
     if(clock){
       const end=Date.now()+45000;
       G.seconds=45;
       timer=setInterval(()=>{
         if(closed||G.done||G.assisted){clearInterval(timer);return}
         G.seconds=Math.max(0,Math.ceil((end-Date.now())/1000));
         if(q('.ar-seconds'))q('.ar-seconds').textContent=G.seconds+' s';
         if(G.seconds===0){clearInterval(timer);G.assisted=true;G.out=true;choice()}
       },250)
     }
   }
   if(mode===4){
     const rest=mix(distinct(parts.filter(p=>clean(p.es)!==clean(item.es)&&clean(phrase(p))!==clean(phrase(item))),p=>clean(p.es))).slice(0,2);
     Object.assign(G,{audio:true,correct:item.es,opts:mix([item.es,...rest.map(p=>p.es)]),prompt:'¿Qué traducción corresponde al fragmento en griego?',ex:item.note});
   }
   if(mode===5){
     const {p,w}=item;
     const other=distinct(mix(words.filter(v=>clean(v.w[0])!==clean(w[0])&&clean(v.w[1])!==clean(w[1]))),v=>clean(v.w[0])).slice(0,2);
     Object.assign(G,{correct:w[0],opts:mix([w[0],...other.map(v=>v.w[0])]),prompt:'¿Qué forma aparece en el hueco del texto?',ex:w[3]+'. '+p.note,hintText:w[2]+' · '+w[4]})
   }
   choice('top')
 }
 function stat(){return 'Ronda '+(k+1)+' de '+rounds.length+' · '+score+' puntos'}
 function advance(){return act(btn('next',k+1===rounds.length?'Ver resultado':'Siguiente →','gold'))}
 function puzzle(focus){
   const s=G,p=s.item;
   const picks=s.selected.map(i=>p.words[i][0]);
   const tray=s.selected.map((j,i)=>'<button type="button" lang="grc" class="ar-chip" data-ar="return:'+i+'" aria-label="Retirar '+esc(p.words[j][0])+' de la posición '+(i+1)+'">'+esc(p.words[j][0])+'</button>').join('');
   const options=s.order.map(j=>'<button type="button" lang="grc" class="ar-chip" data-ar="take:'+j+'" '+(s.selected.includes(j)?'disabled':'')+'>'+esc(p.words[j][0])+'</button>').join('');
   panel('<p>Reconstruye el orden de esta adaptación. En griego puede haber otras ordenaciones válidas. Pulsa una palabra para moverla o devolverla.</p><p class="ar-clue">'+esc(p.es)+'</p>'+
      (s.done?explain(s.solved?'Así aparece en el pasaje.':'¡Orden recuperado!',greek(phrase(p))+'<br>'+esc(p.note),true)+advance():
      '<div class="ar-tray" aria-live="polite">'+(tray||'<span class="ar-sub">Tu frase aparecerá aquí.</span>')+'</div><div class="ar-line">'+options+'</div>'+
      (s.comment?explain(s.comment):'')+
      act(btn('check','Comprobar','gold',picks.length===p.words.length?'':'disabled')+btn('undo','Deshacer','quiet',picks.length?'':'disabled')+btn('first','Otra vez','quiet',picks.length?'':'disabled')+btn('clue','Pista')+btn('solve','Ver solución'))),
      stat(),focus)
 }
 function testOrder(onlyHint=false){
    const s=G,p=s.item;
    let pos=0;
    while(pos<s.selected.length&&p.words[s.selected[pos]][0]===p.words[pos][0])pos++;
    if(pos===p.words.length){s.done=true;if(!s.assisted)score++}
    else{
      s.assisted=true;
      s.comment=(onlyHint?'La posición '+(pos+1)+' corresponde a '+greek(p.words[pos][0])+'.':'Revisa la posición '+(pos+1)+'. '+(pos===1?'La primera palabra está en su sitio.':pos?'Las '+pos+' palabras anteriores están en su sitio.':'Prueba otro comienzo.'))
    }
    puzzle(s.done?'next':null)
 }
 function choice(focus){
    const s=G,p=s.item;
    let html='<p class="ar-clue">'+esc(s.prompt)+'</p>';
    if(mode===3){
      html='<p class="ar-tag">Etapa '+(p.i+1)+'</p>'+html;
      if(clock&&!s.done&&!s.assisted)html+='<div class="ar-timer"><span class="ar-stat ar-seconds">'+s.seconds+' s</span>'+btn('untimed','Quitar reloj')+'</div>';
      if(s.out&&!s.done)html+=explain('Se ha acabado el tiempo.','Puedes resolver la pregunta sin límite, como repaso.')
    }
    if(mode===4){
      html+=act(btn('hear',s.heard?'↻ Escuchar otra vez':'▷ Escuchar en griego','gold')+(s.shown||s.done?'':btn('reveal','Leer transcripción')));
      if(s.shown||s.done)html+='<div class="ar-cloze">'+greek(phrase(p))+'</div>';
      else html+='<p class="ar-sub">Si no puedes usar el audio, activa la lectura escrita para jugar.</p>'
    }
    if(mode===5){
      html+='<div class="ar-cloze" lang="grc">'+p.p.words.map((w,i)=>i===p.index?'<mark>'+(s.done?esc(w[0]):'…')+'</mark>':esc(w[0])).join(' ')+'.</div><p>'+esc(p.p.es)+'</p><p>Lema · '+greek(p.w[1])+'</p>'
    }
    const blocked=mode===4&&!s.heard&&!s.shown;
    html+='<div class="ar-choices">'+s.opts.map((opt,i)=>{
       const missed=s.wrong.includes(i),right=s.done&&opt===s.correct;
       return '<button type="button" class="ar-choice '+(missed?'no':right?'yes':'')+'" data-ar="choice:'+i+'" '+(missed||s.done||blocked?'disabled':'')+'><b>'+(missed?'×':right?'✓':'ABC'[i])+'</b>'+(mode===5?greek(opt):esc(opt))+'</button>'
    }).join('')+'</div>';
    if(s.done)html+=explain(s.assisted?'¡Resuelto!':'¡Correcto! Sumas un punto.',esc(s.ex),true)+advance();
    else{
      if(s.wrong.length)html+=explain('Revisa tu elección y prueba de nuevo.');
      if(s.hintText)html+=s.hint?explain('Pista',esc(s.hintText)):act(btn('hint','Ver pista'));
    }
    panel(html,stat(),focus)
 }
 async function listen(){
   const s=G;
   s.heard=true;
   choice('hear');
   let ok=false;
   try{ok=await hear(s.item.i,s.item.j,'grc')}catch(e){notify?.('Puedes consultar el texto para resolver la ronda.')}
   if(!ok&&!closed&&s===G&&!s.done){s.shown=true;choice('hear')}
 }
 function click(e){
   const el=e.target.closest('button[data-ar]');
   if(closed||!el||!root.contains(el)||el.disabled)return;
   const [action,param]=el.dataset.ar.split(':'),j=Number(param);
   if(action==='home'){const prev=mode;home();q('[data-ar="game:'+prev+'"]')?.focus();return}
   if(action==='restart'){init(mode);return}
   if(action==='game'){init(j);return}
   const s=G;
   if(action==='start'){begin();return}
   if(action==='next'){k++;begin();return}
   if(action==='card'){
     if(s.pair.includes(j)||s.found.has(s.cards[j].id)||s.pair.length===2)return;
     s.pair.push(j);
     if(s.pair.length===2){
       s.turns++;
       if(s.cards[s.pair[0]].id===s.cards[j].id){s.found.add(s.cards[j].id);s.pair=[]}
     }
     memory(s.pair.length===2?'hide':s.found.size===s.cards.length/2?'restart':null);return
   }
   if(action==='hide'){s.pair=[];memory();return}
   if(action==='letter'){guess(alphabet[j]);return}
   if(action==='hear'){listen();return}
   if(s.done)return;
   if(mode===2){
     s.comment='';
     switch(action){
       case 'return':s.selected.splice(j,1);break;
       case 'take':if(!s.selected.includes(j))s.selected.push(j);break;
       case 'undo':s.selected.pop();break;
       case 'first':s.selected=[];break;
       case 'check':testOrder();return;
       case 'clue':testOrder(true);return;
       case 'solve':s.done=s.solved=s.assisted=true;break;
     }
     puzzle(s.done?'next':s.selected.length===s.order.length?'check':null);return
   }
   if(action==='untimed'){clearInterval(timer);clock=false;choice();return}
   if(action==='reveal'){s.shown=true;choice();return}
   if(action==='hint'){s.hint=true;s.assisted=true;clearInterval(timer);choice();return}
   if(action==='choice'){
     clearInterval(timer);
     if(s.opts[j]===s.correct){
       if(!s.assisted)score++;
       s.done=true;stop();choice('next')
     }else{
       s.wrong.push(j);s.assisted=true;choice()
     }
   }
 }
 function change(e){
   if(e.target.dataset.ar==='scope')scope=Number(e.target.value);
   if(e.target.dataset.ar==='clock')clock=e.target.checked
 }
 function key(e){
   if(mode===1&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key.length===1){
     const c=clean(e.key);
     if(c&&alphabet.includes(c)){e.preventDefault();guess(c)}
   }
 }
 root.addEventListener('change',change);
 root.addEventListener('click',click);
 root.addEventListener('keydown',key);
 home();
 return function(){
    closed=true;stop();
    root.removeEventListener('change',change);
    root.removeEventListener('click',click);
    root.removeEventListener('keydown',key)
 };
};
})();
