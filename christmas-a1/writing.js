// Each line has a controlled context, a prompt, accepted answers and the language point.
function compose(id,scene,lines){
 const task=byID(id)
 const qs=typed(lines)
 const groups={}
 qs.forEach((q,i)=>{const bits=q.prompt.split('§');if(bits.length===2){groups[i]=bits[0];q.prompt=bits[1]}})
 Object.assign(task,{qs,groups,story:scene,sub:'Write a complete sentence for each line. / Escribe una frase en inglés por línea. Usa las palabras indicadas en el orden dado, añade lo que falte y cambia la forma del verbo. Se admiten contracciones. Pulsa «Comprobar frase» o corrige el texto entero al final.'})
}
compose(48,'Winter English Club\nTu mensaje al grupo y la presentación de una compañera.\n\nIsa · Huelva · Monday · 14\nNora · Cork · Tuesday · 15',`
1 · Tu presentación§Di «Hola, soy Isa». (Hello / I / Isa)~Hello, I’m Isa!^Hi, I’m Isa!~En inglés necesitas el sujeto I y el verbo am.
Soy de Huelva. (I / from)~I’m from Huelva.~Para indicar procedencia usa be + from.
Mi clase es el lunes. (my class / on)~My class is on Monday.~Class es singular. Los días llevan on.
Estoy en el aula 14. (I / in / room)~I’m in Room 14.^I’m in Room fourteen.~Para indicar el aula usamos in Room + número.
2 · Presenta a Nora§Esta es Nora. (this)~This is Nora.~This is sirve para presentar a otra persona.
Es de Cork. (she / from)~She’s from Cork.~She va con is o con la contracción ’s.
Su clase de inglés es el martes. (her / English class)~Her English class is on Tuesday.~Usa her para referirte a la clase de Nora.
Está en el aula 15. (she / in / room)~She’s in Room 15.^She’s in Room fifteen.~No omitas el sujeto she aunque en español esté implícito.
`)
compose(52,'Reception · Two guests\nEva · Lisbon · Portugal · 15\nKen · Tokyo · Japan · 50\n\nAsk about the café and breakfast.',`
1 · Eva§Me llamo Eva. (my name)~My name is Eva.^I’m Eva.~Name es singular y lleva is.
Soy de Lisboa. (I / from)~I’m from Lisbon.~Lisboa en inglés es Lisbon.
Soy portuguesa. (I)~I’m Portuguese.~Con una nacionalidad usada como adjetivo no necesitas a.
Mi habitación es la 15. (my room number / en letras)~My room number is fifteen.~Fifteen es 15. Fifty es 50.
2 · Ken§Este es Ken. (this)~This is Ken.~Presentamos a alguien con This is.
Es de Tokio. (he / from)~He’s from Tokyo.~Usa from delante de la ciudad.
Es japonés. (he)~He’s Japanese.~Japanese es la nacionalidad. Japan es el país.
Su habitación es la 50. (his room number / en letras)~His room number is fifty.~His indica que la habitación es la de Ken.
3 · Preguntas§¿Está abierta la cafetería? (the café / open)~Is the café open?~En preguntas con be, is va delante del sujeto.
¿A qué hora es el desayuno? (what time)~What time is breakfast?^What time is the breakfast?~What time pide la hora y va seguido de is.
`)
compose(56,'En la secretaría\nEntrevista a una compañera y escribe también sus respuestas.\n\nNora Bell · Ireland\nHistory · Monday',`
1 · Personal details§¿Cuál es tu nombre de pila? (what / first name)~What’s your first name?~Your va delante de first name.
Mi nombre de pila es Nora. (my / first name)~My first name is Nora.~First name se refiere al nombre, no al apellido.
¿Cuál es tu apellido? (what / surname)~What’s your surname?^What’s your last name?~Usa surname o last name para el apellido.
Mi apellido es Bell. (my / surname)~My surname is Bell.^My last name is Bell.~El sujeto my surname lleva is.
¿Cómo se deletrea? (how / you / spell / it)~How do you spell it?~En presente simple la pregunta lleva do antes de you.
2 · Course details§¿De dónde eres? (where / you / from)~Where are you from?~From queda al final de esta pregunta.
Soy de Irlanda. (I / from)~I’m from Ireland.~Ireland es el país e Irish la nacionalidad.
¿Cuándo es tu clase de Historia? (when / your / history class)~When is your history class?~Usa when + is + sujeto.
Es el lunes. (it / on)~It’s on Monday.~El día va detrás de la preposición on.
`)
compose(60,'Lost property · Route 6\nEscribe dos notas breves sobre la misma bolsa.\n\nRed bag · small · on the bus\n2 keys · 1 wallet · 1 notebook',`
1 · La bolsa perdida§Mi bolsa es pequeña y roja. (my bag / small / red)~My bag is small and red.~Unimos los dos adjetivos con and.
Está en el autobús. (it / on)~It’s on the bus.~Usa on the bus para algo que está a bordo.
Hay dos llaves en ella. (there / two keys / it)~There are two keys in it.^There are 2 keys in it.~Con dos objetos emplea there are.
También hay una cartera. (there / also / wallet)~There is also a wallet.^There is a wallet too.^There is a wallet as well.~Wallet es singular y empieza por consonante. Usa a.
2 · La oficina responde§Hay una bolsa roja aquí. (there / red bag / here)~There’s a red bag here.~Coloca el adjetivo delante de bag.
¿Es esta tu bolsa? (this / your bag)~Is this your bag?~Empieza la pregunta con is.
¿Son estas tus llaves? (these / your keys)~Are these your keys?~Usa are y these para el plural cercano.
¿De qué color es tu cuaderno? (what colour / your notebook)~What colour is your notebook?^What color is your notebook?~El sujeto your notebook es singular.
`)
compose(64,'Tu habitación en Londres\nDescribe la habitación a una amiga y luego escribe qué ha cambiado al ordenar.\n\nBefore · lamp on the desk\nAfter · lamp next to the bed',`
1 · Antes§Mi habitación es pequeña pero cómoda. (my room / small / but / comfortable)~My room is small but comfortable.^My room is small but it’s comfortable.~But introduce un contraste.
Hay una lámpara verde en el escritorio. (there / green lamp / desk)~There’s a green lamp on the desk.~Para un objeto utiliza there is y a.
Hay dos libros en mi bolso. (there / two books / my bag)~There are two books in my bag.^There are 2 books in my bag.~In indica que los libros están dentro.
Mis zapatos están debajo de la cama. (my shoes / under)~My shoes are under the bed.~Shoes es plural y requiere are.
No hay una tele. (there / TV)~There isn’t a TV.^There’s no TV.^There isn’t a television.^There’s no television.~Con un objeto singular puedes usar there isn’t a.
2 · Después§Ahora la lámpara está al lado de la cama. (now / the lamp / next)~Now the lamp is next to the bed.^The lamp is next to the bed now.~Necesitas to después de next.
Los libros están en el escritorio. (the books / on)~The books are on the desk.~Usa on para la superficie del escritorio.
¿Dónde están mis zapatos? (where / my shoes)~Where are my shoes?~En la pregunta are va antes de my shoes.
`)
compose(68,'Outside the museum\nEscribe a Sara. Tiene frío y hambre. Proponle un lugar cercano e indícale qué hacer en la entrada.\n\nCafé · next to museum\nMIND THE STEP · NO FOOD',`
1 · Sara§¿Tienes frío? (you / cold)~Are you cold?~En inglés decimos be cold aunque en español usemos tener.
¿Tienes hambre? (you / hungry)~Are you hungry?~Empieza con are y termina con el adjetivo hungry.
Ven a la cafetería. (come / café)~Come to the café.~Usa el imperativo come y la preposición to.
Está al lado del museo. (it / next)~It’s next to the museum.~La expresión completa es next to.
Aquí hace calor. (it / warm / here)~It’s warm here.~Para la temperatura del lugar usamos it.
2 · En el museo§Ten cuidado con el escalón. (mind)~Mind the step.^Mind your step.~Es una advertencia con el verbo en imperativo.
No comas en el museo. (eat / in)~Don’t eat in the museum.~Usa don’t seguido del verbo sin sujeto.
Por favor, espera aquí. (please / wait)~Please wait here.^Wait here, please.~Please puede ir al principio o al final de la instrucción.
`)
compose(24,'Zoe llega al hotel. Escribe una nota para que encuentre su llave y se reúna contigo.\n\nKey · red bag · desk\nCall · coffee · 6',`
Nota para Zoe§Hola, Zoe. (hi)~Hi, Zoe!^Hello, Zoe!~Usa el saludo seguido del nombre.
Tu llave está en la bolsa roja. (your / key / in)~Your key is in the red bag.~El posesivo your va antes de key.
La bolsa está sobre el escritorio. (the bag / on)~The bag is on the desk.~Usa on para una superficie.
Llámame, por favor. (call / please)~Call me, please.^Please call me.~Después del verbo usamos me.
Tomemos un café a las seis. (let’s / have / coffee / at)~Let’s have a coffee at six.^Let’s have coffee at six.^Let’s have a coffee at 6.^Let’s have coffee at 6.~Let’s va seguido del verbo en su forma base.
Hasta pronto. (see)~See you soon!~Después de see incluimos you.
`)
compose(72,'Notas en tres lugares\n1 · Sam, en el escritorio\n2 · Las bolsas, en la puerta\n3 · Un plan, por teléfono\n\nUsa it, them y us para evitar repeticiones.',`
1 · Desk§Sam, tu llave está aquí. (Sam / your key)~Sam, your key is here.~Your indica quién tiene la llave.
Llévala contigo. (take / with you)~Take it with you.~It sustituye a la llave.
Cierra la puerta, por favor. (close / please)~Close the door, please.^Please close the door.~En un imperativo no necesitas you.
2 · Door§Estas dos bolsas son para Ana. (these / bags / for)~These two bags are for Ana.^These 2 bags are for Ana.~These se combina con un nombre plural.
No las abras. (open)~Don’t open them.~Them sustituye a las dos bolsas.
Dáselas a ella. (give / to)~Give them to her.~Primero el objeto plural them y después to her.
3 · Phone§Vamos al parque. (let’s / go)~Let’s go to the park.~Una propuesta puede empezar por let’s.
Ven con nosotros. (come / with)~Come with us.~Tras with necesitas us.
Llámanos a las cinco. (call / at)~Call us at five.^Call us at 5.~Us ocupa el lugar de objeto después de call.
`)
compose(76,'Friday at home\nEscribe dos párrafos cortos. Compara tus viernes con los de Leo y fíjate en cómo cambia el verbo.',`
1 · Me§No trabajo los viernes. (I / work / Fridays)~I don’t work on Fridays.^I don’t work Fridays.~Usa don’t + verbo con I.
Leo por la mañana. (I / read / morning)~I read in the morning.^I read in the mornings.~In the morning es la expresión de tiempo.
Juego al tenis por la tarde. (I / play / afternoon)~I play tennis in the afternoon.^I play tennis in the afternoons.~No ponemos the delante de tennis.
Cocino porque me encanta la comida. (I / cook / because / love / food)~I cook because I love food.~Después de because aparece otro sujeto y su verbo.
2 · Leo§Leo no tiene coche. (Leo / have / car)~Leo doesn’t have a car.^Leo has no car.^Leo hasn’t got a car.~Tras doesn’t el verbo vuelve a have.
Va al cine. (he / go / cinema)~He goes to the cinema.~Con he, go cambia a goes.
Escucha música por la noche. (he / listen / music / evening)~He listens to music in the evening.^He listens to music in the evenings.~Con he añade -s a listen y usa to antes de music.
No ve la tele. (he / watch / TV)~He doesn’t watch TV.^He doesn’t watch television.~Usa doesn’t watch, sin añadir -es a watch.
`)
compose(80,'Meet Lily\nEscribe una entrevista para el boletín del barrio. Alterna preguntas y respuestas y termina presentando a Lily.\n\nGuide · London · French · no uniform · Sundays',`
1 · Interview§¿A qué te dedicas? (what / you / do)~What do you do?^What do you do for a living?~El primer do es auxiliar y el segundo significa hacer.
Soy guía. (I / guide)~I’m a guide.^I’m a tour guide.~Una profesión en singular necesita a o an.
¿Dónde trabajas? (where / you / work)~Where do you work?~Con you usa do antes del sujeto.
Trabajo en Londres. (I / work)~I work in London.~Usamos in con ciudades.
¿Hablas francés? (you / speak)~Do you speak French?~Pregunta con do + you y el verbo sin cambios.
Sí. (yes / respuesta corta completa)~Yes, I do.~Repite el auxiliar de la pregunta.
¿Llevas uniforme? (you / wear)~Do you wear a uniform?~Uniform empieza por el sonido /j/, por eso se usa a.
No. (no / respuesta corta completa)~No, I don’t.~Negamos con don’t después de I.
2 · Profile§Lily trabaja los domingos. (Lily / work)~Lily works on Sundays.^Lily works Sundays.~Añade -s en la tercera persona del singular.
Habla francés. (she / speak)~She speaks French.~She necesita speaks.
`)
compose(84,'Music club\nEscribe una invitación a Jo y su respuesta.\n\nWednesday · library · 7 p.m.\nJo · busy on Wednesday · free on Friday',`
1 · Invitación§¿Te gusta la música? (you / like)~Do you like music?~Pregunta con do. Music en general va sin the.
Vamos a la biblioteca el miércoles. (let’s / go)~Let’s go to the library on Wednesday.~Un día concreto lleva on.
La clase empieza a las siete. (the class / start)~The class starts at seven.^The class starts at 7.^The class starts at seven o’clock.^The class starts at 7 pm.~Class va con starts. La hora se introduce con at.
Me gusta el club porque cantamos juntos. (I / like / club / because / sing / together)~I like the club because we sing together.~Después de because incluye we antes de sing.
¿Estás libre? (you / free)~Are you free?~Free es adjetivo. Usa are antes del sujeto.
2 · Jo responde§Me encanta la música pero trabajo los miércoles. (I / love / but / work)~I love music but I work on Wednesdays.^I love music but I work Wednesdays.~But introduce la dificultad y el segundo sujeto es I.
Estoy libre el viernes. (I / free)~I’m free on Friday.~Usa am con I y on con el día.
¿Qué tal el viernes? (what / about)~What about Friday?^How about Friday?~What about y How about sirven para proponer otra opción.
`)
compose(88,'At the counter\nEscribe el diálogo entre cliente y barista. Escribe las cantidades en letras.\n\nTea £2 · Latte £3\nBrownie £2.25 · Cash £10',`
1 · Order§Barista · ¿Qué desea? (what / would / like)~What would you like?~Usamos would + you + like para preguntar cortésmente.
Cliente · Un té y un café con leche, por favor. (tea / latte / please)~A tea and a latte, please.^A tea and a latte please.^Tea and a latte, please.^I’d like a tea and a latte, please.~Aquí a tea se refiere a una taza.
Barista · ¿Algo más? (anything)~Anything else?~En la pregunta breve, else va después de anything.
Cliente · Un brownie, por favor. (brownie / please)~A brownie, please.^I’d like a brownie, please.~Brownie es singular y lleva a.
Barista · ¿Para tomar aquí o para llevar? (to have / here / or / take away)~To have here or take away?^To have here or to take away?~Or enlaza las dos alternativas.
Cliente · Para tomar aquí, por favor. (to have / here / please)~To have here, please.^Here, please.^To have here please.~Para tomarlo en el local se usa to have here.
2 · Payment§Barista · Son 7,25 £. (that / pounds)~That’s seven pounds twenty-five.^That’s seven pounds and twenty-five pence.^That’s seven pounds twenty-five pence.^That’s seven twenty-five.~Suma 2 + 3 + 2,25. Puedes leer pounds y después los peniques.
Cliente · Aquí tiene. (here / you)~Here you are.^Here you go.~Ambas fórmulas sirven al entregar algo.
Barista · Su cambio es de 2,75 £. (your change / pounds)~Your change is two pounds seventy-five.^Your change is two pounds and seventy-five pence.^Your change is two pounds seventy-five pence.^Your change is two seventy-five.~De diez libras, al restar 7,25, quedan dos libras y setenta y cinco peniques.
`)
compose(43,'English club · Your profile\nPresenta a una persona ficticia como si fueras tú.\n\nAlex · Huelva · nurse\nEnglish · tennis · no football\nMusic · guitar · Saturdays',`
1 · About me§Me llamo Alex. (my name)~My name’s Alex.^I’m Alex.~Usa is con my name.
Vivo en Huelva. (I / live)~I live in Huelva.~Usa in delante de la ciudad.
Soy enfermero o enfermera. (I / nurse)~I’m a nurse.~Nurse lleva a y sirve para ambos géneros.
Estudio inglés por la tarde. (I / study / afternoon)~I study English in the afternoon.^I study English in the afternoons.~La expresión es in the afternoon.
2 · Free time§Me gusta el tenis pero no me gusta el fútbol. (I / like / but / like)~I like tennis but I don’t like football.^I like tennis but I don’t like soccer.~Repite el sujeto y usa don’t para la forma negativa.
Me encanta la música porque es relajante. (I / love / because / relaxing)~I love music because it’s relaxing.~Después de because utiliza it para referirte a music.
Toco la guitarra los sábados. (I / play)~I play the guitar on Saturdays.^I play guitar on Saturdays.~Con instrumentos es habitual incluir the.
¿Y tú? (what / about)~What about you?^How about you?~La pregunta devuelve el turno a la otra persona.
`)
byID(92).title='A postcard and a message'
compose(92,'Last day in London\nEscribe una postal y deja un mensaje en inglés para Pat a partir de los datos del hotel.\n\nBolsas bajo el mostrador · recogida a las 17.30 · cuaderno rojo de Sam',`
1 · Postcard§¡Hola desde Londres! (hello / from)~Hello from London!^Hi from London!~El saludo indica el punto de origen con from.
Nuestro hotel es pequeño pero tranquilo. (our / hotel / small / but / quiet)~Our hotel is small but quiet.^Our hotel is small but it’s quiet.~Usa our al hablar del hotel compartido.
Me encanta el museo porque los cuadros son preciosos. (I / love / because / pictures / beautiful)~I love the museum because the pictures are beautiful.^I love the museum because the paintings are beautiful.~El sujeto plural pictures lleva are.
Mi nuevo amigo Ben es camarero. (my / new friend / Ben / waiter)~My new friend Ben is a waiter.~El adjetivo new va delante de friend. Waiter necesita a.
Le gusta la música y toca la guitarra. (he / like / and / play)~He likes music and plays the guitar.^He likes music and he plays the guitar.^He likes music and plays guitar.^He likes music and he plays guitar.~Los dos verbos de he llevan -s.
2 · For Pat§Las bolsas están debajo del mostrador de recepción. (the bags / under / reception desk)~The bags are under the reception desk.~Bags es plural y requiere are.
Recógelas a las cinco y media. (pick / up / half past)~Pick them up at half past five.^Please pick them up at half past five.~Them se coloca entre pick y up.
Trae el cuaderno rojo de Sam, por favor. (bring / Sam / notebook / please)~Bring Sam’s red notebook, please.^Please bring Sam’s red notebook.~Añade ’s al nombre del dueño y coloca red antes de notebook.
Hasta pronto. (see)~See you soon!~La despedida habitual es See you soon.
`)
