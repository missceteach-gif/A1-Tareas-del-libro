const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)),root=$('#root')
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const keyName='missc-christmas-1',num=x=>String(x).padStart(2,'0'),letter={Grammar:'G',Vocabulary:'V',Speaking:'S',Writing:'W',Reading:'R',Listening:'L'}
let saved={},storageOK=true,player=null
try{saved=JSON.parse(localStorage.getItem(keyName))||{};localStorage.setItem(keyName,JSON.stringify(saved))}catch{storageOK=false}
function save(){try{localStorage.setItem(keyName,JSON.stringify(saved))}catch{storageOK=false}score()}
function state(t){return saved[t.id]??={answers:{},checks:[],draft:''}}
const done=t=>saved[t.id]?.done, count=(list=tasks)=>list.filter(done).length
const meter=(n,total)=>'<progress max="'+total+'" value="'+n+'">'+n+'/'+total+'</progress>'
function score(){$('#score').textContent='Progreso '+count()+'/'+tasks.length}
const next=()=>tasks.find(t=>saved[t.id]?.started&&!done(t))||tasks.find(t=>!done(t))
function basic(title,sub){return '<a class="back" href="#home">← Volver al inicio</a><h1>'+title+'</h1><p class="lead">'+sub+'</p>'}
function tile(t){
 const s=saved[t.id],desc=t.qs.length?t.qs.length+' preguntas':'Con modelo'
 return `<a href="#task-${t.id}" class="item"><b class="badge ${t.kind}">${done(t)?'✓':letter[t.kind]}</b><span><small>${t.kind} · Día ${num(t.d)}</small><strong>${t.title}</strong></span><span class="end">${done(t)?(t.qs.length?s.best+' / '+t.qs.length:'Hecha'):s?.started?'En curso':desc}　›</span></a>`
}
function home(){
 let n=next()
 root.innerHTML=`<section class="hero"><div><div class="eyebrow">A1　 /　 ENGLISH FILE　 /　 UNITS 1–3</div><h1>Christmas <br><i>in London</i></h1><p>Repaso de Navidad en 12 sesiones</p><a class="btn gold" href="${n?'#task-'+n.id:'#progress'}">${!n?'Ver mi progreso':count()||Object.keys(saved).length?'Continuar':'Empezar el día 1'}　→</a></div></section>
 <div class="intro"><div><h2>Tu calendario</h2><p>Elige un día o practica por destreza. Puedes volver cuando quieras.</p></div><div class="prog"><a class="qr" href="Christmas_in_London_A1_QR.png" target="_blank" rel="noopener" aria-label="Abrir QR para compartir"><img src="Christmas_in_London_A1_QR.png" alt=""> QR para clase</a><strong>${count()} de ${tasks.length} actividades</strong>${meter(count(),tasks.length)}</div></div>
 <div class="tabs">${['Todo',V,G,L,R,S,W].map((k,i)=>`<button data-filter="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div>
 <div id="grid"></div><p class="hint">${storageOK?'El progreso se guarda en este navegador. No necesitas cuenta.':'El navegador no permite guardar el progreso. Podrás practicar durante esta sesión.'}</p>`
 function cards(k){
 $('#grid').className=k==='Todo'?'cards':'list'
 $('#grid').innerHTML=k==='Todo'?days.map((d,i)=>`<a href="#day-${i+1}" class="card"><div class="cover"><img src="${photos[d.pic]}" alt=""><b>Día ${num(i+1)}</b></div><div class="info"><small>English File · ${d.u}</small><h3>${d.name}</h3><p>${d.es}</p><div class="bottom">${count(d.list)===d.list.length?'✓ Completo':count(d.list)+' / '+d.list.length+' actividades'}<span>→</span></div></div></a>`).join(''):tasks.filter(t=>t.kind===k).map(tile).join('')
 }
 cards('Todo');$$('[data-filter]').forEach(b=>b.onclick=()=>{$$('[data-filter]').forEach(a=>a.setAttribute('aria-pressed',a===b));cards(b.dataset.filter)})
}
function dayView(n){
 let d=days[n-1]
 root.innerHTML=`<a class="back" href="#home">← Calendario</a><section class="daybanner"><div><small>DÍA ${num(n)}　 /　 A1 · ${d.u}</small><h1>${d.name}</h1><p>${d.es}</p>${meter(count(d.list),d.list.length)}</div><img src="${photos[d.pic]}" alt=""></section><div class="list">${d.list.map(tile).join('')}</div><div class="line">${n>1?`<a href="#day-${n-1}">← Día anterior</a>`:'<span></span>'}${n<12?`<a href="#day-${n+1}">Día siguiente →</a>`:'<a href="#progress">Mi progreso →</a>'}</div>`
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
  stopClip();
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
 ${t.help?`<details><summary>Useful vocabulary · Vocabulario</summary><p>${t.help}</p></details>`:''}
 ${t.script&&s.checked?`<details><summary>Transcript · Transcripción</summary><article lang="en">${t.script}</article></details>`:''}`
}
function zoomBind(t){if($('#enlarge'))$('#enlarge').onclick=()=>{$('#zoom img').src=photos[t.photo];$('#zoom').showModal()}}
function norm(a){return String(a||'').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/\s+([.?!,'])/g,'$1').replace(/[.!?]+$/,'').replace(/\s+/g,' ')}
function given(q,a){return q.parts?(a||[]).map(i=>q.parts[i]).join(' ').replace(/\s+([.?!,’])/g,'$1'):a}
function right(q,a){return [q.key,q.alt].filter(Boolean).some(v=>norm(v)===norm(given(q,a)))}
function openTask(t,s){
 root.innerHTML+=`<div class="layout"><aside>${media(t,s)}</aside><section class="panel"><h2>${t.kind===S?'Your turn':'Tu borrador'}</h2>${t.kind===W?`<textarea rows="7" placeholder="Write here…" aria-label="Tu texto en inglés">${esc(s.draft)}</textarea><p class="hint" id="wc"></p>`:'<p>Primero habla en voz alta. Puedes repetir tantas veces como quieras.</p>'}
 <details><summary>Ver un modelo en inglés</summary><article lang="en">${t.model}</article></details><h3>Revisa tu respuesta</h3>${t.checks.map((v,i)=>`<label class="tick"><input type="checkbox" ${s.checks[i]?'checked':''}>${v}</label>`).join('')}<p class="hint">Autoevaluación sin nota. Tu respuesta se queda en este navegador.</p><div id="actions"></div></section></div>`
 const update=()=>{
 if($('textarea')){$('#wc').textContent=s.draft.trim().split(/\s+/).filter(Boolean).length+' palabras'}
 const ok=t.checks.every((_,i)=>s.checks[i])&&(t.kind===S||s.draft.trim())
 $('#actions').innerHTML=s.done?'<p class="success">✓ Actividad completada</p>'+advance(t):'<button class="btn" id="finish" '+(ok?'':'disabled')+'>He revisado mi respuesta ✓</button>'
 if($('#finish'))$('#finish').onclick=()=>{s.done=true;save();update()}
 }
 if($('textarea'))$('textarea').oninput=e=>{s.draft=e.target.value;s.started=true;s.done=false;save();update()}
 $$('.tick input').forEach((b,i)=>b.onchange=()=>{s.checks[i]=b.checked;s.started=true;s.done=false;save();update()})
 zoomBind(t);update()
}
function advance(t){return t.id<tasks.length?`<a class="btn" href="${tasks[t.id].d===t.d?'#task-'+(t.id+1):'#day-'+(t.d+1)}">${tasks[t.id].d===t.d?'Siguiente actividad':'Ir al día '+(t.d+1)}　→</a>`:'<a class="btn" href="#progress">Ver progreso →</a>'}
function taskView(t){
 let s=state(t),d=days[t.d-1],qs=t.qs,ok=i=>right(qs[i],s.answers[i])
 root.innerHTML=`<a class="back" href="#day-${t.d}">← Día ${num(t.d)} · ${d.name}</a><div class="line"><small>${t.kind}　 /　 ${d.u}　 /　 ${d.list.indexOf(t)+1} de ${d.list.length}</small><a href="#home">Calendario</a></div><h1>${t.title}</h1><p class="lead" lang="en">${t.sub.split(' / ')[0]}</p><p class="sub">${t.sub.split(' / ')[1]}</p>`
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
 let result=()=>`<div id="result" class="panel result" role="status"><h2>${total} / ${qs.length} aciertos</h2><p>${total===qs.length?'¡Todo correcto!':"Revisa las explicaciones de abajo."} ${t.script?'Ya puedes abrir la transcripción junto al audio.':''}</p><div class="controls">${total<qs.length?'<button id="mistakes">Repetir fallos</button>':''}<button id="repeat">Repetir todo</button>${advance(t)}</div></div>`
 root.innerHTML+=`${s.checked?result():''}<div class="${side?'layout':'single'} ${t.track?'hasAudio':''}">${side?'<aside>'+media(t,s)+'</aside>':''}<div><div class="questions ${qs[0].img||qs[0].sprite||qs[0].flag!=null||qs[0].swatch?'visual':''}">${indices.map(i=>{
 let q=qs[i],a=s.answers[i]
 return `<section id="q${i}" class="panel question ${s.checked?ok(i)?'yes':'no':''}"><div class="prompt"><span>${num(i+1)}</span><strong lang="en" class="${t.sign?'sign':''}">${q.prompt}</strong></div>
 ${q.img?`<img class="object" src="${q.img}" alt="Foto ${i+1}">`:q.sprite?sprite(q.sprite):q.flag!=null?flag(q.flag):q.swatch?`<div class="swatch" style="background:${q.swatch}"></div>`:''}
 ${q.sound?playHtml(i):''}
 ${q.options?`<div class="choices" lang="en">${s.order[i].map((v,j)=>`<button type="button" data-choice="${i}:${j}" aria-pressed="${a===v}" ${s.checked?'disabled':''} class="${s.checked&&q.key===v?'answer':''}">${esc(v)}</button>`).join('')}</div>`:q.parts?'<div class="sort" lang="en"></div>':`<input type="text" aria-label="Respuesta ${i+1}" placeholder="Type here…" data-text="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" ${s.checked?'readonly':''} value="${esc(a)}">`}
 ${s.checked?`<div class="reason"><b>${ok(i)?'✓ Correcto':'✕ Solución'} · ${esc(q.key.replace(/\s+([.?!,’])/g,'$1'))}</b><br>${q.why} ${q.wordSound?playHtml(i):''}</div>`:''}</section>`
 }).join('')}</div><div class="actions">${s.checked?`<a href="#task-${t.id}" id="review">↑ Resultado</a>${advance(t)}`:'<span aria-live="polite" id="answered"></span><button class="btn" id="check">Corregir</button>'}</div></div></div>`
 function blank(i){let a=s.answers[i];return qs[i].parts?a?.length!==qs[i].parts.length:!a?.trim()}
 function update(i){if(i!=null){s.started=true;save();$('#q'+i).classList.remove('missing')}
 if($('#answered'))$('#answered').textContent=indices.filter(i=>!blank(i)).length+' de '+indices.length+' respuestas'}
 function sortUI(i){
 const box=$('#q'+i+' .sort'),q=qs[i],used=s.answers[i]||[],button=j=>`<button data-index="${j}" ${s.checked?'disabled':''}>${q.parts[j]}</button>`
 box.innerHTML='<div class="assembled">'+(used.map(button).join('')||'…')+'</div><div class="available">'+s.order[i].filter(j=>!used.includes(j)).map(button).join('')+'</div>'
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{let j=+b.dataset.index;s.answers[i]=used.includes(j)?used.filter(a=>a!==j):[...used,j];sortUI(i);update(i)})
 }
 indices.forEach(i=>{if(qs[i].parts)sortUI(i)})
 $$('[data-choice]').forEach(b=>b.onclick=()=>{let [i,j]=b.dataset.choice.split(':').map(Number);s.answers[i]=s.order[i][j];b.parentNode.querySelectorAll('button').forEach(v=>v.setAttribute('aria-pressed',v===b));update(i)})
 $$('[data-text]').forEach(el=>el.oninput=()=>{s.answers[el.dataset.text]=el.value;update(el.dataset.text)})
 update();soundEvents(i=>qs[i].wordSound||clips[qs[i].sound]);zoomBind(t)
 if(!s.checked)$('#check').onclick=()=>{
 const missing=indices.filter(blank)
 if(missing.length){missing.forEach(i=>$('#q'+i).classList.add('missing'));$('#answered').textContent='Faltan '+missing.length+' respuestas';$('.missing').scrollIntoView({block:'center'});return}
 s.checked=s.done=true;s.only=null;s.last=qs.filter((_,i)=>ok(i)).length;s.best=Math.max(s.last,s.best||0);save();render();$('#result').scrollIntoView({block:'start'})
 }
 else{
 $('#review').onclick=e=>{e.preventDefault();$('#result').scrollIntoView()}
 $('#repeat').onclick=()=>{s.checked=false;s.answers={};s.only=null;s.order=null;save();render()}
 if($('#mistakes'))$('#mistakes').onclick=()=>{s.checked=false;s.only=indices.filter(i=>!ok(i));s.only.forEach(i=>delete s.answers[i]);save();render()}
 }
}
function words(){
 const groups={'Objetos':bank['2a'],'Adjetivos':bank['2b'],'Sensaciones':bank['2c'],'Países':bank['1b'],'En clase':bank['1c'],'Días y números':bank['1a'],'Acciones':verb,'Profesiones':job,'Preguntas':wh}
 root.innerHTML=basic('Vocabulary','Consulta las palabras por temas. En acciones y profesiones puedes escuchar el audio de clase.')+'<div class="tabs">'+Object.keys(groups).map(k=>'<button data-group="'+k+'">'+k+'</button>').join('')+'</div><div id="dictionary"></div>'
 function show(k){stopClip();let a=groups[k];$$('[data-group]').forEach(b=>b.setAttribute('aria-pressed',k===b.dataset.group));$('#dictionary').innerHTML=a.map((w,i)=>`<div class="entry">${w.img?'<img alt="" src="'+w.img+'">':w.bank==='things'&&w.pic?sprite(w.pic):''}<div><strong>${esc(w.en)}</strong><p>${esc(w.es)}</p><span>${esc(w.ipa)}</span>${w.audio?playHtml(i):''}</div></div>`).join('');soundEvents(i=>a[i].audio)}
 $$('[data-group]').forEach(b=>b.onclick=()=>show(b.dataset.group));show('Acciones')
}
function render(){
 stopClip();let [route,n]=location.hash.slice(1).split('-');n=Number(n);score()
 if(route==='day'&&days[n-1])dayView(n)
 else if(route==='task'&&tasks[n-1])taskView(tasks[n-1])
 else if(route==='listening')root.innerHTML=basic('Listening','Escucha a tu ritmo. Elige la velocidad y comprueba las soluciones al final de cada ejercicio.')+tasks.filter(t=>t.kind===L).map(tile).join('')
 else if(route==='progress'){
 let todo=tasks.filter(t=>done(t)&&t.last<t.qs.length)
 root.innerHTML=basic('Mi progreso',count()+' de '+tasks.length+' actividades completadas. Se muestra tu mejor resultado en este navegador. Las actividades de expresión se autoevalúan.')+meter(count(),tasks.length)+(todo.length?'<h2>Para repasar</h2>'+todo.map(tile).join(''):'')+days.map((d,i)=>'<h3>Día '+(i+1)+' · '+d.name+'</h3>'+d.list.map(tile).join('')).join('')+'<details><summary>Reiniciar el repaso</summary><p>Se borrarán las respuestas, las notas y los borradores guardados en este navegador.</p><button id="restart">Borrar mi progreso y empezar de nuevo</button></details>'
 $('#restart').onclick=()=>{if(confirm('¿Borrar todo tu progreso de Christmas in London en este navegador?')){saved={};save();location.hash='home'}}
 }
 else if(route==='words')words()
 else home()
 root.focus({preventScroll:true});window.scrollTo(0,0)
}
window.onhashchange=render;render()
