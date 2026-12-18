// The original task numbers are permanent deep links. New tasks join each day's sequence.
const byID=id=>tasks[id-1], setTask=(id,changes)=>Object.assign(byID(id),changes)
function more(d,kind,title,sub,qs,extra={}){
 const x={id:tasks.length+1,d,kind,title,sub,qs,...extra}
 tasks.push(x);days[d-1].list.push(x);return x
}
const triplets=s=>s.trim().split('\n').map(l=>{let [en,ipa,es]=l.split('|');return {en,ipa:'/'+ipa+'/',es}})
const scenes={}
function scene(key,prefix,text){
 let data=text.trim().split('\n').map((l,i)=>{let [who,en,es,ipa]=l.split('|');return {who,en,es,ipa,sound:prefix+i}})
 scenes[key]=data
}
scene('hotel','h',`
Receptionist|Good morning.|Buenos días.|ɡʊd ˈmɔːnɪŋ
Ben|Hi. I have a reservation for four nights. My name is Ben Fischer.|Hola. Tengo una reserva para cuatro noches. Me llamo Ben Fischer.|haɪ · aɪ hæv ə ˌrezəˈveɪʃən fə fɔː naɪts · maɪ neɪm ɪz ben ˈfɪʃə
Receptionist|Can you spell your surname, please?|¿Puede deletrear su apellido, por favor?|kən jə spel jɔː ˈsɜːneɪm pliːz
Ben|Yeah. It’s F-I-S-C-H-E-R.|Sí. Es F-I-S-C-H-E-R.|jeə · ɪts ef aɪ es siː eɪtʃ iː ɑː
Receptionist|Can I have your passport, please?|¿Me deja su pasaporte, por favor?|kən aɪ hæv jɔː ˈpɑːspɔːt pliːz
Ben|Just a moment.|Un momento.|dʒʌst ə ˈməʊmənt
Ben|Here you go.|Aquí tiene.|hɪə jə ɡəʊ
Receptionist|Thank you.|Gracias.|ˈθæŋk juː
Receptionist|Can you sign here, Mr Fischer?|¿Puede firmar aquí, señor Fischer?|kən jə saɪn hɪə ˈmɪstə ˈfɪʃə
Ben|Sure.|Claro.|ʃɔː
Receptionist|Thank you.|Gracias.|ˈθæŋk juː
Receptionist|Here’s your key. It’s room twelve, on the second floor.|Aquí tiene su llave. Es la habitación doce, en la segunda planta.|hɪəz jɔː kiː · ɪts ruːm twelv ɒn ðə ˈsekənd flɔː
Receptionist|The lift is over there.|El ascensor está allí.|ðə lɪft ɪz ˈəʊvə ðeə
Ben|The lift? Oh, the elevator.|¿El «lift»? Ah, el ascensor.|ðə lɪft · əʊ ði ˈelɪveɪtə
Receptionist|Yes. Would you like a map of London?|Sí. ¿Quiere un plano de Londres?|jes · wʊdʒə laɪk ə mæp əv ˈlʌndən
Ben|Yes, please.|Sí, por favor.|jes pliːz
Receptionist|Here you are. Enjoy your stay, Mr Fischer.|Aquí tiene. Que disfrute de su estancia, señor Fischer.|hɪə ju ɑː · ɪnˈdʒɔɪ jɔː steɪ ˈmɪstə ˈfɪʃə
Ben|Thank you.|Gracias.|ˈθæŋk juː`)
scene('names','peter',`
Receptionist|Hello. What are your names, please?|Hola. ¿Cómo os llamáis?|həˈləʊ · wɒt ə jɔː neɪmz pliːz
Karen|My name’s Karen Jansen.|Me llamo Karen Jansen.|maɪ neɪmz ˈkærən ˈdʒænsən
Receptionist|How do you spell your surname, please?|¿Cómo se deletrea tu apellido, por favor?|haʊ də jə spel jɔː ˈsɜːneɪm pliːz
Karen|It’s J-A-N-S-E-N.|Es J-A-N-S-E-N.|ɪts dʒeɪ eɪ en es iː en
Receptionist|Right.|De acuerdo.|raɪt
Peter|And I’m Peter Iveson. That’s I-V-E-S-O-N.|Y yo soy Peter Iveson. Se escribe I-V-E-S-O-N.|ənd aɪm ˈpiːtə ˈaɪvəsən · ðæts aɪ viː iː es əʊ en
Receptionist|OK. And where are you from?|Vale. ¿Y de dónde sois?|ˌəʊˈkeɪ · ən weər ə jə frɒm
Peter|We’re from the UK.|Somos del Reino Unido.|wɪə frəm ðə ˌjuːˈkeɪ
Receptionist|OK. Here are your name cards.|De acuerdo. Aquí tenéis vuestras tarjetas identificativas.|ˌəʊˈkeɪ · hɪər ə jɔː neɪm kɑːdz
Peter|Thank you very much.|Muchas gracias.|θæŋk juː ˈveri mʌtʃ`)
scene('cafe','c',`
Barista|Can I help you?|¿Qué le pongo?|kən aɪ help juː
Ben|Hi, Carla.|Hola, Carla.|haɪ ˈkɑːlə
Carla|Hey, Ben.|Hola, Ben.|heɪ ben
Barista|What would you like?|¿Qué le gustaría tomar?|wɒt wʊdʒə laɪk
Ben|Can I have an espresso, please?|¿Me pone un café solo, por favor?|kən aɪ hæv ən eˈspresəʊ pliːz
Barista|Single or double?|¿Sencillo o doble?|ˈsɪŋɡəl ɔː ˈdʌbəl
Ben|Double.|Doble.|ˈdʌbəl
Ben|And a brownie, please.|Y un brownie, por favor.|ənd ə ˈbraʊni pliːz
Barista|OK.|De acuerdo.|ˌəʊˈkeɪ
Barista|Anything else?|¿Algo más?|ˈeniθɪŋ els
Ben|Can I have a latte, please? With oat milk.|¿Me pone un café con leche, por favor? Con leche de avena.|kən aɪ hæv ə ˈlæteɪ pliːz · wɪð əʊt mɪlk
Barista|Regular or large?|¿Normal o grande?|ˈreɡjələ ɔː lɑːdʒ
Ben|Large.|Grande.|lɑːdʒ
Barista|To have here or take away?|¿Para tomar aquí o para llevar?|tə hæv hɪər ɔː teɪk əˈweɪ
Ben|To take away.|Para llevar.|tə teɪk əˈweɪ
Ben|How much is that?|¿Cuánto es?|haʊ mʌtʃ ɪz ðæt
Barista|That’s twelve pounds forty-five, please.|Son doce libras con cuarenta y cinco, por favor.|ðæts twelv paʊndz ˌfɔːti ˈfaɪv pliːz
Barista|Thank you.|Gracias.|ˈθæŋk juː
Barista|Do you want a receipt?|¿Quiere el tique?|də jə wɒnt ə rɪˈsiːt
Ben|No, thank you.|No, gracias.|nəʊ θæŋk juː`)
setTask(6,{title:'Two visitors · Karen & Peter',sub:'Listen to Karen and Peter. / Escucha primero a Karen y después a Peter. Puedes repetir cada intervención en la transcripción.',qs:rows(`
What’s the woman’s first name?~Karen|Kate|Carol~Oyes «My name’s Karen Jansen».
Which spelling is correct for her surname?~Jansen|Janson|Jensen~Deletrea J-A-N-S-E-N. La penúltima letra es E.
What does the receptionist ask Karen to spell?~Her surname|Her first name|Her country~Oyes «How do you spell your surname?». Surname significa apellido.
What’s the man’s first name?~Peter|Patrick|Paul~El hombre se presenta con «And I’m Peter…».
What’s his surname?~Iveson|Iverson|Ivison~Deletrea I-V-E-S-O-N. No hay ninguna R.
How does the man introduce himself?~And I’m…|And he’s…|And we’re…~Añade «And I’m» porque habla de sí mismo después de Karen.
Who spells his surname without a second question?~The man|The receptionist|Nobody~Peter dice su nombre e inmediatamente añade «That’s I-V-E-S-O-N».
Which word does he use before “from the UK”?~We’re|I’m|They’re~Usa we’re porque responde en nombre de los dos.
Where is the man from?~The UK|The US|Canada~«We’re from the UK» incluye a Peter y a Karen.
What do the two visitors get?~Name cards|Room keys|Passports~La recepcionista dice «Here are your name cards».
What does Peter say at the end?~Thank you very much.|See you tomorrow.|You’re welcome.~La última frase de Peter es una forma de dar las gracias.
`),groups:{0:'1 · Karen',3:'2 · The man / El hombre',9:'3 · At the desk / En el mostrador'}})
setTask(11,{title:'Check in at reception · Shadowing',sub:'Listen, shadow and play both roles. / Escucha el diálogo. Repite con las voces y luego haz de huésped y de recepcionista. Cambia el nombre y la duración de la estancia.',track:'hotel',shadow:true,story:null,photo:null,checks:['He imitado la entonación de las preguntas y el ritmo de las respuestas.','He hecho el papel de Ben con otro apellido y otro número de noches.','He hecho de recepcionista y he cambiado el número de habitación.'],model:'Good morning. I have a reservation for three nights. My name is Alex Bell. That’s B-E-L-L. Just a moment. Here you go. Yes, please. Thank you.'})
setTask(40,{title:'At the café · Shadowing',track:'cafe',shadow:true,photo:null,story:null,sub:'Shadow the voices, then change the order. / Imita a Ben y a quien atiende. Después pide una bebida y algo de comer para tomar allí. Inventa el precio.'})
const scripts={
 murat:`Receptionist|Good morning, sir. What’s your name, please?|Buenos días, señor. ¿Cómo se llama?
Murat|My name’s Murat Demirlek.|Me llamo Murat Demirlek.
Receptionist|OK. How do you spell your surname?|De acuerdo. ¿Cómo se deletrea su apellido?
Murat|D-E-M-I-R-L-E-K.|D-E-M-I-R-L-E-K.
Receptionist|D-E-M-I-R-L-E-K.|D-E-M-I-R-L-E-K.
Murat|Yeah.|Sí.
Receptionist|Right. And where are you from?|Bien. ¿Y de dónde es?
Murat|I’m from Turkey.|Soy de Turquía.
Receptionist|OK. Here’s your name card. Enjoy the conference.|De acuerdo. Aquí está su acreditación. Que disfrute del congreso.
Murat|Thank you very much.|Muchas gracias.`,
 dorota:`Receptionist|Hello. Are you here for the conference?|Hola. ¿Ha venido al congreso?
Dorota|Yes. My name’s Dorota Koprowska.|Sí. Me llamo Dorota Koprowska.
Receptionist|And how do you spell your surname, please?|¿Y cómo se deletrea su apellido, por favor?
Dorota|K-O-P-R-O-W-S-K-A.|K-O-P-R-O-W-S-K-A.
Receptionist|K-O-P-R-O-W-S-K-A. And where are you from?|K-O-P-R-O-W-S-K-A. ¿Y de dónde es?
Dorota|I’m from Poland.|Soy de Polonia.
Receptionist|Here’s your name card.|Aquí tiene su acreditación.
Dorota|Thank you very much.|Muchas gracias.`,
 party:`Man|Tanya, do you go for a drink after work? On Fridays, maybe?|Tanya, ¿sales a tomar algo después del trabajo? ¿Quizá los viernes?
Tanya|No, I don’t.|No.
Man|What do you do in the evenings?|¿Qué haces por la tarde o por la noche?
Tanya|Well, I don’t go out very much in the week.|Bueno, entre semana no salgo mucho.
Man|OK. Do you eat out?|Vale. ¿Comes fuera?
Tanya|No, I don’t. Restaurants are very expensive round here.|No. Los restaurantes por aquí son muy caros.
Man|Right. And what do you do at the weekends?|Entiendo. ¿Y qué haces los fines de semana?
Tanya|Well, on Saturday afternoons I go shopping, but I don’t go out on Saturday evenings. I stay in and watch TV.|Los sábados por la tarde voy de compras, pero por la noche no salgo. Me quedo en casa y veo la tele.
Man|Right. Do you go to concerts?|Bien. ¿Vas a conciertos?
Tanya|Yes, I do.|Sí.`,
 gallery:`Gallery|Hello. You have reached the Lewisham Gallery information service.|Hola. Ha llamado al servicio de información de la galería de Lewisham.
Gallery|We’re open Mondays to Fridays from ten a.m. to five thirty p.m.,|Abrimos de lunes a viernes de diez de la mañana a cinco y media de la tarde,
Gallery|and on Saturday and Sunday from ten a.m. to four thirty p.m.|y los sábados y domingos de diez de la mañana a cuatro y media de la tarde.`}
for(let [k,v] of Object.entries(scripts))scenes[k]=v.split('\n').map(r=>{let [who,en,es]=r.split('|');return {who,en,es}})
for(const t of tasks.filter(x=>x.kind===L&&!x.track)){
 t.lines=t.qs.map((q,i)=>{
 const k=q.sound
 let en,es
 if(k.startsWith('num')){en=q.why.split(' ·')[0].toLowerCase();es=({13:'trece',15:'quince',19:'diecinueve',30:'treinta',50:'cincuenta',90:'noventa'})[q.key]}
 if(k.startsWith('spell')){en=q.key.toUpperCase().replace(/(.)\1/g,'double $1').replace(/(?<![a-z ])(?=[A-Z]|double)/g,' – ').replace(/^ – /,'');es=q.key+' · '+q.why.split(' · ')[1]}
 if(k.startsWith('pl')){en=q.key;es=['bolsos','relojes','agendas','hombres','mujeres','niños','personas'][+k.slice(2)]}
 if(k.startsWith('verb')){en=q.prompt;es=['jugar / juega','ver / ve','conseguir / consigue','ir / va','escribir / escribe','llamar / llama','terminar / termina','tener / tiene'][+k.slice(4)]}
 return {who:'Audio '+(i+1),en,es,sound:k}
 })
}
const textSub='Type the missing words. / Escribe las palabras que faltan. Puedes usar contracciones.'
const fixSub='Rewrite each sentence correctly. / Corrige el error y escribe la frase completa en inglés. Mantén el significado.'
const typed=s=>s.trim().split('\n').map(r=>{let [p,a,w]=r.split('~'),[key,...alts]=a.split('^');return Q(p,key,w,{alts})})
const readNew=(d,title,photo,story,questions)=>more(d,R,title,read,rows(questions),{photo,story})
const fix=(d,title,s,sub=fixSub)=>more(d,G,title,sub,typed(s))
const writeNew=(d,title,brief,story,model,checks,photo)=>more(d,W,title,'Plan, write and read aloud. / '+brief+' Después léelo en voz alta y revisa el modelo.',[],{story,model,checks:checks.split('|'),photo,workshop:true})
const orderNew=(d,title,s)=>more(d,G,title,sort,order(s))

readNew(1,'The welcome board',581,`WINTER ENGLISH CLUB
Welcome to London! I’m Leo. I’m your teacher on Monday and Friday. On Wednesday your teacher is June. We’re in Room 14 on Monday. On Wednesday we’re in Room 40 with the music group. On Friday our room is number 19, next to the café.

There are sixteen students in the morning group and thirteen in the evening group. I’m in the café at ten on Friday. My table is number twelve. Come and say hello!`,`
Who teaches on Wednesday?~June|Leo|Both teachers~“On Wednesday your teacher is June.”
Where is the Monday class?~Room fourteen|Room forty|Room nineteen~14 se pronuncia fourteen. El aula 40 es la del miércoles.
When are the two groups in Room 40 together?~Wednesday|Monday|Friday~La nota dice “on Wednesday … with the music group”.
What is next to the café?~Room 19|Room 14|Room 40~El aula del viernes, 19, está al lado de la cafetería.
How many students are in the morning group?~16|13|30~“Sixteen students in the morning group”. Sixteen termina en -teen.
Which English group is smaller?~The evening group|The morning group|They’re the same~Por la tarde hay trece y por la mañana dieciséis.
When is Leo in the café?~Friday at ten|Friday at twelve|Wednesday at ten~Ten es la hora. Twelve identifica la mesa.
Which table is Leo’s?~12|10|19~El mensaje dice “My table is number twelve”.
`)
fix(1,'Fix the welcome email',`
My name are Lucy.~My name is Lucy^My name’s Lucy~Name es singular y pide is.
Leo and I am here.~Leo and I are here~Leo and I equivale a we.
He are the teacher.~He is the teacher^He’s the teacher~He va con is.
I is in room twelve.~I am in room twelve^I’m in room twelve~La única forma de be con I es am.
You is early.~You are early^You’re early~You siempre se combina con are.
The classes is on Monday.~The classes are on Monday~Classes es plural.
It am Friday today.~It is Friday today^It’s Friday today~Para hablar del día decimos It is.
We is new students.~We are new students^We’re new students~We significa nosotros y lleva are.
She am in the café.~She is in the café^She’s in the café~She es tercera persona del singular.
The books is here.~The books are here~Books equivale a they.
`)
more(1,V,'Write the numbers','Write the numbers in words. / Escribe las cifras en inglés y léelas en voz alta. El guion es opcional.',[0,8,11,13,16,20,24,31,42,58,67,79,85,96,100].map((n,i)=>Q('Room '+n,['zero','eight','eleven','thirteen','sixteen','twenty','twenty-four','thirty-one','forty-two','fifty-eight','sixty-seven','seventy-nine','eighty-five','ninety-six','one hundred'][i],['Zero es cero.','Eight termina en -ght.','Eleven no sigue el patrón de -teen.','La terminación -teen indica 13.','Six + teen forma sixteen.','Twenty termina en -ty.',...Array(8).fill('Escribe primero la decena y después la unidad. En la forma escrita se unen con guion.'),'También puedes escribir a hundred.'][i],{alts:n===100?['a hundred']:n===0?['oh','nought']:[]})))
writeNew(1,'Your first message','Escribe dos mensajes de 20–25 palabras cada uno. Preséntate al grupo. Luego presenta a otra persona e indica su aula y su día de clase.','You • name / town / class day / room\nNew student • Nora / Cork / Tuesday / Room 15','Hi everyone! I’m Isa. I’m from Huelva. My class is on Monday and I’m in Room 14. See you there!\n\nThis is Nora. She’s from Cork. Her English class is on Tuesday. She’s in Room 15. Welcome to London, Nora!','He saludado y he dicho dónde estudio.|He presentado a Nora con she y her.|He leído los números en voz alta y repasado las mayúsculas.',605)
more(2,L,'The next visitor · Murat','Listen again at the registration desk. / Escucha al siguiente hombre. Elige la opción o escribe el dato que falta.',rows(`
What time of day is it?~Morning|Afternoon|Evening~La primera frase es “Good morning, sir”.
What’s the man’s first name?~Murat|Martin|Mark~Él responde “My name’s Murat Demirlek”.
Type his surname. D-E-___ (write the whole surname).~Demirlek~Lo deletrea D-E-M-I-R-L-E-K. Escribe las ocho letras.
Who spells it a second time?~The receptionist|The visitor|A second visitor~Se oye una segunda voz que confirma todas las letras.
Which letter comes after R?~L|K|I~La secuencia termina en R-L-E-K.
Where is the man from?~Turkey|Poland|The UK~Responde “I’m from Turkey”. También verás el país escrito Türkiye.
What does the receptionist give him?~A name card|A key|A passport~Oyes “Here’s your name card”, en singular.
Which event is he at?~A conference|A concert|A party~La despedida incluye “Enjoy the conference”.
What are his last words?~Thank you very much.|You’re welcome.|Good morning.~Devuelve la cortesía dando las gracias.
`),{track:'murat'})
fix(2,'Change the booking',`
I’m from Italy. → negative~I’m not from Italy^I am not from Italy~La negación se sitúa después de am.
She’s Brazilian. → question~Is she Brazilian?~Is pasa delante de she.
They’re in Room 13. → negative~They aren’t in Room 13^They’re not in Room 13^They are not in Room 13~They se combina con are not.
You’re from Spain. → question~Are you from Spain?~Intercambia you y are.
He’s at reception. → negative~He isn’t at reception^He’s not at reception^He is not at reception~Is not se puede contraer de dos formas.
It’s a single room. → question~Is it a single room?~En pregunta se invierte it is.
We’re German. → negative~We aren’t German^We are not German^We’re not German~German es una nacionalidad. No uses from delante.
The keys are here. → question~Are the keys here?~Are va delante del grupo completo the keys.
Maria is from Poland. → negative~Maria isn’t from Poland^Maria is not from Poland^Maria’s not from Poland~Usa is not con Maria.
Your name is Ava. → question~Is your name Ava?~Name es singular y requiere is.
`,'Change each sentence. / Escribe la frase entera en negativa o en interrogativa, según se indica. Conserva las cifras.')
orderNew(2,'Questions at the desk',`
¿De dónde es él?~Where/is/he/from/?~La preposición from va al final.
¿Cuál es su apellido (de ella)?~What/is/her/surname/?~Her acompaña a surname.
¿Estáis aquí para el congreso?~Are/you/here/for the conference/?~Are va antes del sujeto.
No somos de Irlanda.~We/aren’t/from/Ireland/.~We aren’t es we are not.
Aquí está tu tarjeta.~Here/is/your/card/.~Here is se usa para entregar una cosa.
¿Cómo se deletrea tu nombre?~How/do/you/spell/your first name/?~El verbo principal es spell.
¿Es él francés o belga?~Is/he/French/or/Belgian/?~Or ofrece dos opciones.
No es nuestra habitación.~It/isn’t/our/room/.~Usamos our delante de room.
`)
writeNew(2,'Two guest cards','Completa dos perfiles de 20–30 palabras cada uno. Escribe en primera persona como Eva y luego presenta a Ken en tercera persona. Termina con dos preguntas para recepción.','Eva · Lisbon · Portuguese · Room 15\nKen · Tokyo · Japanese · Room 50\nAsk about the café and breakfast.','Hello. My name is Eva. I’m from Lisbon in Portugal. I’m Portuguese. My room number is fifteen. Is the café open?\n\nThis is Ken. He’s from Tokyo in Japan. He’s Japanese and his room number is fifty. What time is breakfast?','He distinguido el país de la nacionalidad.|He usado I y he y los posesivos my y his.|He formulado dos preguntas y he pronunciado fifteen y fifty.',7058)
more(3,L,'A name for the list','Listen and complete. / Escucha y elige una respuesta o escribe el apellido.',rows(`
Is the woman at a conference?~Yes, she is.|No, she isn’t.|She doesn’t say.~Le preguntan si viene al congreso y contesta “Yes”.
What’s her first name?~Dorota|Dorothy|Dora~Escucha las tres sílabas de Dorota.
Type the nine letters of her surname.~Koprowska~Deletrea K-O-P-R-O-W-S-K-A.
Which letter comes after the second O?~W|V|R~La segunda O va seguida de double-u, la letra W.
How many times do you hear the spelling?~Twice|Once|Three times~Primero lo dice Dorota y después la recepcionista lo repite.
Where is she from?~Poland|Portugal|Germany~Responde “I’m from Poland”.
What does she get?~A name card|A notebook|A room key~La persona de recepción dice “Here’s your name card”.
`),{track:'dorota'})
more(3,L,'Ben at the hotel',listen,rows(`
How many nights is the reservation for?~Four|Five|Two~Ben dice “for four nights”. For y four se pronuncian de manera parecida.
What is his surname?~Fischer|Fisher|Fletcher~Ben incluye una C al deletrear F-I-S-C-H-E-R.
Which document does she ask for?~A passport|A ticket|A bank card~“Can I have your passport, please?”
What does he say when he needs time?~Just a moment.|Here you go.|Sure.~Pide un momento para buscar su pasaporte.
What must he do next?~Sign|Pay|Phone a friend~“Can you sign here?” es una petición para que firme.
What is his room number?~12|20|2~La recepcionista dice “room twelve”.
Which floor is it on?~The second|The first|The third~“On the second floor” significa en la segunda planta.
Which word does Ben use for “lift”?~Elevator|Map|Key~Ben usa el equivalente estadounidense elevator.
What does she offer him?~A map|A coffee|A new passport~Pregunta “Would you like a map of London?”
Does he accept it?~Yes, he does.|No, he doesn’t.|He doesn’t answer.~“Yes, please” es una aceptación cortés.
`),{track:'hotel'})
fix(3,'Who owns it?',`
I’m Tina. ___ class is upstairs.~My~El posesivo de I es my.
The school is small. ___ name is Lake School.~Its~Its indica posesión sin apóstrofo.
Eva and I are here. This is ___ table.~our~Eva and I equivale a we.
Ben has a new passport. ___ surname is Fischer.~His~Ben se refiere a he.
You have two classes. Where are ___ books?~your~Your no cambia con el número de libros.
Meg is the new teacher. ___ students are adults.~Her~Meg equivale a she.
The students are in Class A. ___ teacher is June.~Their~Students es plural.
I have a dictionary. It’s in ___ bag.~my~El dueño es la persona que habla.
We’re in Group D. ___ classroom is blue.~Our~Our es nuestro o nuestra.
The hotel is new. ___ rooms are big.~Its~El poseedor es el hotel, singular.
`,textSub)
writeNew(3,'A new course','Escribe una ficha ficticia con nombre, apellido, país, materia y día. Después redacta cinco preguntas para conseguir esos datos de otra persona. Lee tu diálogo cambiando de papel.','First name • Surname • Country • Subject • Day\nWhat …? / How …? / Where …? / When …?','Nora · Bell · Ireland · History · Monday\nWhat’s your first name? How do you spell your surname? Where are you from? What’s your favourite subject? When is your history class?','He completado la ficha y las cinco preguntas.|He incluido una pregunta de deletreo.|He contestado en voz alta sin leer el modelo.',264)

readNew(4,'Three lost bags',687,`LOST PROPERTY • Wednesday

A · A small brown bag is under a chair in the café. There are two keys, a black wallet and a red notebook in it. The initials on the notebook are L.P.

B · A big black bag is on the bus. There is a phone charger in the front pocket. There are two cinema tickets in a blue diary. There isn’t a phone.

C · A small black bag is in Room 20. There is a tablet, a pair of glasses and an umbrella in it. The umbrella is blue. The tablet is in a green case.`,`
Which bag is on public transport?~B|A|C~B está en el autobús.
Which bag is in a classroom?~C|A|B~La bolsa C está en el aula 20.
Which bag has a way to charge a phone?~B|A|C~La B contiene un cargador en el bolsillo delantero.
I have a brown bag with two keys. Which is mine?~A|B|C~Hay dos llaves en la bolsa pequeña marrón.
How many tickets are in B?~Two|One|Three~Two cinema tickets significa dos entradas de cine.
Is the phone in the big bag?~No, it isn’t.|Yes, it is.|There are two.~El texto dice que hay un cargador, pero no un teléfono.
What is green?~The tablet case|The notebook|The umbrella~La funda, case, es verde. El paraguas es azul.
What has the initials L.P.?~A notebook|A wallet|A diary~Las iniciales están en el cuaderno rojo de A.
Which two bags are the same size?~A and C|A and B|B and C~A y C son small. B es big.
`)
fix(4,'One becomes two',`
one key → two ___~keys~Vocal antes de y. Se añade -s.
one city → two ___~cities~Consonante + y cambia a -ies.
one sandwich → two ___~sandwiches~Tras ch añadimos -es.
one class → two ___~classes~Añade -es tras la doble s.
one woman → two ___~women~Cambia la a por e y también la pronunciación.
one person → two ___~people~People es el plural habitual de person.
one child → two ___~children~Children es irregular y no termina en s.
one bus → two ___~buses^busses~El plural habitual añade -es.
one photo → two ___~photos~Photo añade solo -s.
one baby → two ___~babies~Baby acaba en consonante + y.
one box → two ___~boxes~Después de x escribimos -es.
one man → two ___~men~El plural cambia la vocal.
`,textSub)
orderNew(4,'At the counter',`
¿Son estas tus gafas?~Are/these/your/glasses/?~Glasses se usa en plural.
Esas son mis llaves.~Those/are/my/keys/.~Those señala un grupo lejano.
Aquello es un paraguas.~That/is/an/umbrella/.~That para singular y an ante sonido vocálico.
Esta es una cartera marrón.~This/is/a/brown/wallet/.~El color precede al sustantivo.
Estos son sus billetes (de ella).~These/are/her/tickets/.~Her no cambia en plural.
No es mi cargador.~It/isn’t/my/charger/.~It sustituye un objeto singular.
¿Es ese tu reloj?~Is/that/your/watch/?~That se refiere a un solo reloj.
Son unos auriculares caros.~They/are/expensive/headphones/.~No uses a en plural.
`)
writeNew(4,'Report a lost bag','Escribe dos notas de 20–25 palabras. Describe una bolsa perdida y su contenido. Contesta como la persona de objetos perdidos e incluye dos preguntas para comprobar los datos.','Bag • colour / size / place\nInside • three objects and one number\nReply • Is …? / Are …?','Hello. My bag is small and red. It’s on the bus. There are two keys, a wallet and a notebook in it.\n\nHi! There’s a red bag in the office. Is your wallet black? Are the keys in a blue case? Please call us.','He descrito la bolsa y el lugar.|He usado un plural y un artículo.|He contestado con una pregunta en singular y otra en plural.',703)
readNew(5,'Which room is right?',2615,`WINTER ROOMS • Price per night

GREEN ROOM • £45
It’s a small, quiet room. There’s one bed and a desk under the window. There isn’t a TV. The bathroom is next to the room.

BLUE ROOM • £65
This room is quite big. There are two beds. There’s a TV on the wall and a bathroom in the room. It’s on a busy street and it’s really noisy.

WHITE ROOM • £80
The room is big and quiet. There’s a double bed and a small bathroom. There are two lamps on the desk. There’s no TV.`,`
Which room is the cheapest?~Green|Blue|White~La verde cuesta 45 libras, menos que las otras dos.
I want two separate beds. Which room is best?~Blue|Green|White~Blue tiene dos camas. A double bed es una sola cama doble.
Which room has a desk under the window?~Green|Blue|White~Under indica debajo y se menciona en Green.
I need a quiet room with a bathroom inside. Which room?~White|Green|Blue~La blanca es tranquila y tiene baño propio.
Where is the TV?~On the wall|Under the desk|On the bed~La única televisión está en la pared de Blue.
Are there any lamps on the white room’s desk?~Yes, there are two.|No, there aren’t.|Yes, there’s one.~Hay dos lámparas sobre el escritorio.
I have £60. Which room can I pay for?~Only Green|Blue and Green|Only White~La verde es la única que cuesta menos de 60 libras.
Which two rooms have no TV?~White and Green|Green and Blue|White and Blue~Green y White indican que no hay televisor.
What’s the problem with Blue?~It’s noisy.|It’s small.|It’s dark.~Una calle con tráfico hace que la habitación sea ruidosa.
`)
fix(5,'A better description',`
There are a small desk.~There is a small desk^There’s a small desk~Desk es singular.
There is two old lamps.~There are two old lamps~Two lamps es plural.
It’s a room expensive.~It’s an expensive room^It is an expensive room~Expensive va delante de room y requiere an.
They’re greens chairs.~They’re green chairs^They are green chairs~Los colores no concuerdan en número.
The room very is cold.~The room is very cold~El verbo va delante de very cold.
Is there two windows?~Are there two windows?~Con dos ventanas se pregunta Are there…?
There isn’t any books.~There aren’t any books^There are not any books~Books necesita la forma plural negativa.
These chairs are quite comfortables.~These chairs are quite comfortable~Los adjetivos son invariables.
It’s an really big flat.~It’s a really big flat^It is a really big flat~Manda el primer sonido de really, una consonante.
The keys is on the desk.~The keys are on the desk~Las llaves son varias.
`)
more(5,V,'Opposites in context','Type the opposite. / Escribe el adjetivo contrario. La segunda frase te indica el contexto.',typed(`
This road is safe. That road is ___. (hay peligro)~dangerous~Safe y dangerous describen el riesgo.
This lift is slow. The new one is ___.~fast~Fast indica velocidad.
My old bag is heavy. This bag is ___.~light~Light aquí significa ligero.
The kitchen is clean. The bathroom is ___.~dirty~Dirty significa sucio.
My room is dark. Her room is ___. (con mucha luz)~light^bright~Light o bright describen una habitación con luz.
The café is full. The restaurant is ___.~empty~Empty significa vacío.
Your exercise is easy. Mine is ___.~difficult^hard~Hard y difficult significan difícil.
This building is old. That one is ___. (recién construido)~new~Para un edificio nuevo decimos new.
The first coffee is hot. The second is ___.~cold~Cold describe la temperatura baja.
This street is long. That street is ___.~short~Short significa corto cuando se habla de longitud.
`))
writeNew(5,'A room for a friend','Elige una habitación real o imaginaria. Escribe 40–55 palabras y léelas. Después cambia de sitio tres objetos y describe la nueva habitación sin mirar.','Place • size and colour\nObjects • on / in / under\nOne thing missing • There isn’t …','My room is quite small but it’s really comfortable. There’s a green lamp on the desk. There are two books in my bag and my shoes are under the bed. The walls are white. There isn’t a TV in my room.','He descrito el aspecto del lugar.|He combinado there is y there are.|He dicho dónde están tres objetos y qué falta.',731)
readNew(6,'Four messages in the snow',7075,`SATURDAY • Meet at the museum at 11

NOA • I’m outside the museum. My hands are really cold. My gloves are at home. Are you near the door?

JIM • I’m in the café next to the museum. I’m not cold now, but I’m really hungry. There’s a sandwich here for you, Noa.

RUTH • I’m at the wrong museum! I’m worried because it’s ten to eleven. My phone is at two per cent.

MO • I’m on the bus with two extra tickets. Don’t wait outside. Meet me in the café. Remember the sign at the museum. No food or drinks!`,`
Who needs gloves?~Noa|Ruth|Jim~Noa tiene las manos frías y los guantes en casa.
Who is in the wrong place?~Ruth|Noa|Mo~Ruth dice “the wrong museum”.
What time is it in Ruth’s message?~10.50|11.10|10.10~Ten to eleven son las once menos diez.
Who has extra tickets?~Mo|Jim|Ruth~Mo lleva dos entradas de más.
Who is hungry?~Jim|Mo|Ruth~Jim ha entrado en calor, pero tiene hambre.
Where is the sandwich for Noa?~At the café|On the bus|At home~Jim está en la cafetería con el bocadillo.
Why is Ruth worried?~The meeting is soon.|Her hands are cold.|She has no ticket.~Solo faltan diez minutos y está en otro museo.
Where does Mo want to meet now?~At the café|Outside the museum|On the bus~“Meet me in the café” cambia el lugar.
Is it OK to eat inside the museum?~No|Yes|Only before eleven~El cartel prohíbe comida y bebida.
`)
fix(6,'Feelings in English',`
I have cold.~I’m cold^I am cold~Para tengo frío usamos be cold.
She are thirsty.~She is thirsty^She’s thirsty~Con she usamos is.
We is tired.~We are tired^We’re tired~Con we usamos are.
He has hungry.~He’s hungry^He is hungry~El hambre se expresa con be hungry.
My feet is cold.~My feet are cold~Feet es plural.
His hand are hot.~His hand is hot~Hand es singular.
Are she happy?~Is she happy?~Invierte is y she.
They isn’t angry.~They aren’t angry^They are not angry^They’re not angry~They va con are not.
I not am worried.~I’m not worried^I am not worried~Not se coloca después de am.
Is your eyes blue?~Are your eyes blue?~Eyes es plural. Usamos are.
`)
orderNew(6,'Notices at the museum',`
No toques las fotos.~Don’t/touch/the/photos/.~Don’t + verbo expresa prohibición.
Por favor, cierra la puerta.~Please/close/the/door/.~Close es el verbo en forma base.
Espera aquí, por favor.~Wait/here,/please/.~Here indica el lugar.
No corras en el museo.~Don’t/run/in/the museum/.~Don’t run significa no corras.
Cuidado con la cabeza.~Mind/your/head/.~Mind avisa de un peligro.
Por favor, apaga el teléfono.~Please/turn off/your/phone/.~Turn off significa apagar.
No comas aquí.~Don’t/eat/here/.~Don’t precede a eat.
Lávate las manos.~Wash/your/hands/.~En inglés se usa el posesivo para las partes del cuerpo.
`)
writeNew(6,'Help a visitor','Una amiga está fuera del museo, tiene frío y hambre. Escríbele un mensaje de 35–45 palabras en inglés. Después explica en voz alta en español los tres avisos que aparecen aquí.','NO FOOD OR DRINKS • MIND THE STEP • PLEASE QUEUE HERE\nCafé • next to the museum / warm / open','Hi Sara! Are you cold? Come to the café next to the museum. It’s warm and there are sandwiches here. Please don’t take food into the museum. Be careful on the step and wait in the queue.\n\nNo se puede entrar con comida ni bebida. Cuidado con el escalón. Hay que hacer cola aquí.','He descrito cómo se siente mi amiga.|Le he dado indicaciones claras.|He transmitido los tres avisos en español.',1126)
readNew(7,'Read the notes',3233,`ON THE FRIDGE • From Sal
Hi Jo! The red box is for Leo and the blue one is for Kim. Please give the boxes to them. Don’t open the green box. It’s for you! Let’s open it together tonight.

ON THE DOOR • From Leo
Jo, I’m in the park with Kim. Please meet us at the library at five. Bring your English books. Don’t bring the boxes. They’re really heavy!

ON THE PHONE • From Kim
The library is closed today. Let’s meet at the station café instead. Same time. Please tell Sal.`,`
Who is the first note for?~Jo|Kim|Sal~Sal saluda a Jo al empezar la nota.
Which box belongs to Kim?~Blue|Red|Green~La azul es para Kim.
Who gets the green box?~Jo|Leo|Sal~“For you” se refiere a Jo.
When do Sal and Jo plan to open it?~Tonight|At five at the library|Tomorrow~Tonight significa esta noche.
Who does “us” mean in Leo’s note?~Leo and Kim|Jo and Sal|Leo and Jo~Leo escribe desde el parque con Kim.
What does Jo need to bring?~Books|Boxes|Food~Leo pide los libros y dice que las cajas pesan mucho.
Why does Kim change the plan?~The library is closed.|The train is late.|The café is closed.~La biblioteca está cerrada ese día.
Where is the final meeting?~At the station café|In the park|At the library~Instead indica que sustituye el plan anterior.
What time do they meet?~At five|At six|At four~Same time mantiene las cinco.
Who needs the new information?~Sal|Kim|Leo~El último mensaje pide “Please tell Sal”.
`)
fix(7,'Shorten the message',`
Call Sarah. → Call ___.~her~Sarah recibe la llamada. Se usa her.
Listen to Leo. → Listen to ___.~him~Tras to usamos him.
Help my friends and me. → Help ___.~us~Mis amigos y yo formamos el grupo us.
Take the keys. → Take ___.~them~Keys es plural.
Read this letter. → Read ___.~it~Letter es un objeto singular.
Please wait for Tom and Kim. → Please wait for ___.~them~Tras for usamos el pronombre objeto plural.
I’m lost. Can you help ___?~me~La persona que habla necesita ayuda.
Are you free? I want to see ___.~you~Si hablamos directamente con alguien, usamos you.
Don’t open the present. → Don’t open ___.~it~Present es singular.
Come with Anna and me. → Come with ___.~us~Anna and me equivale a us.
`,textSub)
orderNew(7,'A change of plan',`
Vamos a quedar en la estación.~Let’s/meet/at/the station/.~Let’s va seguido del verbo en forma base.
No lo abras todavía.~Don’t/open/it/yet/.~El pronombre it va detrás de open.
Dale el libro a él.~Give/the book/to/him/.~Después de to usamos him.
Por favor, llámala ahora.~Please/call/her/now/.~Her es el objeto de call.
No nos esperes.~Don’t/wait/for/us/.~Wait for es esperar a alguien.
Vamos a escucharlos.~Let’s/listen/to/them/.~Listen necesita to.
Envíame la foto.~Send/me/the/photo/.~Me indica quién recibe la foto.
No llegues tarde, por favor.~Don’t/be/late,/please/.~Usamos be con late.
`)
writeNew(7,'Three places, three notes','Redacta tres notas distintas de 15–20 palabras. Una da instrucciones, otra incluye una prohibición y la última propone un plan. Incluye it, them y us.','Desk • a key for Sam\nDoor • two bags for the teacher\nPhone • coffee with your friends','Sam, your key is on the desk. Take it with you and close the door, please.\n\nThe two blue bags are for our teacher. Please don’t open them. Leave them here.\n\nHi, Ali! Let’s have a coffee at five. Meet us at the café near the park.','He adaptado la nota a cada lugar.|He escrito una orden, una prohibición y una propuesta.|He usado it, them y us para evitar repeticiones.',2204)
readNew(8,'The flat on King Street',731,`I’m Sara. I live in a flat with Rob and Jay. We all work in the city, but we have different days off.

I don’t work on Mondays. I read in the morning and I go to the cinema with Jay in the evening. Rob works at home on Mondays. He has a desk in the kitchen. He doesn’t like the cinema.

Jay studies German on Fridays. He plays tennis with Rob on Sundays. I don’t play because I work on Sundays. At night, we all eat together. Rob cooks, Jay does the washing-up and I clean the kitchen.`,`
How many people live in the flat?~Three|Two|Four~Sara comparte piso con Rob y Jay.
Does Sara work on Mondays?~No, she doesn’t.|Yes, she does.|Only at home.~Su día libre es el lunes.
Who goes to the cinema with Sara?~Jay|Rob|Nobody~En la primera parte del lunes lee. Por la noche va con Jay.
Where does Rob work on Mondays?~In the kitchen|At the cinema|In an office in town~Su escritorio está en la cocina y trabaja desde casa.
Which language does Jay study?~German|French|Spanish~Jay studies German on Fridays.
Who plays tennis together?~Jay and Rob|Sara and Jay|Sara and Rob~He se refiere a Jay y se menciona a Rob.
Why doesn’t Sara play?~She works that day.|She hates sport.|She studies German.~Trabaja los domingos y coincide con el partido.
Who cooks the meal?~Rob|Jay|Sara~Rob cooks equivale a Rob cocina.
What does Jay do after dinner?~He washes the dishes.|He cooks.|He cleans the kitchen.~Does the washing-up significa fregar los platos.
`)
fix(8,'Tell me about Leo',`
I live in Huelva.~Leo lives in Huelva~Live añade -s.
I study English.~Leo studies English~Consonante + y cambia a -ies.
I go to work by bus.~Leo goes to work by bus~Go cambia a goes.
I have a new phone.~Leo has a new phone~Have tiene la forma irregular has.
I don’t drive.~Leo doesn’t drive^Leo does not drive~Doesn’t va seguido de drive sin s.
I watch TV at night.~Leo watches TV at night~Watch termina en ch y añade -es.
I don’t eat meat.~Leo doesn’t eat meat^Leo does not eat meat~Usa doesn’t + eat en tercera persona.
I play tennis on Fridays.~Leo plays tennis on Fridays~Vocal + y solo añade -s.
I do housework on Mondays.~Leo does housework on Mondays~Do cambia a does como verbo principal.
I don’t work on Sundays.~Leo doesn’t work on Sundays^Leo does not work on Sundays~Después de doesn’t va la forma base.
`,'Replace I with Leo. / Reescribe cada oración completa empezando por Leo. Conserva la afirmativa o la negativa.')
more(8,L,'Dictation · 12 actions','Listen and type each phrase. / Escucha y escribe la expresión completa en inglés. Después repítela al mismo ritmo.',[1,2,4,5,6,8,13,16,17,18,20,22].map((n,i)=>{const a=verb[n-1];clips['action'+i]=a.audio;return Q('Phrase '+(i+1),a.en,a.es+' · '+a.ipa,{sound:'action'+i})}),{lines:[],dict:verb})
writeNew(8,'Two different days','Escribe dos párrafos cortos de 25–30 palabras. Describe tu día libre y el de Leo. Da una razón con because y lee los dos párrafos remarcando los verbos que cambian.','Me • morning / afternoon / evening\nLeo • no car / cinema / music / no TV','I don’t work on Fridays. I read in the morning and I play tennis in the afternoon. At night I cook dinner because I love food.\n\nLeo doesn’t have a car. He goes to the cinema by bus. He listens to music in the evening, but he doesn’t watch TV.','He hablado de dos rutinas distintas.|He combinado don’t y doesn’t.|He revisado las terminaciones de los verbos de Leo.',3132)
more(9,L,'Guess the job by ear','Listen and type the job. / Escucha la profesión y escríbela en inglés. El artículo es opcional. Repítela marcando la sílaba fuerte.',[1,2,8,9,10,11,13,14,15,16,17,24,26,28,30].map((n,i)=>{const a=job[n-1];clips['work'+i]=a.audio;return Q('Job '+(i+1),a.en,a.es+' · '+a.ipa,{sound:'work'+i,alts:[a.en.replace(/^an? /,'')]})}),{lines:[],dict:job})
fix(9,'Interview corrections',`
Where does she works?~Where does she work?~Después de does el verbo work va sin s.
Does they work here?~Do they work here?~They requiere el auxiliar do.
Are you a engineer?~Are you an engineer?~Engineer empieza por un sonido vocálico.
He’s doctor.~He’s a doctor^He is a doctor~Profesión singular con a o an.
Does Ben is a pilot?~Is Ben a pilot?~Con be invertimos el orden sin usar does.
Do your sister drive?~Does your sister drive?~Your sister equivale a she.
She don’t wear a uniform.~She doesn’t wear a uniform^She does not wear a uniform~Usa doesn’t con she.
What do he do?~What does he do?~Cambia el auxiliar. El segundo do se mantiene.
Does Rosa speaks French?~Does Rosa speak French?~La tercera persona ya está en does.
They are a nurses.~They are nurses^They’re nurses~En plural no usamos el artículo a.
`)
readNew(9,'Find a Saturday job',3020,`SATURDAY JOBS • London

CITY TOURS
We need a guide. You speak English and Spanish and you like walking. No car necessary. Saturdays from nine to one.

OAK CAFÉ
We need a waiter from one to five. You work with a team. Lunch is free. Please wear a white shirt.

BOOK CORNER
We need a shop assistant from five to eight. We sell books in English. You work alone. The shop is next to the bus station.

Eva speaks Spanish and English but she works in the afternoon. Ali loves books and he’s free after four. Finn likes people and he’s free at lunchtime.`,`
Which job is outdoors?~Guide|Waiter|Shop assistant~El puesto de guía requiere caminar en las visitas.
Who needs two languages?~The guide|The waiter|The shop assistant~City Tours pide inglés y español.
Does the guide need a car?~No|Yes|Only on Saturdays~No car necessary significa que no hace falta coche.
Where do you get a meal at no extra cost?~Oak Café|Book Corner|City Tours~Lunch is free indica que se incluye la comida.
Who wears a white shirt?~The waiter|The guide|The shop assistant~El anuncio de la cafetería pide camisa blanca.
Which job is three hours long?~Book Corner|City Tours|Oak Café~De cinco a ocho son tres horas.
Which job is right for Eva?~Guide|Shop assistant|Waiter~Habla los dos idiomas y solo tiene libre la mañana.
Which job is right for Ali?~Shop assistant|Guide|Waiter~Le gustan los libros y puede trabajar a partir de las cuatro.
Which job is right for Finn?~Waiter|Guide|Shop assistant~Puede trabajar a mediodía y le gusta estar con gente.
`)
writeNew(9,'Interview a neighbour','Escribe una entrevista con cinco preguntas y cinco respuestas sobre un trabajo. Después presenta al personaje con tres frases en tercera persona.','Name • Job • Where? • Languages? • Uniform? • Weekends?','What do you do? I’m a guide. Where do you work? In London. Do you speak French? Yes, I do. Do you wear a uniform? No, I don’t. Do you work on Sundays? Yes, I do.\n\nLily is a guide. She speaks French and works on Sundays. She doesn’t wear a uniform.','He hecho cinco preguntas diferentes.|He respondido con frases o respuestas breves correctas.|He presentado al personaje en tercera persona.',1819)
readNew(10,'Choose a club',942,`THE WINTER CLUB • Free activities

MONDAY • Photo walk, 4–5 p.m.
Meet at the bridge. Bring a phone or a camera. We take pictures of the city lights. Ana is our guide. No cars, please!

WEDNESDAY • Music night, 7–9 p.m.
Meet in the library. You don’t need an instrument. Some people play the guitar and other people sing. Our teacher is Lee.

SATURDAY • Book café, 10–11 a.m.
Bring a short book in English. We read together and talk about it. We meet at Green Café. The club is free, but coffee is £2.`,`
Which activity takes two hours?~Music night|Photo walk|Book café~De siete a nueve hay dos horas.
You only have a phone. Which activity mentions it?~Photo walk|Music night|Book café~Un teléfono sirve como cámara en el paseo.
Where do people take photos?~In the city|In the library|Inside Green Café~Se fotografían las luces de la ciudad.
Who helps on Monday?~Ana|Lee|The librarian~Ana hace de guía en el paseo.
Can a person without a guitar join on Wednesday?~Yes|No|Only on Monday~No hace falta un instrumento. Se puede cantar.
Which activity takes place in the morning?~Book café|Music night|Photo walk~Diez a once a.m. es por la mañana.
What do people bring on Saturday?~A book in English|An instrument|A camera~Se pide un libro corto en inglés.
What costs £2?~A coffee|Club membership|A walk~El club es gratis, pero el café cuesta dos libras.
Which two days have activities after 3 p.m.?~Monday and Wednesday|Monday and Saturday|Wednesday and Saturday~Lunes a las cuatro y miércoles a las siete de la tarde.
`)
fix(10,'Ask the right question',`
___ do you live? — In Oxford.~Where~La respuesta es un lugar.
___ do you meet? — My friends.~Who~La respuesta son personas.
___ do you study? — On Tuesdays.~When~Una expresión de tiempo responde a When.
___ do you go there? — Because it’s quiet.~Why~Because introduce la razón.
___ people are in your club? — Twelve.~How many~People es contable en plural.
___ do you prefer, tea or coffee? — Coffee. (elige entre dos, W-h-i…)~Which~Which elige entre opciones concretas.
___ films do you watch? — Comedies. (tres palabras)~What kind of^What type of~Comedies es un tipo de película.
___ do you do? — I’m a nurse.~What~What do you do pregunta por la profesión.
___ does it start? — At eight. (dos palabras)~What time~Para la hora exacta usamos What time.
___ is a ticket? — Six pounds. (dos palabras)~How much~Para preguntar el precio se usa How much.
`,textSub)
more(10,G,'Two messages, four connectors','Complete with and, but, or or because. / Escribe and, but, or o because. Fíjate en la relación indicada.',typed(`
I’m free on Friday ___ I work on Saturday. (contraste)~but~But introduce el contraste entre estar libre y trabajar.
Do you prefer a film ___ a concert? (alternativa)~or~Or une alternativas.
Let’s walk ___ the bus is expensive. (motivo)~because~Because explica la decisión.
I play tennis ___ I swim too. (suma)~and~Too refuerza la idea de añadir otra actividad.
Does she study French ___ German? (elección)~or~Or presenta una elección entre idiomas.
I love music ___ I don’t play an instrument. (contraste)~but~Gustar la música y no tocar un instrumento se contrastan con but.
I like the book ___ it’s funny. (causa)~because~It’s funny explica qué le gusta del libro.
He sings ___ plays the guitar. (suma)~and~Los dos verbos comparten el sujeto he.
I want to go ___ I’m really tired. (contraste)~but~Cansancio y ganas de ir se contraponen.
Coffee ___ tea? (elección)~or~Or se usa también en preguntas breves.
`))
writeNew(10,'Invite a classmate','Redacta una invitación a una de las actividades del club y una respuesta que proponga un cambio. Escribe 25–30 palabras por mensaje. Practica ambos papeles.','Invitation • what / when / where / why\nReply • one problem / another idea / one question','Hi, Jo! Do you like music? Let’s go to the library on Wednesday at seven. I like this club because we sing together. Are you free?\n\nHi! I love music, but I work on Wednesday evenings. I’m free on Saturday. Do you want to go to the book café with me?','He propuesto un lugar y una hora.|He justificado una preferencia y añadido un contraste.|La respuesta ofrece otra opción y termina con una pregunta.',6876)
more(11,L,'Ben orders coffee',listen,rows(`
What does Ben order first?~An espresso|A tea|A latte~La primera petición es “Can I have an espresso, please?”.
Does he want a single or a double?~A double|A single|He doesn’t say.~Ben elige double, un café doble.
What does he want to eat?~A brownie|A sandwich|A muffin~Oyes “And a brownie, please”.
Which question introduces the second order?~Anything else?|How much is that?|Do you want a receipt?~Anything else ofrece añadir algo.
What’s his second drink?~A latte|Another espresso|Water~Pide un latte después del brownie.
What kind of milk does he ask for?~Oat milk|Soya milk|Cow’s milk~Oat milk es leche de avena.
What size is the latte?~Large|Regular|Small~Ben elige large, el tamaño grande.
Where does he want to have the order?~Outside the café|At a table inside|At the counter~To take away indica que se lo lleva.
How much is everything?~£12.45|£12.55|£10.45~Twelve pounds forty-five son 12,45 libras.
Does he want a receipt?~No|Yes|He doesn’t answer.~La última respuesta es “No, thank you”.
`),{track:'cafe'})
fix(11,'Write the time',`
8.00~eight o’clock^eight~O’clock se usa con las horas en punto.
3.05~five past three^five minutes past three~Cinco minutos después de las tres.
7.15~a quarter past seven^quarter past seven^fifteen past seven~Un cuarto de hora después de las siete.
12.20~twenty past twelve^twenty minutes past twelve~Veinte minutos después de las doce.
2.30~half past two~Media hora después de las dos.
6.35~twenty-five to seven^twenty-five minutes to seven~Faltan 25 minutos para las siete.
9.40~twenty to ten^twenty minutes to ten~Faltan veinte minutos para las diez.
10.45~a quarter to eleven^quarter to eleven^fifteen to eleven~Falta un cuarto de hora para las once.
4.50~ten to five^ten minutes to five~Faltan diez minutos para las cinco.
11.55~five to twelve^five minutes to twelve~Faltan cinco minutos para las doce.
`,'Write the time in words using past or to. / Escribe la hora con palabras sin It’s. Usa past o to cuando corresponda.')
orderNew(11,'Build a café conversation',`
¿Qué le gustaría?~What/would/you/like/?~Would va antes de you.
¿Me pone un té, por favor?~Can/I/have/a tea,/please/?~Can I have…? sirve para pedir.
¿Normal o grande?~Regular/or/large/?~Or ofrece tamaños alternativos.
Con leche de avena, por favor.~With/oat/milk,/please/.~Oat se coloca delante de milk.
¿Para tomar aquí o para llevar?~To have/here/or/take away/?~Take away significa llevarse el pedido.
¿Cuánto es eso?~How much/is/that/?~How much pregunta por el precio.
¿Quiere un recibo?~Do/you/want/a receipt/?~Do inicia la pregunta con want.
No, gracias.~No,/thank/you/.~Es una manera cortés de rechazar algo.
`)
writeNew(11,'Your café receipt','Escribe un diálogo de ocho intervenciones. Pide dos bebidas y algo de comer. Incluye el total y la vuelta de £10. Léelo dos veces cambiando un producto y los importes.','Menu • Tea £2 / Latte £3 / Espresso £2.50 / Brownie £2.25\nTo have here or take away? • Cash £10','What would you like? — A tea and a latte, please.\nAnything else? — A brownie, please.\nTo have here or take away? — To have here. How much is that?\nThat’s £7.25, please. — Here’s £10.\nHere’s your change, £2.75. — Thank you!','He incluido dos bebidas y comida.|He usado una fórmula de cortesía y he indicado dónde lo tomo.|He leído los precios y recalculado la vuelta del segundo pedido.',1565)
readNew(12,'The last day in London',2059,`A message from Sam

Hi Pat! It’s Friday, our last day in London. My train is at seven this evening. Your train is at half past seven. Our bags are at the hotel, under the reception desk. I have the tickets in my wallet.

At two I meet my English teacher at the city museum. She’s from Italy and she loves art. At four I meet Ben at the café opposite the station. Ben works there, but Friday is his day off.

Please bring my red notebook to the café. Don’t bring the green one. That’s your notebook! Let’s get our bags at half past five and walk to the station together.`,`
Whose train is first?~Sam’s|Pat’s|They leave together.~Sam sale a las siete y Pat a las siete y media.
Where are the bags?~Under the reception desk|At the station|In a hotel room~Están bajo el mostrador del hotel.
Who has the tickets?~Sam|Ben|Pat~Sam escribe “I have the tickets in my wallet”.
Where is the first meeting?~At the museum|At the hotel|At the café~A las dos queda con su profesora en el museo.
Where is the teacher from?~Italy|Spain|England~She se refiere a la profesora, que es de Italia.
Does Ben work on Friday?~No|Yes|Only in the morning~Friday is his day off indica que libra el viernes.
Which notebook does Sam need?~Red|Green|Blue~Sam pide el rojo. El verde es de Pat.
Where is the café?~Opposite the station|Inside the station|Next to the hotel~Opposite significa enfrente.
When do they get the bags?~5.30 p.m.|4.30 p.m.|7 p.m.~Half past five es las cinco y media.
How do they go to the station?~On foot|By taxi|By bus~Walk significa ir andando.
`)
fix(12,'Twelve things to fix',`
I are from Huelva.~I am from Huelva^I’m from Huelva~I va con am.
Where they are from?~Where are they from?~Are va antes de they.
She’s a artist.~She’s an artist^She is an artist~Artist comienza por sonido vocálico.
Those is my glasses.~Those are my glasses~Those y glasses son plurales.
There are a lamp on the desk.~There is a lamp on the desk^There’s a lamp on the desk~A lamp es singular.
They have two cars red.~They have two red cars~El color va delante del nombre.
Please listen to I.~Please listen to me~Usamos me detrás de una preposición.
Let’s to go home.~Let’s go home~Let’s va seguido del verbo sin to.
She study history.~She studies history~Consonante + y cambia a -ies.
He doesn’t plays tennis.~He doesn’t play tennis^He does not play tennis~La marca de tercera persona está en doesn’t.
Where do Sara work?~Where does Sara work?~Sara se combina con does.
Do you play guitar? (añade el artículo)~Do you play the guitar?~Usamos the con el instrumento en la expresión de clase.
`)
more(12,L,'Final dictation','Listen and write. / Escribe lo que oyes en inglés. Para las profesiones puedes incluir el artículo. Lee las respuestas con el audio.',[verb[1],job[2],verb[9],job[5],verb[4],job[18],verb[11],job[23],verb[19],job[7],verb[22],job[21]].map((a,i)=>{clips['final'+i]=a.audio;return Q('Audio '+(i+1),a.en,a.es+' · '+a.ipa,{sound:'final'+i,alts:[a.en.replace(/^an? /,'')]})}),{dict:[...verb,...job]})
writeNew(12,'Two messages from Huelva','Escribe una postal de 35–45 palabras en inglés sobre tu estancia y una nota de 20–25 palabras en español para que Pat sepa dónde están las bolsas, cuándo recogerlas y qué llevar.','Postcard • London / hotel / favourite place / new friend\nFor Pat • bags under reception desk / 5.30 p.m. / red notebook','Hi from London! Our hotel is small but it’s very quiet. I love the museum because the pictures are beautiful. My new friend Ben is a waiter. He likes music and plays the guitar. See you soon!\n\nPat, las bolsas están debajo del mostrador de recepción. Hay que recogerlas a las cinco y media. Lleva el cuaderno rojo de Sam.','He descrito el hotel y presentado a alguien.|He dado una razón para elegir un lugar.|He transmitido los tres datos prácticos en español.',2058)
for(const t of tasks.filter(t=>t.dict))t.lines=t.qs.map((q,i)=>({who:'Audio '+(i+1),en:q.key,es:t.dict.find(v=>v.en===q.key).es,ipa:t.dict.find(v=>v.en===q.key).ipa.replaceAll('/',''),sound:q.sound}))
// Fold the new sessions into the old day menu without changing bookmarks.
const sequences=[
 [1,2,3,45,47,46,48],[4,5,6,49,7,50,51,52],[8,9,10,53,55,54,11,56],[12,13,14,57,58,59,60],
 [15,16,17,18,61,63,62,64],[19,20,21,65,66,67,68],[22,23,69,70,71,24,72],[25,26,27,73,75,74,28,76],
 [29,30,31,77,79,78,32,80],[33,34,35,36,81,83,82,84],[37,38,39,85,87,86,40,88],[41,42,89,91,90,43,92,44]]
for(let [i,ids] of sequences.entries()){
 days[i].list=ids.map(byID)
 for(let t of days[i].list)t.mins=t.shadow?5:t.workshop?6:t.kind===S?3:t.kind===W?5:t.track?4:t.kind===L?3:t.id===39?2:t.kind===R?3:t.qs[0]?.parts?3:t.qs.filter(q=>!q.options).length>=7?4:2
 days[i].minutes=days[i].list.reduce((n,t)=>n+t.mins,0)
}
const routeOrder=days.flatMap(d=>d.list)

