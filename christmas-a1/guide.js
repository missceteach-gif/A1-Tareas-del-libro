let seqTimer=0, seqNum=0, liveClip=null, rate=1
function halt(){
 clearTimeout(seqTimer);seqTimer=0;seqNum++
 if(liveClip){liveClip.onended=null;liveClip.pause();liveClip=null}
 const main=$('#mainAudio');if(main)main.pause?.()
 $$('.turn.active').forEach(v=>v.classList.remove('active'))
 if($('#sayStatus'))$('#sayStatus').textContent='Elige una frase o escucha el diálogo.'
}
function linePlay(lines,i,drill){
 halt();stopClip()
 const b=$('#line'+i),out=$('#sayStatus'),token=seqNum,voice=$('#voice')?.value
 const nextLine=()=>{
  if(seqNum!==token)return
  if(i+1<lines.length)linePlay(lines,i+1,drill)
  else {halt();if(out)out.textContent='Fin del diálogo. Cambia de papel o vuelve a escuchar una frase.'}
 }
 b?.classList.add('active')
 if(drill&&b&&!$('#pauseView')?.checked)b.scrollIntoView({block:'center',behavior:'smooth'})
 const row=lines[i],words=row.en.split(' ').length,sec=Math.max(3,Math.round((words*.46+1)/rate))
 function pause(sec){
  if(out)out.textContent='Tu turno · '+row.who+' · '+sec+' s'
  seqTimer=setTimeout(()=>{if(seqNum!==token)return;if(sec>1)pause(sec-1);else nextLine()},1000)
 }
 if(drill&&voice&&voice!=='echo'&&voice!=='together'&&row.who===voice){pause(sec);return}
 const a=$('#sample')
 if(!a)return
 liveClip=a;a.src=clips[row.sound];a.playbackRate=rate
 if(out)out.textContent=(drill&&voice==='together'?'Habla a la vez · ':'Escucha · ')+row.who+' · '+(i+1)+'/'+lines.length
 a.onended=()=>{
 if(seqNum!==token)return
 if(!drill){b?.classList.remove('active');if(out)out.textContent='Repite en voz alta. Vuelve a pulsar para escuchar otra vez.';return}
 if(voice==='echo')pause(Math.max(3,Math.ceil(a.duration/rate+.7)))
 else seqTimer=setTimeout(nextLine,180)
 }
 a.play().catch(()=>{if(seqNum===token&&out)out.textContent='Pulsa el botón de la frase para volver a escucharla.'})
}
function glossary(t){
 return `<details class="vocabbox"><summary>Useful vocabulary · Vocabulario y pronunciación</summary><p class="note">IPA británico · El signo ˈ va delante de la sílaba fuerte.</p><div class="glossary">${useful(t).map(w=>`<div><b lang="en">${esc(w.en)}</b><span>${esc(w.ipa)}</span><div>${esc(w.es)}</div></div>`).join('')}</div></details>`
}
function transcript(t){
 const l=scenes[t.track]||t.lines
 if(!l)return ''
 let audio=l[0].sound, roles=[...new Set(l.map(r=>r.who))]
 return `<details id="trans" ${t.shadow?'open':''}><summary>Transcript · Transcripción y traducción</summary>
 <p class="note">Disponible desde el principio. Prueba a escuchar una vez antes de leer.</p>
 ${audio?`<audio id="sample" preload="none"></audio>`:''}
 ${audio&&t.track?`<div class="drill"><p><b>Shadowing · Practica con las voces</b></p><label>Modo de práctica<select id="voice"><option value="echo">Escucha y repite con pausas</option><option value="together">Habla a la vez que el audio</option>${roles.map(r=>`<option value="${r}">Mi papel · ${r}</option>`).join('')}</select></label><div class="controls"><button id="sayAll">▶ Practicar</button><button id="silence">■ Parar</button></div><label class="saveview"><input type="checkbox" id="pauseView"> No desplazar la pantalla</label></div>`:''}
 <div class="controls checkrows"><label><input id="showES" type="checkbox" checked> Español</label>${l[0].ipa?'<label><input id="showIPA" type="checkbox" checked> IPA británico</label>':''}</div>
 ${audio?'<div class="statusline"><p role="status" id="sayStatus">Escucha una frase pulsando ▶.</p><button class="stopline" aria-label="Parar la reproducción">■ Parar</button></div>':''}
 <div class="turns">${l.map((r,i)=>`<div id="line${i}" class="turn">${r.sound?`<button data-say="${i}" aria-label="Escuchar frase ${i+1}">▶</button>`:''}<small>${r.who}</small><div class="en" lang="en">${esc(r.en)}</div>${r.ipa?`<div class="sayipa">/${r.ipa}/</div>`:''}<div class="es">${esc(r.es)}</div></div>`).join('')}</div></details>`
}
function sceneBind(t){
 const lines=scenes[t.track]||t.lines
 const a=$('#mainAudio')
 if(a){a.playbackRate=rate;a.onplay=()=>{if(liveClip){liveClip.onended=null;liveClip.pause();liveClip=null}clearTimeout(seqTimer);seqTimer=0;seqNum++;stopClip();$$('.turn.active').forEach(x=>x.classList.remove('active'));if($('#sayStatus'))$('#sayStatus').textContent='Diálogo completo'}}
 if($('#rate')){$('#rate').value=rate===1?'1':String(rate).replace('0.','.');$('#rate').onchange=()=>{rate=Number($('#rate').value);for(const v of [player,liveClip,a])if(v)v.playbackRate=rate}}
 if(!lines)return
 if($('.stopline'))$('.stopline').onclick=halt
 $$('[data-say]').forEach(b=>b.onclick=()=>linePlay(lines,+b.dataset.say,false))
 if($('#sayAll')){
 $('#sayAll').onclick=()=>linePlay(lines,0,true)
 $('#silence').onclick=halt
 $('#voice').onchange=halt
 }
 if($('#showES'))$('#showES').onchange=e=>$('#trans').classList.toggle('no-es',!e.target.checked)
 if($('#showIPA'))$('#showIPA').onchange=e=>$('#trans').classList.toggle('no-ipa',!e.target.checked)
 if($('#trans'))$('#trans').ontoggle=()=>{if(!$('#trans')?.open&&(liveClip||seqTimer))halt()}
}
function nearby(t){
 const k=routeOrder.indexOf(t),prev=routeOrder[k-1],next=routeOrder[k+1]
 return `<div class="route"><a href="${prev?'#task-'+prev.id:'#home'}">← ${prev?'Anterior':'Inicio'}</a><a href="#day-${t.d}">Día ${t.d}</a><a href="${next?'#task-'+next.id:'#progress'}">${next?'Siguiente':'Mi progreso'} →</a></div>`
}
function advance(t){
 const n=routeOrder[routeOrder.indexOf(t)+1]
 return n?`<a class="btn" href="#task-${n.id}">${n.d===t.d?'Siguiente actividad':'Ir al día '+n.d} →</a>`:'<a class="btn" href="#progress">Ver progreso →</a>'
}
function copyOld(s,t){
 if(s.rev===3)return s
 if(t.id===6&&s.order?.length===6){
  const indices=[0,1,3,4,8,9],answers={}
  indices.forEach((j,i)=>{if(s.answers[i]!=null)answers[j]=s.answers[i]})
  Object.assign(s,{answers,checked:false,done:false,order:null,only:null,prior:s.best,started:Object.keys(answers).length>0})
  delete s.best;delete s.last
 }
 if(t.kind===W&&!s.order){s.prior=!!(s.done||s.draft);s.done=s.checked=false;s.started=!!s.draft;s.answers={}}
 if([11,40].includes(t.id)&&s.done)s.prior=true
 s.rev=3;return s
}
