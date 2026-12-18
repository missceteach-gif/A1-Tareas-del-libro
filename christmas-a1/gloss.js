const phonetics={
'1a':'ˈmʌndeɪ|ˈtjuːzdeɪ|ˈwenzdeɪ|ˈθɜːzdeɪ|ˈfraɪdeɪ|ˈsætədeɪ|ˈsʌndeɪ|ˈzɪərəʊ|wʌn|tuː|θriː|fɔː|faɪv|sɪks|ˈsevən|eɪt|naɪn|ten|ɪˈlevən|twelv|ˌθɜːˈtiːn|ˌfɔːˈtiːn|ˌfɪfˈtiːn|ˌsɪksˈtiːn|ˌsevənˈtiːn|ˌeɪˈtiːn|ˌnaɪnˈtiːn|ˈtwenti|aɪ|juː|hiː|ʃiː|ɪt|wiː|ðeɪ',
'1b':'speɪn|ˈpəʊlənd|ˈɪŋɡlənd|ˈtɜːkijeɪ|ˈskɒtlənd|ˈaɪələnd|ˈmeksɪkəʊ|ðə juːˌnaɪtɪd ˈsteɪts|ˈdʒɜːməni|brəˈzɪl|ˈhʌŋɡəri|ˈiːdʒɪpt|ˈɪtəli|ˌɑːdʒənˈtiːnə|ˈrʌʃə|ˈɪndiə|naɪˈdʒɪəriə|ɒˈstreɪliə|dʒəˈpæn|ˈtʃaɪnə|ˌvjetˈnæm|frɑːns|ˈswɪtsələnd|ðə ˌtʃek rɪˈpʌblɪk|ˈspænɪʃ|ˈɪŋɡlɪʃ|ˈaɪrɪʃ|ˈskɒtɪʃ|frentʃ|ˈdʒɜːmən|ɪˈtæliən|əˈmerɪkən|ˈmeksɪkən|ˈpəʊlɪʃ|ˈtɜːkɪʃ|ˌdʒæpəˈniːz',
'1c':'fəʊn|ˈlæptɒp|bæɡ|ˈpensəl|ˈnəʊtbʊk|ˈdɪkʃənəri|pen|faɪl|ˈtæblət|maɪ|jɔː|hɪz|hɜː|ɪts|aʊə|ðeə|ˈəʊpən jɔː bʊks|kləʊz jɔː bʊks|ˈlɪsən|rɪˈpiːt|raɪt|riːd|lʊk ət ðə bɔːd|wɜːk ɪn peəz|stænd ʌp|sɪt daʊn|haʊ də jə spel ɪt'}
for(const [k,s] of Object.entries(phonetics))s.split('|').forEach((a,i)=>bank[k][i].ipa='/'+a+'/')
const dayGloss=[
triplets(`Good morning|ɡʊd ˈmɔːnɪŋ|Buenos días
Nice to meet you|naɪs tə ˈmiːt juː|Encantado de conocerte
next to|nekst tə|al lado de
evening|ˈiːvnɪŋ|tarde, noche
both|bəʊθ|los dos
room|ruːm|aula o habitación
after|ˈɑːftə|después de
day of the week|deɪ əv ðə wiːk|día de la semana
thirty|ˈθɜːti|treinta
fifty|ˈfɪfti|cincuenta
ninety|ˈnaɪnti|noventa
one hundred|wʌn ˈhʌndrəd|cien`),
triplets(`first name|ˈfɜːst neɪm|nombre de pila
surname|ˈsɜːneɪm|apellido
How do you spell it?|haʊ də jə spel ɪt|¿Cómo se deletrea?
Where are you from?|weər ə jə frɒm|¿De dónde eres o sois?
the UK|ðə ˌjuːˈkeɪ|el Reino Unido
name card|ˈneɪm kɑːd|tarjeta identificativa
Here are your name cards.|hɪər ə jɔː neɪm kɑːdz|Aquí tenéis vuestras acreditaciones.
give|ɡɪv|dar
both visitors|bəʊθ ˈvɪzɪtəz|los dos visitantes
Thank you very much.|θæŋk juː ˈveri mʌtʃ|Muchas gracias.
conference|ˈkɒnfərəns|congreso
Turkey|ˈtɜːki|Turquía
still|stɪl|todavía
ask for|ɑːsk fɔː|pedir
closed|kləʊzd|cerrado
breakfast|ˈbrekfəst|desayuno
at reception|ət rɪˈsepʃən|en recepción
station|ˈsteɪʃən|estación`),
triplets(`check in|tʃek ˈɪn|registrarse al llegar
a reservation|ə ˌrezəˈveɪʃən|una reserva
for four nights|fə fɔː naɪts|para cuatro noches
surname|ˈsɜːneɪm|apellido
passport|ˈpɑːspɔːt|pasaporte
Just a moment.|dʒʌst ə ˈməʊmənt|Un momento.
Here you go.|hɪə jə ɡəʊ|Aquí tiene.
sign here|saɪn hɪə|firmar aquí
room key|ruːm kiː|llave de la habitación
second floor|ˌsekənd ˈflɔː|segunda planta
lift|lɪft|ascensor en inglés británico
elevator|ˈelɪveɪtə|ascensor en inglés americano
over there|ˈəʊvə ðeə|allí
Would you like…?|wʊdʒə laɪk|¿Le gustaría…?
map|mæp|plano, mapa
Enjoy your stay.|ɪnˈdʒɔɪ jɔː steɪ|Que disfrute de su estancia.
a school subject|ə skuːl ˈsʌbdʒɪkt|una asignatura
on the board|ɒn ðə bɔːd|en la pizarra
name card|neɪm kɑːd|acreditación
conference|ˈkɒnfərəns|congreso`),
triplets(`lost property|lɒst ˈprɒpəti|objetos perdidos
front pocket|frʌnt ˈpɒkɪt|bolsillo delantero
case|keɪs|funda
a pair of glasses|ə peər əv ˈɡlɑːsɪz|unas gafas
these|ðiːz|estos o estas
those|ðəʊz|esos, aquellos
the same size|ðə seɪm saɪz|del mismo tamaño
men|men|hombres
women|ˈwɪmɪn|mujeres
children|ˈtʃɪldrən|niños
people|ˈpiːpəl|personas
diaries|ˈdaɪəriz|agendas
watches|ˈwɒtʃɪz|relojes de pulsera`),
triplets(`top shelf|tɒp ʃelf|estante superior
desk|desk|escritorio
diary|ˈdaɪəri|agenda
under|ˈʌndə|debajo de
on the wall|ɒn ðə wɔːl|en la pared
next to|nekst tə|al lado de
there is|ðeər ɪz|hay, en singular
there are|ðeər ɑː|hay, en plural
quite|kwaɪt|bastante
really|ˈrɪəli|realmente, muy
quiet|ˈkwaɪət|tranquilo
noisy|ˈnɔɪzi|ruidoso
per night|pə naɪt|por noche
double bed|ˌdʌbəl ˈbed|cama de matrimonio`),
triplets(`What’s the matter?|wɒts ðə ˈmætə|¿Qué te pasa?
hands|hændz|manos
eyes|aɪz|ojos
ears|ɪəz|orejas, oídos
feet|fiːt|pies
fingers|ˈfɪŋɡəz|dedos de la mano
toes|təʊz|dedos del pie
teeth|tiːθ|dientes
head|hed|cabeza
neck|nek|cuello
nose|nəʊz|nariz
gloves|ɡlʌvz|guantes
outside|ˌaʊtˈsaɪd|fuera
Mind the step.|maɪnd ðə step|Cuidado con el escalón.
queue here|kjuː hɪə|hacer cola aquí
staff only|stɑːf ˈəʊnli|solo personal`),
triplets(`a note|ə nəʊt|una nota
fridge|frɪdʒ|frigorífico
together|təˈɡeðə|juntos
tonight|təˈnaɪt|esta noche
bring|brɪŋ|traer
instead|ɪnˈsted|en su lugar
wait for|weɪt fɔː|esperar a
meet us|miːt ʌs|quedar con nosotros
tell her|tel hɜː|decírselo a ella
give it to him|ɡɪv ɪt tə hɪm|dárselo a él
call them|kɔːl ðem|llamarlos
Let’s go.|lets ɡəʊ|Vamos.`),
triplets(`a day off|ə deɪ ˈɒf|un día libre
in the morning|ɪn ðə ˈmɔːnɪŋ|por la mañana
in the evening|ɪn ði ˈiːvnɪŋ|por la tarde o noche
at night|ət naɪt|por la noche
work from home|wɜːk frəm həʊm|trabajar desde casa
do the washing-up|duː ðə ˌwɒʃɪŋ ˈʌp|fregar los platos
clean the kitchen|kliːn ðə ˈkɪtʃən|limpiar la cocina
by bus|baɪ bʌs|en autobús
go to work|ɡəʊ tə wɜːk|ir a trabajar
finish|ˈfɪnɪʃ|terminar`),
triplets(`What do you do?|wɒt də jə duː|¿A qué te dedicas?
hotel guests|həʊˈtel ɡests|huéspedes del hotel
meet people|miːt ˈpiːpəl|conocer gente
later|ˈleɪtə|más tarde
at work|ət wɜːk|en el trabajo
in a team|ɪn ə tiːm|en equipo
alone|əˈləʊn|a solas
wear a uniform|weər ə ˈjuːnɪfɔːm|llevar uniforme
free|friː|gratis o libre
lunchtime|ˈlʌntʃtaɪm|hora de comer`),
triplets(`go for a drink|ɡəʊ fər ə drɪŋk|ir a tomar algo
eat out|iːt ˈaʊt|comer fuera
stay in|steɪ ˈɪn|quedarse en casa
go out|ɡəʊ ˈaʊt|salir
in the week|ɪn ðə wiːk|entre semana
at weekends|ət ˌwiːkˈendz|los fines de semana
round here|raʊnd hɪə|por aquí
go shopping|ɡəʊ ˈʃɒpɪŋ|ir de compras
go to concerts|ɡəʊ tə ˈkɒnsəts|ir a conciertos
take photos|teɪk ˈfəʊtəʊz|hacer fotos
because|bɪˈkɒz|porque
bridge|brɪdʒ|puente`),
triplets(`open|ˈəʊpən|abrir, abierto
close|kləʊz|cerrar
from … to …|frəm … tə|desde … hasta …
opening times|ˈəʊpənɪŋ taɪmz|horario de apertura
gallery|ˈɡæləri|galería
a quarter past|ə ˈkwɔːtə pɑːst|y cuarto
half past|hɑːf pɑːst|y media
a quarter to|ə ˈkwɔːtə tə|menos cuarto
a single|ə ˈsɪŋɡəl|uno sencillo
a double|ə ˈdʌbəl|uno doble
oat milk|əʊt mɪlk|leche de avena
Anything else?|ˈeniθɪŋ els|¿Algo más?
to take away|tə teɪk əˈweɪ|para llevar
to have here|tə hæv hɪə|para tomar aquí
How much is that?|haʊ mʌtʃ ɪz ðæt|¿Cuánto es?
receipt|rɪˈsiːt|tique, recibo
change|tʃeɪndʒ|vuelta, cambio`),
triplets(`both of them|bəʊθ əv ðem|los dos
neither of them|ˈnaɪðər əv ðem|ninguno de los dos
quiet|ˈkwaɪət|tranquilo
Christmas lights|ˈkrɪsməs laɪts|luces de Navidad
together|təˈɡeðə|juntos
opposite|ˈɒpəzɪt|enfrente de
on foot|ɒn fʊt|a pie
last day|lɑːst deɪ|último día
wallet|ˈwɒlɪt|cartera
bring|brɪŋ|traer
see you soon|siː juː suːn|hasta pronto`)]
const useful=t=>{
 let entries=[...dayGloss[t.d-1]]
 if(t.d===4)entries.push(...bank['2a'])
 if(t.d===6)entries.push(...bank['2c'])
 if(t.d===8)entries.push(...verb)
 if(t.d===9)entries.push(...job)
 if(t.d===10)entries.push(...wh)
 return entries
}
