const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)),root=$('#root')
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const keyName='missc-christmas-1',num=x=>String(x).padStart(2,'0'),letter={Grammar:'G',Vocabulary:'V',Speaking:'S',Writing:'W',Reading:'R',Listening:'L'}
let saved={},storageOK=true,player=null
try{saved=JSON.parse(localStorage.getItem(keyName))||{};localStorage.setItem(keyName,JSON.stringify(saved))}catch{storageOK=false}
function save(){let n=location.hash.match(/^#task-(\d+)$/)?.[1];if(n&&saved[n])saved[n].stamp=Date.now();try{localStorage.setItem(keyName,JSON.stringify(saved))}catch{storageOK=false}score()}
for(let t of tasks)if(saved[t.id])copyOld(saved[t.id],t)
function state(t){return saved[t.id]??={answers:{},checks:[],draft:'',rev:3}}
const done=t=>saved[t.id]?.done, count=(list=tasks)=>list.filter(done).length
const meter=(n,total)=>'<progress max="'+total+'" value="'+n+'">'+n+'/'+total+'</progress>'
function score(){$('#score').textContent='Progreso '+count()+'/'+tasks.length}
const next=()=>routeOrder.filter(t=>saved[t.id]?.started&&(!done(t)||saved[t.id].only||(t.qs.length&&!saved[t.id].checked))).sort((a,b)=>(saved[b.id].stamp||0)-(saved[a.id].stamp||0))[0]||routeOrder.find(t=>!done(t))
function basic(title,sub){return '<a class="back" href="#home">← Volver al inicio</a><h1>'+title+'</h1><p class="lead">'+sub+'</p>'}
function tile(t){
 const s=saved[t.id],desc=t.qs.length?t.qs.length+' preguntas':t.shadow?'Con audio':'Con modelo'
 return `<a href="#task-${t.id}" class="item"><b class="badge ${t.kind}">${done(t)?'✓':letter[t.kind]}</b><span><small>${t.kind} · Día ${num(t.d)} · ${t.mins} min</small><strong>${t.title}</strong></span><span class="end">${done(t)?(t.qs.length?s.best+' / '+t.qs.length:'Hecha'):s?.started?'En curso · '+Object.keys(s.answers).length+(t.qs.length?'/'+t.qs.length:''):desc}　›</span></a>`
}
function home(filter='Todo'){
 let n=next()
 root.innerHTML=`<section class="hero"><div><div class="eyebrow">A1　 /　 ENGLISH FILE　 /　 UNITS 1–3</div><h1>Christmas <br><i>in London</i></h1><p>12 días de repaso · 20–30 min al día</p><a class="btn gold" href="${n?'#task-'+n.id:'#progress'}">${!n?'Ver mi progreso':count()||Object.keys(saved).length?'Continuar':'Empezar el día 1'}　→</a></div></section>
 <div class="intro"><div><h2>Tu calendario</h2><p>Elige un día o una destreza. Puedes saltar actividades y volver sin perder tus respuestas.</p></div><div class="prog"><a class="qr" href="Christmas_in_London_A1_QR.png" target="_blank" rel="noopener" aria-label="Abrir QR para compartir"><img src="Christmas_in_London_A1_QR.png" alt=""> QR para clase</a><strong>${count()} de ${tasks.length} actividades</strong>${meter(count(),tasks.length)}</div></div>
 <div class="tabs">${['Todo',V,G,L,R,S,W].map((k,i)=>`<button data-filter="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div>
 <div id="grid"></div><p class="hint">${storageOK?'El progreso se guarda en este navegador. No necesitas cuenta.':'El navegador no permite guardar el progreso. Podrás practicar durante esta sesión.'}</p>`
 function cards(k){
 $('#grid').className=k==='Todo'?'cards':'list'
 $('#grid').innerHTML=k==='Todo'?days.map((d,i)=>`<a href="#day-${i+1}" class="card"><div class="cover"><img src="${photos[d.pic]}" alt=""><b>Día ${num(i+1)}</b></div><div class="info"><small>English File · ${d.u} · ≈ ${d.minutes} min</small><h3>${d.name}</h3><p>${d.es}</p><div class="bottom">${count(d.list)===d.list.length?'✓ Completo':count(d.list)+' / '+d.list.length+' actividades'}<span>→</span></div></div></a>`).join(''):routeOrder.filter(t=>t.kind===k).map(tile).join('')
 }
 cards(filter);$$('[data-filter]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.filter===filter);b.onclick=()=>{location.hash=b.dataset.filter==='Todo'?'home':'filter-'+b.dataset.filter}})
}
function dayView(n){
 let d=days[n-1]
 root.innerHTML=`<a class="back" href="#home">← Calendario</a><section class="daybanner"><div><small>DÍA ${num(n)}　 /　 A1 · ${d.u}</small><h1>${d.name}</h1><p>${d.es} · ${d.minutes} min aprox.</p>${meter(count(d.list),d.list.length)}</div><img src="${photos[d.pic]}" alt=""></section><p class="hint">Puedes hacerlas en cualquier orden. Los tiempos incluyen la revisión y la práctica en voz alta.</p><div class="list">${d.list.map(tile).join('')}</div><div class="line">${n>1?`<a href="#day-${n-1}">← Día anterior</a>`:'<span></span>'}${n<12?`<a href="#day-${n+1}">Día siguiente →</a>`:'<a href="#progress">Mi progreso →</a>'}</div>`
}
function sprite(i){
 let x=bank.sprites.things
 return `<div class="sprite" role="img" aria-label="Objeto ${i}" style="background-image:url(${x.src});background-size:300% 1100%;background-position:${(i-1)%3*50}% ${Math.floor((i-1)/3)*10}%"></div>`
}
function flag(i){
 let [,,c,h]=flags[i]
 if(i===4)return '<div class="flag" style="background:radial-gradient(circle,#bc002d 0 28%,white 29%)"></div>'
 if(i===7)return '<svg class="flag" viewBox="0 0 140 90" aria-label="Bandera 8" style="display:block"><path fill="#009c3b" d="M0 0h140v90H0z"/><path fill="#ffdf00" d="M10 45L70 7L130 45L70 83Z"/><circle cx="70" cy="45" r="22" fill="#002776"/><path stroke="white" stroke-width="4" fill="none" d="M49 40Q71 38 90 55"/><g fill="white"><circle cx="62" cy="48" r="1.5"/><circle cx="68" cy="54" r="1"/><circle cx="74" cy="57" r="1.2"/><circle cx="80" cy="36" r="1.2"/><circle cx="56" cy="51" r="1.3"/><circle cx="81" cy="54" r="1.3"/></g></svg>'
 if(i===6)return '<div class="flag cropped" style="background-image:url('+bank.sprites.flags.src+');background-position:'+ (i===6?0:100/3)+'% '+(i===6?0:20)+'%"></div>'
 return '<div class="flag" style="background:linear-gradient(to '+(h?'bottom':'right')+','+c.map((v,j)=>v+' '+(j*100/c.length)+'% '+((j+1)*100/c.length)+'%').join(',')+')"></div>'
}
function playHtml(k){return '<button type="button" class="hear" data-play="'+k+'">▶ Escuchar</button>'}
function soundEvents(source){
 $$('[data-play]').forEach(b=>b.onclick=()=>{
  if(player?.button===b&&!player.ended){
   if(!player.paused){player.pause();b.textContent='▶ Continuar';return}
   player.play().catch(()=>{b.textContent='Reintentar audio'});b.textContent='Ⅱ Pausar';return
  }
  halt();stopClip();
  let src=source(b.dataset.play);player=new Audio(src);player.button=b;player.playbackRate=Number($('#rate')?.value||1)
  b.textContent='Ⅱ Pausar';player.onended=()=>b.textContent='▶ Escuchar';player.play().catch(()=>{b.textContent='Reintentar audio'})
 })
 if($('#rate'))$('#rate').onchange=()=>{let speed=Number($('#rate').value);if(player)player.playbackRate=speed;if($('#mainAudio'))$('#mainAudio').playbackRate=speed}
}
function stopClip(){if(player){player.pause();player.button.textContent='▶ Escuchar';player=null}}
const speedMenu='<label class="speed">Velocidad <select id="rate"><option value=".75">0,75×</option><option value=".9">0,9×</option><option value="1" selected>1×</option></select></label>'
function media(t,s){
 let photo=t.photo?photos[t.photo]:null
 return `${t.track?`<div class="track"><audio id="mainAudio" controls preload="metadata" src="${clips[t.track]}"></audio>${speedMenu}</div>`:t.kind===L?speedMenu:''}
 ${photo?`<button id="enlarge" aria-label="Ampliar foto"><img class="context ${t.full?'full':''}" src="${photo}" alt="Fotografía de la actividad"><span>Ampliar +</span></button>`:''}
 ${t.story?`<article lang="en">${t.story}</article>`:''}
 ${transcript(t)}`
}
function zoomBind(t){if($('#enlarge'))$('#enlarge').onclick=()=>{$('#zoom img').src=photos[t.photo];$('#zoom').showModal()}}
function norm(a){return String(a||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-,¡¿]/g,' ').replace(/[‘’]/g,"'").replace(/\s+([.?!,'])/g,'$1').replace(/[.!?]+$/,'').replace(/\s+/g,' ').replace(/\bi'm\b/g,'i am').replace(/\b(he|she|it|that|there|name)'s\b/g,'$1 is').replace(/\b(we|they|you)'re\b/g,'$1 are').replace(/\b(what|where|when|who|how)'s\b/g,'$1 is').replace(/\b(is|are|do|does)n't\b/g,'$1 not').trim()}
function given(q,a){return q.parts?(a||[]).map(i=>q.parts[i]).join(' ').replace(/\s+([.?!,’])/g,'$1'):a}
function right(q,a){return [q.key,q.alt,...(q.alts||[])].filter(Boolean).some(v=>norm(v)===norm(given(q,a)))}
function rebuilt(t,s){
 return '<details class="vocabbox" open><summary>Tu texto corregido · Lee el resultado en voz alta</summary><article lang="en">'+t.qs.map((q,i)=>(t.groups?.[i]&&i>0?'<br><br>':'')+esc(q.key)).join(' ')+'</article></details>'
}
function skip(t){const n=routeOrder[routeOrder.indexOf(t)+1];return n?'<a href="#task-'+n.id+'">Siguiente →</a>':'<a href="#progress">Progreso →</a>'}
function openTask(t,s){
 root.innerHTML+=`<div class="layout ${t.shadow?'practice':''}"><aside>${media(t,s)}</aside><section class="panel"><h2>${t.kind===S?'Your turn':'Tu borrador'}</h2>${t.kind===W?`<textarea rows="7" placeholder="Write here…" aria-label="Tu texto en inglés">${esc(s.draft)}</textarea><p class="hint" id="wc"></p>`:'<p>Primero habla en voz alta. Puedes repetir tantas veces como quieras.</p>'}
 <details><summary>Ver un modelo en inglés</summary><article lang="en">${t.model}</article></details><h3>Revisa tu respuesta</h3>${t.checks.map((v,i)=>`<label class="tick"><input type="checkbox" ${s.checks[i]?'checked':''}>${v}</label>`).join('')}<p class="hint">Autoevaluación sin nota. Tu respuesta se queda en este navegador.</p><div id="actions"></div></section></div>`
 const update=()=>{
 if($('textarea')){$('#wc').textContent=s.draft.trim().split(/\s+/).filter(Boolean).length+' palabras'}
 const ok=t.checks.every((_,i)=>s.checks[i])&&(t.kind===S||s.draft.trim())
 $('#actions').innerHTML=s.done?'<p class="success">✓ Actividad completada</p>'+advance(t):'<button class="btn" id="finish" '+(ok?'':'disabled')+'>He revisado mi respuesta ✓</button>'
 if($('#finish'))$('#finish').onclick=()=>{s.done=true;save();update()}
 }
 if($('textarea'))$('textarea').oninput=e=>{s.draft=e.target.value;s.started=true;s.done=false;save();update()}
 $$('.tick input').forEach((b,i)=>b.onchange=()=>{s.checks[i]=b.checked;s.started=true;s.done=false;save();update()})
 zoomBind(t);sceneBind(t);update()
}
function taskView(t){
 let s=state(t),d=days[t.d-1],qs=t.qs,ok=i=>right(qs[i],s.answers[i])
 root.innerHTML=`<a class="back" href="#day-${t.d}">← Día ${num(t.d)} · ${d.name}</a>${nearby(t)}<div class="line"><small>${t.kind}　 /　 ${d.u}　 /　 ${d.list.indexOf(t)+1} de ${d.list.length} · ≈ ${t.mins} min</small><a href="#home">Calendario</a></div><h1>${t.title}</h1><p class="lead" lang="en">${t.sub.split(' / ')[0]}</p><p class="sub">${t.sub.split(' / ').slice(1).join(' / ')}</p>${glossary(t)}<div class="savedInfo" role="status">${storageOK?'Tus respuestas se guardan automáticamente en este navegador.':'No se puede guardar en este navegador. Mantén esta pestaña abierta.'}</div>${s.prior?'<p>Conservamos tu intento anterior. Hemos ampliado esta actividad.</p>':''}${s.draft&&t.kind===W?'<details><summary>Recuperar mi borrador anterior</summary><article>'+esc(s.draft)+'</article></details>':''}`
 if(!qs.length)return openTask(t,s)
 let side=t.photo||t.track||t.story||t.kind===L
 if(!s.order)s.order=qs.map(q=>{
 if(q.options)return mix(q.options)
 if(!q.parts)return []
 const order=mix(q.parts.map((_,i)=>i))
 if(order.every((x,j)=>x===j))order.push(order.shift())
 return order
 })
 let indices=qs.map((_,i)=>i).filter(i=>!s.only||s.only.includes(i))
 if(s.checked)indices=qs.map((_,i)=>i)
 const total=qs.filter((_,i)=>ok(i)).length
 let result=()=>`<div id="result" class="panel result" role="status"><h2>${total} / ${qs.length} aciertos</h2><p>${total===qs.length?'¡Todo correcto!':"Revisa las explicaciones de abajo."} ${t.script?'Consulta la transcripción junto al audio.':''}</p><div class="controls">${total<qs.length?'<button id="mistakes">Repetir fallos</button>':''}<button id="repeat">Repetir todo</button>${advance(t)}</div></div>`
 root.innerHTML+=`${s.checked?result():''}${s.checked&&t.kind===W?rebuilt(t,s):''}<div class="${side?'layout':'single'} ${t.track?'hasAudio':''}">${side?'<aside>'+media(t,s)+'</aside>':''}<div><div class="questions ${qs[0].img||qs[0].sprite||qs[0].flag!=null||qs[0].swatch?'visual':''}">${indices.map(i=>{
 let q=qs[i],a=s.answers[i]
 return `${t.groups?.[i]?'<h3 class="groupLabel">'+t.groups[i]+'</h3>':''}<section id="q${i}" class="panel question ${s.checked?ok(i)?'yes':'no':''}"><div class="prompt"><span>${num(i+1)}</span><strong lang="${t.kind===W?'es':'en'}" class="${t.sign?'sign':''}">${q.prompt}</strong></div>
 ${q.img?`<img class="object" src="${q.img}" alt="Foto ${i+1}">`:q.sprite?sprite(q.sprite):q.flag!=null?flag(q.flag):q.swatch?`<div class="swatch" style="background:${q.swatch}"></div>`:''}
 ${q.sound?playHtml(i):''}
 ${q.options?`<div class="choices" lang="en">${s.order[i].map((v,j)=>`<button type="button" data-choice="${i}:${j}" aria-pressed="${a===v}" ${s.checked?'disabled':''} class="${s.checked&&q.key===v?'answer':''}">${esc(v)}</button>`).join('')}</div>`:q.parts?'<div class="sort" lang="en"></div>':`<input type="text" aria-label="Respuesta ${i+1}" placeholder="Type here…" data-text="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" ${s.checked?'readonly':''} value="${esc(a)}">`}
 ${t.kind===W&&!s.checked?'<div class="writing"><button data-line="'+i+'">Comprobar frase</button><div class="report" id="report'+i+'" aria-live="polite"></div></div>':''}
 ${s.checked?`<div class="reason"><b>${ok(i)?'✓ Correcto':'✕ Solución'} · ${esc(q.key.replace(/\s+([.?!,’])/g,'$1'))}</b><br>${q.why} ${q.wordSound?playHtml(i):''}</div>`:''}</section>`
 }).join('')}</div><div class="actions">${s.checked?`<a href="#task-${t.id}" id="review">↑ Resultado</a>${advance(t)}`:'<span aria-live="polite" id="answered"></span><button class="btn" id="check">Corregir</button>'+skip(t)}</div></div></div>`
 function blank(i){let a=s.answers[i];return qs[i].parts?a?.length!==qs[i].parts.length:!a?.trim()}
 function update(i){if(i!=null){s.started=true;save();$('#q'+i).classList.remove('missing')}
 if($('#answered'))$('#answered').textContent=indices.filter(i=>!blank(i)).length+' / '+indices.length}
 function sortUI(i){
 const box=$('#q'+i+' .sort'),q=qs[i],used=s.answers[i]||[],button=j=>`<button data-index="${j}" ${s.checked?'disabled':''}>${q.parts[j]}</button>`
 box.innerHTML='<div class="assembled">'+(used.map(button).join('')||'…')+'</div><div class="available">'+s.order[i].filter(j=>!used.includes(j)).map(button).join('')+'</div>'
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{let j=+b.dataset.index;s.answers[i]=used.includes(j)?used.filter(a=>a!==j):[...used,j];sortUI(i);update(i)})
 }
 indices.forEach(i=>{if(qs[i].parts)sortUI(i)})
 $$('[data-choice]').forEach(b=>b.onclick=()=>{let [i,j]=b.dataset.choice.split(':').map(Number);s.answers[i]=s.order[i][j];b.parentNode.querySelectorAll('button').forEach(v=>v.setAttribute('aria-pressed',v===b));update(i)})
 $$('[data-text]').forEach(el=>el.oninput=()=>{let i=el.dataset.text;s.answers[i]=el.value;if(t.kind===W){delete s.tried?.[i];$('#report'+i).innerHTML=''}update(i)})
 if(t.kind===W&&!s.checked)$$('[data-line]').forEach(b=>{
  let i=Number(b.dataset.line),q=qs[i],out=$('#report'+i)
  const show=()=>{
   if(blank(i)){out.textContent='Escribe tu frase antes de comprobarla.';return}
   const good=ok(i)
   out.innerHTML='<div class="reason '+(good?'correct':'incorrect')+'"><b>'+(good?'✓ Frase correcta':"Revisa la frase")+'</b><br>'+q.why+'<br>'+(good?'Modelo · '+esc(q.key):'<details '+(s.tried[i]>1?'open':'')+'><summary>Ver una solución</summary>'+esc(q.key)+'</details>')+'</div>'
  }
  b.onclick=()=>{if(!blank(i)){s.tried??={};s.tried[i]=(s.tried[i]||0)+1;save()}show()}
  if(s.tried?.[i])show()
  $('#q'+i+' input').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();b.click()}}
 })
 update();soundEvents(i=>qs[i].wordSound||clips[qs[i].sound]);zoomBind(t);sceneBind(t)
 if(!s.checked)$('#check').onclick=()=>{
 const missing=indices.filter(blank)
 if(missing.length){missing.forEach(i=>$('#q'+i).classList.add('missing'));$('#answered').textContent='Faltan '+missing.length+' respuestas';$('.missing').scrollIntoView({block:'center'});return}
 s.checked=s.done=true;s.only=null;s.last=qs.filter((_,i)=>ok(i)).length;s.best=Math.max(s.last,s.best||0);save();render();$('#result').scrollIntoView({block:'start'})
 }
 else{
 $('#review').onclick=e=>{e.preventDefault();$('#result').scrollIntoView()}
 $('#repeat').onclick=()=>{s.checked=false;s.answers={};s.tried={};s.only=null;s.order=null;s.started=true;save();render()}
 if($('#mistakes'))$('#mistakes').onclick=()=>{s.checked=false;s.only=indices.filter(i=>!ok(i));s.only.forEach(i=>{delete s.answers[i];delete s.tried?.[i]});save();render()}
 }
}
function words(){
 const groups={...Object.fromEntries(days.map((d,i)=>['Día '+(i+1),dayGloss[i]])),'Objetos':bank['2a'],'Adjetivos':bank['2b'],'Sensaciones':bank['2c'],'Países':bank['1b'],'En clase':bank['1c'],'Días y números':bank['1a'],'Acciones':verb,'Profesiones':job,'Preguntas':wh}
 root.innerHTML=basic('Vocabulary','Consulta las palabras por temas. En acciones y profesiones puedes escuchar el audio de clase.')+'<div class="tabs">'+Object.keys(groups).map(k=>'<button data-group="'+k+'">'+k+'</button>').join('')+'</div><div id="dictionary"></div>'
 function show(k){stopClip();let a=groups[k];$$('[data-group]').forEach(b=>b.setAttribute('aria-pressed',k===b.dataset.group));$('#dictionary').innerHTML=a.map((w,i)=>`<div class="entry">${w.img?'<img alt="" src="'+w.img+'">':w.bank==='things'&&w.pic?sprite(w.pic):''}<div><strong>${esc(w.en)}</strong><p>${esc(w.es)}</p><span>${esc(w.ipa)}</span>${w.audio?playHtml(i):''}</div></div>`).join('');soundEvents(i=>a[i].audio)}
 $$('[data-group]').forEach(b=>b.onclick=()=>show(b.dataset.group));show('Día 1')
}
function render(){
 halt();stopClip();let [route,n]=location.hash.slice(1).split('-');n=Number(n);score()
 if(route==='day'&&days[n-1])dayView(n)
 else if(route==='task'&&tasks[n-1])taskView(tasks[n-1])
 else if(route==='listening')root.innerHTML=basic('Listening','Escucha a tu ritmo. Elige la velocidad y comprueba las soluciones al final de cada ejercicio.')+routeOrder.filter(t=>t.kind===L).map(tile).join('')
 else if(route==='progress'){
 let todo=routeOrder.filter(t=>done(t)&&saved[t.id].last<t.qs.length)
 root.innerHTML=basic('Mi progreso',count()+' de '+tasks.length+' actividades completadas. Se muestra tu mejor resultado en este navegador. Writing se corrige frase a frase. En Speaking revisas tu intervención con un modelo.')+meter(count(),tasks.length)+(todo.length?'<h2>Para repasar</h2>'+todo.map(tile).join(''):'')+days.map((d,i)=>'<h3>Día '+(i+1)+' · '+d.name+'</h3>'+d.list.map(tile).join('')).join('')+'<details><summary>Reiniciar el repaso</summary><p>Se borrarán las respuestas, las notas y los borradores guardados en este navegador.</p><button id="restart">Borrar mi progreso y empezar de nuevo</button></details>'
 $('#restart').onclick=()=>{if(confirm('¿Borrar todo tu progreso de Christmas in London en este navegador?')){saved={};save();location.hash='home'}}
 }
 else if(route==='words')words()
 else if(route==='filter'&&[V,G,L,R,S,W].includes(location.hash.slice(8)))home(location.hash.slice(8))
 else home()
 if(route==='task'&&tasks[n-1]){const nav=document.createElement('div');nav.innerHTML=nearby(tasks[n-1]);root.appendChild(nav)}
 root.focus({preventScroll:true});window.scrollTo(0,0)
}
window.onhashchange=render;window.addEventListener('pagehide',()=>{halt();stopClip()});window.addEventListener('pageshow',e=>{if(e.persisted){try{saved=JSON.parse(localStorage.getItem(keyName))||saved}catch{}render()}});render()
