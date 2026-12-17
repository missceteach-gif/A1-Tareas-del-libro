const photos={...p0,...p1,...p2,...p3,...p4}, clips={...tracks,...dialogs,...endings}
const days=[],tasks=[]
const day=(name,es,pic,u)=>days.push({name,es,pic,u,list:[]})
function add(kind,title,sub,qs,more={}){
 const d=days.at(-1), id=tasks.length+1
 const a={kind,title,sub,qs,id,d:days.length,...more}
 d.list.push(a);tasks.push(a)
}
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function Q(prompt,ans,why='',extra={}){let [key,...other]=ans.split('|');return {prompt,key,options:other.length?[key,...other]:null,why,...extra}}
const rows=t=>t.trim().split('\n').map(s=>Q(...s.split('~')))
const order=t=>t.trim().split('\n').map(s=>{let [prompt,parts,why]=s.split('~');return Q(prompt,parts.replaceAll('/',' '),why,{parts:parts.split('/')})})
const G='Grammar',V='Vocabulary',L='Listening',R='Reading',S='Speaking',W='Writing'
const choice='Choose the correct answer. / Elige la respuesta correcta.',sort='Tap the words in order. / Pulsa las palabras en orden. Toca una palabra para devolverla.',read='Read and choose. / Lee el texto y elige la respuesta correcta.'
const listen='Listen twice and choose. / Escucha dos veces y elige la respuesta correcta.'
function pictureQuiz(set,ids,prompt){
 return ids.map((n,i)=>{let v=set[n-1],others=[set[(n+3)%set.length],set[(n+10)%set.length]]
 return Q(prompt,[v,...others].map(x=>x.en).join('|'),v.en+' '+(v.ipa||'')+' · '+v.es,{img:v.img,sprite:v.bank? v.pic:0,wordSound:v.audio})})
}
day('Hello, London!','Saludos, días y números',277,'1A')
add(G,'Nice to meet you',choice,rows(`
8 a.m. • “___, I’m Sam.”~Good morning|Good night|Good evening~A las ocho de la mañana saludamos con «Good morning».
“Hi! How are you?”~Fine, thanks. And you?|I’m from Italy.|It’s Friday.~«How are you?» pregunta cómo estás.
“This is Ella.” “___”~Nice to meet you, Ella.|Good night, Ella.|You’re welcome, Ella.~Al conocer a alguien decimos «Nice to meet you».
I ___ here for the English course.~am|are|is~Con I usamos am. La forma corta es I’m.
My name ___ Ben.~is|are|am~El sujeto es «my name», singular, como it.
Ella and I are students. ___ are in Room 6.~We|They|You~Ella y yo formamos un «nosotros».
Two people, one taxi. “___ you both ready?”~Are|Am|Is~Con you, tanto singular como plural, usamos are.
“Good night!” “___”~See you tomorrow!|Nice to meet you!|Good afternoon!~«Good night» sirve para despedirse al final del día.
`))
add(V,'A week in London','Complete the week. / Completa los días y los números. Escribe en inglés cuando no haya opciones.',rows(`
Monday, ___, Wednesday~Tuesday~El martes va entre el lunes y el miércoles. Los días llevan mayúscula.
The day after Wednesday is ___.~Thursday|Tuesday|Saturday~El día después del miércoles es el jueves.
Thursday, ___, Saturday~Friday~Viernes se escribe Friday.
The weekend is Saturday and ___.~Sunday~El fin de semana termina el domingo.
Room 12~twelve|twenty|two~12 se lee twelve. Twenty es 20.
Bus 48~forty-eight|fourteen|eighty-four~Primero la decena, forty, y después eight.
Room 100~one hundred|ten|one thousand~100 es one hundred o a hundred.
0, 5, 10, ___, 20~fifteen|fifty|five~Al sumar cinco a ten obtenemos fifteen.
`))
add(L,'Thirteen or thirty?', 'Listen to each number. / Escucha cada número y elige la cifra.', [2,1,5,0,4,3].map(i=>Q('Which number?',[13,30,15,50,19,90][i]+'|'+[30,13,50,15,90,19][i],['thirTEEN','THIRty','fifTEEN','FIFty','nineTEEN','NINEty'][i]+' · Fíjate en la sílaba fuerte y en la n final de -teen.',{sound:'num'+i})))
day('At the hotel','Países, preguntas y datos personales',7058,'1B')
const flags=[['France','French',['#153d80','white','#ec3034']],['Italy','Italian',['#008c45','white','#cd212a']],['Germany','German',['#191919','#d71920','#ffce00'],1],['Ireland','Irish',['#169b62','white','#ff883e']],['Japan','Japanese'],['Poland','Polish',['white','#dc143c'],1],['Spain','Spanish'],['Brazil','Brazilian']]
add(V,'Passports, please','Look at each flag. / Mira la bandera y decide si necesitas el país o la nacionalidad.',flags.map(([country,nat],i)=>{let n=[0,3,5,6].includes(i)?1:0;return Q(n?'I’m ___.':'I’m from ___.',[flags[i][n],flags[(i+2)%8][n],flags[i][1-n]].join('|'),country+' → '+nat+'. '+(n?'Aquí describimos la nacionalidad.':'Después de from usamos el país.'),{flag:i})}))
add(G,'Is this your room?',sort,order(`
¿De dónde sois?~Where/are/you/from/?~En las preguntas con be, are va antes de you.
¿Es ella de Brasil?~Is/she/from/Brazil/?~She va después de is.
No son de Londres.~They/aren’t/from/London/.~Are not se contrae en aren’t.
¿Es esta tu llave?~Is/this/your/key/?~This se refiere a una sola llave cercana.
No estoy en la habitación 16.~I’m/not/in/Room 16/.~La forma negativa de I’m es I’m not.
¿Son ingleses?~Are/they/English/?~Las nacionalidades empiezan por mayúscula.
No, él no lo es.~No,/he/isn’t/.~En la respuesta corta negativa podemos contraer is not.
`))
add(L,'Two visitors',listen,rows(`
What’s the woman’s first name?~Karen|Kate|Carol~Oyes «My name’s Karen…». First name es el nombre de pila.
Her surname is …~Jansen|Janson|Jensen~Deletrea J-A-N-S-E-N. La segunda letra es A.
What’s the man’s first name?~Peter|Paul|Patrick~Se presenta con «And I’m Peter…».
His surname is …~Iveson|Iverson|Ivison~Deletrea I-V-E-S-O-N, sin R.
Where are they from?~The UK|The US|Canada~«We’re from the UK». We incluye a los dos.
What does the woman give them?~Name cards|Room keys|Passports~Al final les da sus tarjetas identificativas, «name cards».
`),{track:'names',script:`Hello. What are your names, please?
My name’s Karen Jansen.
How do you spell your surname, please?
It’s J-A-N-S-E-N.
Right.
And I’m Peter Iveson. That’s I-V-E-S-O-N.
OK. And where are you from?
We’re from the UK.
OK. Here are your name cards.
Thank you very much.`,help:'first name · nombre / surname · apellido / give · dar'})
add(R,'A late arrival',read,rows(`
Who is at the hotel now?~Mia|Jo|Max~Mia escribe «I’m at the hotel now».
Where is Jo?~At the station|At the hotel|At the café~Mia pregunta por la estación y Jo confirma «Yes, I am».
What’s their room number?~18|80|8~Mia corrige el número de la reserva. «It’s 18».
Where is the second key?~At reception|In the room|At the café~Jo tiene que pedir su llave en recepción.
Which day is breakfast at eight?~Sunday|Saturday|Friday~El mensaje dice «Tomorrow is Sunday» y después menciona el desayuno de mañana.
`),{story:`SATURDAY  •  9.15 p.m.
Mia — Hi Jo! I’m at the hotel now. Are you still at the station?
Jo — Yes, I am. Is our room number 80?
Mia — No, it isn’t. It’s 18. I have one key. Your key is at reception. Ask for Room 18.
Jo — Thanks! Is the hotel café open?
Mia — No, it’s closed. Tomorrow is Sunday and breakfast is at eight. See you soon!`,help:'still · todavía / ask for · pide / closed · cerrado',photo:2615})
day('Back to class','Aula, posesivos y deletreo',264,'1C')
add(V,'In the classroom',choice,rows(`
«Trabajad en parejas».~Work in pairs.|Stand up.|Listen and repeat.~A pair son dos personas.
«Mirad la pizarra».~Look at the board.|Open your books.|Close your books.~Con look usamos at para indicar qué mirar.
You don’t understand. What do you say?~Sorry, could you repeat that?|Nice to meet you.|Sit down, please.~Repeat pide que la otra persona lo diga otra vez.
«¿Cómo se escribe?»~How do you spell it?|How are you?|Where are you from?~Spell significa deletrear.
Numbers and problems • 12 + 8~Maths|Art|History~Maths es matemáticas en inglés británico.
Countries, maps and cities~Geography|Music|Art~En Geography estudiamos mapas y países.
Paintings and colours~Art|Maths|English~Art es la asignatura de arte.
The past • London in 1666~History|Music|Maths~History estudia el pasado.
`))
add(G,'Whose notebook?',choice,rows(`
I’m Eva. This is ___ notebook.~my|I|her~My acompaña al sustantivo. I es el sujeto.
You’re in Room 7. Is this ___ pen?~your|you|our~El posesivo para you es your.
Tom is English. ___ school is in London.~His|He|Her~Tom → he → his.
Sara is in class. ___ bag is here.~Her|She|His~Sara → she → her.
The school is new. ___ name is Snow Hill.~Its|It’s|Her~Its indica posesión. It’s significa it is.
We’re students. ___ teacher is Alex.~Our|Their|We~We → our, nuestro o nuestra.
Dan and Liz are here. These are ___ books.~their|they|our~They → their. No cambia en plural.
`))
add(L,'Six secret words','Listen and type the words. / Escribe las palabras que oigas deletrear. «Double» indica una letra repetida.', ['yellow','please','green','class','teacher','student'].map((w,i)=>Q('Word '+(i+1),w,w.toUpperCase().split('').join(' – ')+' · '+['amarillo','por favor','verde','clase','docente','estudiante'][i],{sound:'spell'+i})))
add(S,'Check in at reception','Play the guest. / Haz de huésped. Contesta en voz alta al recepcionista con datos inventados.',[],{photo:605,story:'Receptionist\nGood evening. What’s your name?\nHow do you spell your surname?\nWhere are you from?\nWhat’s your phone number?\nHere’s your key. Room 16.',checks:['He saludado y he dicho mi nombre.','He deletreado mi apellido y dicho mi país.','He dado el número cifra a cifra y he dado las gracias.'],model:'Good evening. I’m Alex Fox. F-O-X. I’m from Spain. My number is zero seven, two one, five five, three six. Thank you. Good night!'})
day('Lost property','Objetos, artículos y plurales',703,'2A')
add(V,'What’s in the bag?','Look and choose. / Identifica los objetos de las fotos.',pictureQuiz(bank['2a'],[11,7,23,14,10,19,2,6,16,5,8,25],'What can you see?'))
add(G,'This one or those?',choice,rows(`
Here, in my hand • ___ is my ticket.~This|These|Those~This señala una cosa cercana.
Over there, near the door • ___ are my bags.~Those|That|These~Those señala varias cosas lejanas.
Here on my desk • ___ are your keys.~These|This|Those~These es plural y cercano.
Over there • Is ___ your bike?~that|these|this~That señala una sola cosa lejana.
It’s ___ umbrella.~an|a|two~Umbrella empieza por un sonido vocálico.
It’s ___ European passport.~a|an|two~European empieza por el sonido consonántico /j/, como you.
I have a phone. ___ phone is red.~The|An|A~Ya sabemos de qué teléfono hablamos.
One dictionary, two ___.~dictionaries|dictionarys|dictionaryes~Consonante + y cambia a -ies.
One box, three ___.~boxes|boxs|boxies~Después de x añadimos -es.
`))
add(L,'One or more?','Listen and choose the plural. / Escucha y elige cómo se escribe el plural. Repite cada palabra.',[
['bag','bags|bages|bag','La s de bags suena /z/.'],['watch','watches|watchs|watch','Tras ch, -es añade una sílaba /ɪz/.'],['diary','diaries|diarys|diary','La y cambia a -ies. La terminación suena /z/.'],['man','men|mans|man','Cambia la vocal de /æ/ a /e/.'],['woman','women|woman|womans','Women empieza por /wɪ/, como win.'],['child','children|childs|child','Es irregular, sin s final.'],['person','people|peoples|person','Para varias personas usamos people.']
].map(([p,a,w],i)=>Q('One '+p+' → two …',a,w,{sound:'pl'+i})))
day('Photo detectives','Lugares, colores y descripciones',687,'2A–2B')
add(R,'The lost property office','Look closely. True or false? / Busca las pistas en la foto. Amplíala si lo necesitas.',[
['There is a camera on the top shelf.',1,'Está arriba a la izquierda, sobre el mueble.'],['There are two laptops.',0,'Solo se ve un portátil, debajo de los vestidos.'],['The radio is red.',1,'La radio roja está en la parte izquierda.'],['The red bag is under the green bag.',0,'Es al revés. The red bag is on the green bag.'],['The umbrella is blue and white.',0,'Tiene rayas rojas y blancas.'],['There is a phone on the desk.',1,'El móvil está al lado de los relojes.'],['There are three watches on the desk.',1,'Hay dos relojes metálicos y uno con correa clara.'],['The blue diary is under the red diary.',0,'El azul está encima. The blue diary is on the red diary.']
].map(([p,b,w])=>Q(p,b?'True|False':'False|True',w)),{photo:687,full:true,help:'shelf · estante / desk · escritorio / diary · agenda / top · superior'})
add(G,'Where are my things?',choice,rows(`
A single lamp • ___ a lamp on the desk.~There is|There are|Are there~Para indicar que hay una sola cosa, usamos there is.
Two tickets • ___ two tickets in my bag.~There are|There is|Is there~Tickets es plural.
¿Hay un bolígrafo?~Is there a pen?|Are there a pen?|There is a pen?~En pregunta, is va antes de there.
There ___ any keys in my pocket.~aren’t|isn’t|is~Keys es plural y la oración es negativa.
Dentro del bolso • The wallet is ___ the bag.~in|on|under~In indica que está dentro.
Debajo de la silla • My charger is ___ the chair.~under|on|in~Under indica una posición inferior.
Encima del libro • My glasses are ___ the book.~on|in|under~On señala contacto con la superficie.
“Are there two beds?” “Yes, ___.”~there are|they are|there is~Una pregunta con are there se responde con there are.
`))
add(V,'Colour notes','Choose a colour or its opposite. / Identifica el color o el adjetivo contrario.',[...['purple','grey','brown','orange','pink','green','yellow','blue'].map((w,i,a)=>Q('What colour is it?',w+'|'+a[(i+3)%8]+'|'+a[(i+5)%8],['morado','gris','marrón','naranja','rosa','verde','amarillo','azul'][i],{swatch:['#833cb4','#888','#804528','#ff851c','#f69cbc','#148547','#ffda19','#205adc'][i]})),...rows(`
The opposite of expensive~cheap|rich|full~Expensive se refiere a algo caro y cheap a algo barato.
The opposite of dangerous~safe|slow|strong~Safe significa seguro.
The opposite of full~empty|clean|fast~Un vaso lleno está full. Uno vacío está empty.
The opposite of dirty~clean|short|dark~Dirty significa sucio. Clean significa limpio.
`)])
add(G,'A postcard home',sort,order(`
Es un hotel muy pequeño.~It’s/a/very/small/hotel/.~El adjetivo va delante de hotel y very delante del adjetivo.
Las habitaciones son bastante bonitas.~The rooms/are/quite/beautiful/.~Quite suaviza el adjetivo y va delante.
Es una ciudad realmente cara.~It’s/a/really/expensive/city/.~El artículo es a porque le sigue really.
Son coches rápidos.~They’re/fast/cars/.~El adjetivo fast no lleva s en plural.
Tenemos dos maletas negras.~We/have/two/black/bags/.~Cantidad, color y sustantivo.
El café no está muy caliente.~The coffee/isn’t/very/hot/.~La negación se forma con isn’t.
`))
day('A cold day','Sensaciones, cuerpo y señales',7075,'2C')
add(V,'What’s the matter?',choice,rows(`
It’s 2°C. Where’s my coat? I’m ___.~cold|hot|angry~Con dos grados necesitas un abrigo. I’m cold significa «tengo frío».
A glass of water, please. I’m ___.~thirsty|hungry|tired~La pista es water. Thirsty significa «con sed».
It’s midnight. I want my bed. I’m ___.~tired|angry|hungry~Querer acostarse indica cansancio.
No breakfast, no lunch. I’m ___.~hungry|thirsty|hot~Sin comida, tienes hambre.
This film is six hours long. Nothing happens! I’m ___.~bored|frightened|happy~Bored describe a la persona que se aburre.
My train is late and my exam is in ten minutes. I’m ___.~worried|happy|cold~Worried significa «preocupado».
A big dog! Help! I’m ___.~frightened|hot|bored~Frightened expresa miedo.
My favourite band is here. Fantastic! I’m ___.~happy|sad|angry~La exclamación expresa alegría.
`))
add(V,'Head to toe','Choose the body part. / Identifica la parte del cuerpo por su función.',rows(`
I see with my ___.~eyes|ears|arms~Eyes son los ojos. See significa ver.
I listen with my ___.~ears|eyes|legs~Ears son las orejas o los oídos.
My shoes are on my ___.~feet|foot|hands~Foot es un pie y feet son los dos.
I have five on each hand.~fingers|toes|teeth~Los dedos de la mano son fingers.
I have five on each foot.~toes|fingers|arms~Los dedos del pie son toes.
I smell coffee with my ___.~nose|neck|knee~Nose es nariz. Smell significa oler.
A dentist checks my ___.~teeth|knees|hair~Tooth es un diente y teeth es su plural.
I wear a hat on my ___.~head|hand|back~Hat es sombrero y head es cabeza.
This part connects my head to my body.~neck|nose|leg~Neck significa cuello.
`))
add(R,'Signs around London','Explain each sign to a Spanish visitor. / Elige el mensaje que le transmitirías a un visitante español.',rows(`
KEEP OFF THE GRASS~No pises el césped.|Pasa por el jardín.|Corta el césped.~Keep off pide mantenerse fuera de esa superficie.
MIND THE STEP~Cuidado con el escalón.|Espera aquí.|No te sientes.~Mind avisa de algo que requiere atención.
PLEASE QUEUE HERE~Haz cola aquí.|Entra sin esperar.|No entres.~Queue significa hacer cola.
NO PHOTOGRAPHY~No hagas fotos.|Haz las fotos aquí.|Enseña tu foto.~No delante de photography indica una prohibición.
PUSH~Empuja la puerta.|Tira de la puerta.|Cierra con llave.~Push significa empujar. Pull significa tirar.
STAFF ONLY~Solo puede entrar el personal.|Pide ayuda aquí.|Entra de uno en uno.~Only limita la entrada a quienes trabajan allí.
PLEASE TURN OFF YOUR PHONE~Apaga el móvil.|Carga el móvil.|Enciende el móvil.~Turn off es apagar.
`),{sign:true})
day('Little messages','Imperativos, sugerencias y pronombres',2204,'2C')
add(G,'Let’s go!',choice,rows(`
It’s cold in here. ___ the window, please.~Close|Closes|To close~El imperativo empieza por la forma base.
This painting is very old. ___ touch it.~Don’t|Not|Doesn’t~Para dar una instrucción negativa usamos don’t + verbo.
We’re hungry. ___ have a sandwich.~Let’s|Let|We’re~Let’s + verbo propone hacer algo juntos.
The film starts now. ___ be late!~Don’t|Aren’t|No~Don’t también funciona delante de be.
I have a problem. ___ me, please.~Help|Helps|Helping~Para pedir ayuda usamos Help me.
It’s a beautiful day. Let’s ___ to the park.~go|to go|goes~Después de let’s usamos el verbo sin to.
`))
add(G,'Send it to me',choice,rows(`
I’m at the station. Please call ___.~me|I|my~Después de call necesitamos el pronombre objeto de I.
You’re my best friend. I like ___.~you|your|he~You tiene la misma forma como sujeto y objeto.
Omar is here. Ask ___.~him|he|his~Omar → he como sujeto, him como objeto.
Maya is at the hotel. Text ___.~her|she|hers~Maya recibe el mensaje. She pasa a her.
This song is great. I love ___.~it|its|them~Song es una cosa singular, por eso it.
We’re at the café. Come with ___.~us|we|our~Tras with usamos el pronombre objeto us.
Where are my keys? I need ___.~them|they|it~Keys es plural, así que usamos them.
`))
add(W,'A note for a friend','Write a short note. / Escribe 20–30 palabras en inglés para una amiga que llega al hotel. Indica dónde está su llave, dale una instrucción y propón un plan.',[],{photo:3233,checks:['He indicado dónde está la llave con in, on o under.','He dado una instrucción con un verbo en imperativo.','He propuesto algo con Let’s + verbo.'],model:'Hi Zoe! Your key is in the red bag on the desk. Please call me at six. Let’s have a coffee together! Love, Kim.'})
day('A day off','Acciones y presente simple',731,'3A')
add(V,'Everyday snapshots','Choose the phrase for each photo. / Elige la expresión de cada foto. Al corregir podrás escucharla.',pictureQuiz(verb,[9,15,12,3,7,10,19,23,11,14,21,24],'Which phrase fits?'))
add(G,'Life in December','Complete the sentences. / Escribe el verbo en presente simple. Usa la forma negativa cuando veas «not».',[
['I ___ in a small flat. (live)','live','Con I el verbo va en la forma base.'],['Nina ___ history. (study)','studies','Consonante + y cambia a -ies con she.'],['We ___ TV. (not watch)','don’t watch','Con we usamos don’t + verbo.','do not watch'],['Leo ___ dinner at home. (cook)','cooks','Con Leo, tercera persona, añadimos -s.'],['Ava ___ a car. (not drive)','doesn’t drive','Doesn’t ya marca la tercera persona. Drive queda sin s.','does not drive'],['My friends ___ German. (speak)','speak','My friends equivale a they, sin s.'],['Ali ___ a coffee at ten. (have)','has','Have cambia a has con he o she.'],['My phone ___ a charger. (need)','needs','My phone equivale a it.'],['The bus ___ to the station. (go)','goes','Go añade -es con it.'],['I ___ this music. (not like)','don’t like','Con I usamos don’t, nunca doesn’t.','do not like']
].map(([p,a,w,alt])=>Q(p,a,w,{alt})))
add(L,'The sound of -s','Listen to each pair. / Escucha los dos verbos y elige el sonido final del segundo. /ɪz/ añade una sílaba.',[0,2,1,6,3,4,7,5].map(i=>{
 const v=['play → plays','watch → watches','get → gets','go → goes','write → writes','phone → phones','finish → finishes','have → has'][i],k=[1,2,0,1,0,1,2,1][i],opts=['/s/','/z/','/ɪz/']
 return Q(v,[opts[k],...opts.filter(x=>x!==opts[k])].join('|'),['Después del sonido sordo /t/ oímos /s/.','La terminación es sonora, /z/. Toca tu garganta para notar la vibración.','Después de /tʃ/ o /ʃ/ hay una sílaba extra, /ɪz/.'][k],{sound:'verb'+i})
}))
add(S,'Do you like it?','Speak for 30 seconds. / Elige dos actividades que te gusten y una que no. Explica por qué.',[],{story:'I like … because …\nI love …, but I don’t like …\nI think it’s …',checks:['He mencionado tres actividades.','He usado don’t like para una de ellas.','He dado un motivo con because.'],model:'I like music because it’s fun. I play the guitar at home and I love films, but I don’t like tennis because it’s difficult.'})
day('People at work','Profesiones y preguntas con do y does',3403,'3B')
add(V,'Who works here?','Choose the job. / Identifica la profesión. Escucha las palabras después de corregir.',pictureQuiz(job,[3,7,4,19,21,6,18,23,29,25,5,20,22,12,27],'What’s the job?'))
add(G,'A job interview',sort,order(`
¿Trabajas en una oficina?~Do/you/work/in an office/?~Do + you + infinitivo.
¿Habla ella alemán?~Does/she/speak/German/?~Does lleva la marca de tercera persona.
¿Dónde trabaja Amir?~Where/does/Amir/work/?~Where va antes de does.
¿Son médicos?~Are/they/doctors/?~Con be no añadimos do.
¿Es él ingeniero?~Is/he/an/engineer/?~Is va delante de he. Engineer requiere an.
¿Conduce tu amiga?~Does/your friend/drive/?~Your friend es singular.
¿A qué te dedicas?~What/do/you/do/?~El primer do es auxiliar y el segundo es el verbo principal.
`))
add(R,'One hotel, three jobs',read,rows(`
Who works with food?~Jon|Ella|Rita~Jon cooks dinner, es decir, prepara la cena.
Who speaks three languages?~Rita|Jon|Ella~Rita habla inglés, italiano y español.
Does Ella work in the hotel kitchen?~No, she doesn’t.|Yes, she does.|No, she isn’t.~Ella limpia las habitaciones. La pregunta empieza por does.
Who likes the job because of the people?~Rita|Ella|Jon~Rita explica que le gusta conocer gente nueva.
Who has a job in the morning and studies later?~Ella|Jon|Rita~Ella trabaja de mañana y estudia por la tarde.
Does Jon eat at the hotel?~No, he doesn’t.|Yes, he does.|No, he hasn’t.~Jon prepara comida allí, pero cena en casa.
`),{photo:1617,story:`RITA
I’m a receptionist at the Star Hotel. I speak English, Italian and Spanish. I like my job because I meet new people.

JON
I’m a chef. I cook dinner for the hotel guests. I don’t eat at work. I have dinner at home.

ELLA
I’m a cleaner. I work in the hotel rooms in the morning. In the afternoon I study English. I want to be a guide.`,help:'guests · huéspedes / meet · conocer / later · más tarde'})
add(S,'Tell me about Alex','Describe Alex in the third person. / Habla de Alex usando he. Después responde a las dos preguntas.',[],{photo:3132,story:'Alex • 32 • Bristol\nJob • journalist\nLanguages • English and Spanish\nFree time • tennis, films\nNo car • walks to work\n\nDoes he speak Spanish?\nDoes he drive to work?',checks:['He usado he’s a + profesión.','He usado la -s en los verbos afirmativos.','He contestado con Yes, he does y No, he doesn’t.'],model:'Alex is 32. He’s from Bristol. He’s a journalist. He speaks English and Spanish. He plays tennis and watches films. He doesn’t have a car. Yes, he does. No, he doesn’t.'})
day('Weekend plans','Aficiones, conectores y preguntas',2020,'3C')
add(V,'A free afternoon',choice,rows(`
I ___ the guitar in a band.~play|do|go~Play the + instrumento.
They ___ tennis in the park.~play|make|go~Play + deporte de pelota, sin the.
We ___ to music on the bus.~listen|hear|look~La expresión es listen to music.
Do you ___ swimming at the weekend?~go|play|do~Go + actividad acabada en -ing.
I ___ yoga at home.~do|play|go~Se dice do yoga.
He ___ photos of London.~takes|makes|does~Take photos significa hacer fotos. He lleva takes.
I like books ___ I don’t like films.~but|because|or~But une dos ideas que contrastan.
Do you prefer rock ___ pop?~or|because|but~Or ofrece dos alternativas.
I love dancing ___ it’s fun.~because|but|or~Because introduce la razón.
She plays tennis ___ she plays the piano too.~and|or|but~And suma dos actividades.
`))
add(G,'Eight questions',choice,rows(`
___ do you live? — In Oxford.~Where|Who|When~In Oxford indica un lugar.
___ do you play with? — My friend Sam.~Who|Why|What kind of~Sam es una persona.
___ do you go swimming? — On Mondays.~When|Where|Who~On Mondays indica cuándo.
___ do you like it? — Because it’s easy.~Why|Which|What~Because responde a Why.
___ books do you read a month? — Two.~How many|How old|What kind of~How many pregunta por una cantidad contable.
___ do you prefer, this one or that one?~Which|When|Why~Which permite elegir entre estas dos opciones.
___ music do you like? — Jazz.~What kind of|How many|Where~Jazz es un tipo de música.
___ do you do after work? — I cook dinner.~What|Who|Where~What pregunta qué actividad haces.
`))
add(L,'At the office party',listen,rows(`
Which day does the man mention first?~Friday|Saturday|Sunday~Primero propone tomar algo «on Fridays».
Does Tanya go for a drink after work?~No, she doesn’t.|Yes, she does.|Only on Mondays.~Contesta «No, I don’t».
Why doesn’t she eat out?~Restaurants are expensive.|She works at night.|She loves cooking.~Dice que los restaurantes de la zona son muy caros.
What does she do on Saturday afternoons?~She goes shopping.|She plays tennis.|She works.~Oyes «On Saturday afternoons I go shopping».
What does she do on Saturday evenings?~She watches TV.|She goes shopping.|She eats out.~Por la noche se queda en casa y ve la televisión.
Does she go to concerts?~Yes, she does.|No, she doesn’t.|Only in December.~Su respuesta final es «Yes, I do».
`),{track:'party',help:'go for a drink · tomar algo / eat out · comer fuera / stay in · quedarse en casa',script:`Tanya, do you go for a drink after work? On Fridays, maybe?
No, I don’t.
What do you do in the evenings?
Well, I don’t go out very much in the week.
OK. Do you eat out?
No, I don’t. Restaurants are very expensive round here.
Right. And what do you do at the weekends?
Well, on Saturday afternoons I go shopping, but I don’t go out on Saturday evenings. I stay in and watch TV.
Right. Do you go to concerts?
Yes, I do.`})
add(G,'Ask a new friend',sort,order(`
¿Qué tipo de películas te gustan?~What kind of/films/do/you/like/?~El grupo What kind of films va antes de do.
¿Cuándo toca él la guitarra?~When/does/he/play/the guitar/?~Does va antes de he. Play va sin s.
¿Por qué le gusta a ella Londres?~Why/does/she/like/London/?~Why pregunta por el motivo.
¿Cuántos idiomas hablan?~How many/languages/do/they/speak/?~Languages va en plural después de How many.
¿Quién es tu cantante favorito?~Who/is/your/favourite/singer/?~Con is no hace falta el auxiliar do.
¿Dónde juegan tus amigos al tenis?~Where/do/your friends/play/tennis/?~Your friends equivale a they.
`))
day('Coffee & the gallery','La hora y los pedidos en una cafetería',1126,'PE2')
add(V,'What time is it?','Read each clock. / Mira la aguja larga de los minutos y elige la hora.',[953,954,955,956,963,964].map((p,i)=>{const a=['a quarter to ten','a quarter past four','twenty past five','half past seven','one o’clock','twenty to nine'];return Q('It’s …',[a[i],a[(i+2)%6],a[(i+5)%6]].join('|'),['9.45 · Faltan quince minutos para las diez.','4.15 · Pasan quince minutos de las cuatro.','5.20 · Pasan veinte minutos de las cinco.','7.30 · Half past indica la media.','1.00 · En punto se dice o’clock.','8.40 · Faltan veinte minutos para las nueve.'][i],{img:photos[p]})}))
add(L,'Gallery opening times',listen,rows(`
Where do you hear this message?~On the phone|In a classroom|On a train~Hay un tono de llamada y contesta un servicio de información.
What place is the message about?~A gallery|A café|A hotel~Al principio oímos «Lewisham Gallery».
What time does it open on Tuesdays?~10 a.m.|5.30 p.m.|4.30 p.m.~De lunes a viernes abre a las diez.
What time does it close on Fridays?~5.30 p.m.|4.30 p.m.|5 a.m.~Monday to Friday incluye el viernes.
What time does it close on Sundays?~4.30 p.m.|5.30 p.m.|10 p.m.~Saturday and Sunday tienen el mismo horario reducido.
It’s Saturday at 5 p.m. Is it open?~No, it isn’t.|Yes, it is.~A las cinco ya ha cerrado. El sábado cierra a las cuatro y media.
`),{track:'gallery',script:'Hello. You have reached the Lewisham Gallery information service. We’re open Mondays to Fridays from ten a.m. to five thirty p.m., and on Saturday and Sunday from ten a.m. to four thirty p.m.',help:'open · abrir / close · cerrar / from … to … · de … a …'})
add(R,'A coffee to go','Read the menu and complete the conversation. / Mira la carta y elige la respuesta que encaja en cada paso.',rows(`
Barista — Hi. What can I get you?~A latte, please.|No, thanks. That’s all.|Here’s your change.~Para pedir algo usamos el producto seguido de please.
Barista — Regular or large?~Large, please.|To take away.|Yes, it is.~Se pregunta por el tamaño.
Barista — To have here or take away?~To take away, please.|No sugar, thanks.|A large one.~Quieres llevarte el café. Take away significa para llevar.
Barista — Anything else?~Yes, a muffin, please.|To take away.|Large, please.~Te preguntan si quieres algo más.
One large latte and a muffin. How much is that?~£5.20|£4.70|£5.70~El café grande cuesta £3.20 y la magdalena £2.
You pay £10. How much change do you get?~£4.80|£5.20|£4.20~Change significa la vuelta. Diez libras menos £5.20 son £4.80.
`),{photo:1565,story:'HOLLY CAFÉ\nRegular latte   £2.70\nLarge latte   £3.20\nTea   £2.10\nMuffin   £2.00\n\nTu pedido para llevar\nUn café con leche grande y una magdalena.'})
add(S,'Your turn at the café','Order a drink and a snack. / Responde al camarero en voz alta. Pide una bebida y algo de comer para tomar allí.',[],{photo:1624,story:'Hi! What can I get you?\nRegular or large?\nTo have here or take away?\nAnything else?\nThat’s four pounds seventy, please.',model:'A latte, please. Regular, please. To have here, thanks. Yes, a muffin, please. Here you are. Thank you!',checks:['He pedido una bebida y he elegido el tamaño.','He dicho que es para tomar allí.','He añadido algo de comer y he dado las gracias.']})
day('A postcard for Huelva','Reto final y perfil personal',942,'1–3')
add(R,'Two winter profiles',read,rows(`
Who lives in London?~Both of them|Only Inés|Only Tom~Inés vive en Londres y Tom dice «I live here too».
Who is from Ireland?~Tom|Inés|Both of them~Tom es de Dublín, Irlanda.
Who works with animals?~Inés|Tom|Neither of them~Inés es veterinaria. Tom tiene un perro pero trabaja en un hotel.
Who doesn’t play an instrument?~Inés|Tom|Both of them~Inés escucha música, pero dice «I don’t play an instrument».
Why does Tom prefer the park?~It’s quiet.|It’s near his hotel.|He hates dogs.~Después de because aparece su razón, «it’s quiet».
What do they do together on Sundays?~They take photos.|They play the guitar.|They go to work.~«We take photos together» se refiere a los dos.
Who likes the city lights?~Inés|Tom|Neither of them~Inés dice «I love the Christmas lights in the city».
`),{story:`INÉS
I’m from Seville, but I live in London. I’m a vet. I love animals and I like music, but I don’t play an instrument. In December I love the Christmas lights in the city. My favourite day is Sunday.

TOM
I’m from Dublin in Ireland. I live here too. I’m a hotel receptionist. I play the guitar and I have a dog. I prefer the park because it’s quiet. On Sundays I meet Inés and we take photos together.`,help:'both · los dos / neither · ninguno de los dos / quiet · tranquilo / lights · luces',photo:2058})
add(G,'The final twelve','Choose the correct answer. / Repasa las tres unidades sin consultar las pistas.',rows(`
“___ you from Huelva?” “Yes, I am.”~Are|Do|Is~From indica procedencia. Usamos be con you.
This is Jack. ___ favourite day is Friday.~His|Her|He~Se necesita el posesivo de he.
“Is Olivia Italian?” “No, ___.”~she isn’t|she doesn’t|isn’t she~La pregunta lleva is. La respondemos con she isn’t.
I need ___ identity card.~an|a|two~Identity comienza por el sonido vocálico /aɪ/.
Look over there! ___ are my friends.~Those|This|These~Over there indica distancia y friends es plural.
There ___ three new watches in the shop.~are|is|am~Three watches exige un verbo plural.
It’s cold. ___ sit outside!~Don’t|Doesn’t|Not~La orden negativa usa don’t + verbo.
I love these photos. Please send ___ to me.~them|they|it~Photos es plural y es objeto de send.
My friend ___ tennis in London.~plays|play|plaies~Vocal + y mantiene la y y añade -s.
Does he ___ in an office?~work|works|working~Después de does el verbo va en forma base.
She doesn’t ___ TV in the evening.~watch|watches|watching~Después de doesn’t usamos watch.
“___ do you study English?” “Because I love it.”~Why|When|Who~Because introduce el motivo. Se pregunta con Why.
`))
add(W,'My personal profile','Write 40–60 words. / Escribe un perfil para un club de inglés. Puedes inventar los datos. No incluyas tu teléfono ni tu dirección.',[],{story:'Your name and city\nWork or studies\nThings you like and don’t like\nA hobby and a reason\nOne question for a new friend',checks:['He hablado de mi ciudad y de mi trabajo o estudios.','He usado el presente en afirmativa y negativa.','He unido ideas con and, but o because.','He terminado con una pregunta y he revisado las mayúsculas.'],model:'Hi! I’m Jo and I’m from Huelva. I live in a small flat and I work in a bookshop. I like music, but I don’t play an instrument. I love tennis because it’s fun. I play with friends on Sundays. What do you do at the weekend?'})
add(S,'A Christmas voice note','Speak for one minute. / Imagina que mandas un mensaje de voz a tu clase. Habla de ti y de otra persona sin leer el modelo.',[],{photo:3130,story:'Who are you?\nWhere are you from?\nWhat do you do?\nWhat do you like? Why?\nWho is your friend?\nWhat does your friend do at weekends?',checks:['He hablado de mí usando I.','He hablado de otra persona con he o she y el verbo correcto.','He explicado un gusto y he terminado con una pregunta para la clase.'],model:'Hi everyone! I’m Lea. I’m from Huelva and I’m a nurse. I love Christmas because I like the lights and the music. My friend Max is a teacher. He plays the guitar and he doesn’t work at weekends. We go to the cinema on Sundays. What about you? Merry Christmas!'})
