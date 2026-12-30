window.CERROJOS = [
  {
    title: "La última amarra",
    story: "El puerto de Troya arde. El piloto ha escondido en cuatro tablillas la palabra que suelta el cabo de proa.",
    clue: "NOCHE · 1\nMAR · 2\nVIENTO · 1\nGUERRA · 3\nEn cada fila toma la letra cuya posición marca el número. Cuenta desde la izquierda empezando en 1 y junta las cuatro letras de arriba abajo.",
    help: "En MAR, la segunda letra es A. Esa será también la segunda letra de la clave.",
    solution: "NAVE",
    accept: [],
    why: "La primera de NOCHE, la segunda de MAR, la primera de VIENTO y la tercera de GUERRA dan N, A, V y E. La nave ya puede zarpar.",
    sign: "E"
  },
  {
    title: "El juramento borrado",
    story: "Un remero había escrito su promesa en el antebrazo. El fruto de los lotófagos ha sembrado su nombre entre las letras.",
    clue: "VLOTOOLVLOTOER\nTacha cada bloque completo LOTO. Conserva todas las demás letras en su orden original. ¿Qué verbo recupera el remero?",
    help: "Se han colado dos bloques de cuatro letras. Quedarán seis letras.",
    solution: "VOLVER",
    accept: [],
    why: "V · LOTO · OLV · LOTO · ER. Al retirar las dos intrusiones se lee VOLVER. El remero recuerda su promesa.",
    sign: "L"
  },
  {
    title: "Tres escondites",
    story: "Polifemo se acerca. Has ocultado la estaca en un único montón de la cueva. De las tres voces que oyes en la oscuridad, solo una dice la verdad.",
    clue: "Los montones son CENIZA, LANA y PAJA.\nVoz 1. «La estaca está en la lana».\nVoz 2. «La estaca está fuera de la ceniza».\nVoz 3. «La estaca está fuera de la lana».\nEscribe el nombre del montón que esconde la estaca.",
    help: "Las voces 1 y 3 se contradicen. Entre las dos ya hay una verdad.",
    solution: "CENIZA",
    accept: ["LA CENIZA", "CENIZAS"],
    why: "Si la primera y la tercera se contradicen, una de ellas dice la verdad. La segunda tiene que mentir. La estaca está en la ceniza y la voz 3 es la única veraz.",
    sign: "R"
  },
  {
    title: "La rosa del odre",
    story: "Eolo ha cosido una cuadrícula en el cuero. Al escapar, los vientos hacen saltar el broche de una casilla a otra. Reconstruye su recorrido para cerrarlo.",
    clue: "Fila superior    1  2  3\nFila central     4  5  6\nFila inferior    7  8  9\nParte del 5. Avanza una casilla por orden recibida. Norte, este, sur, sur, oeste. Escribe juntas las cinco cifras de destino. Omite la salida.",
    help: "El norte está arriba y el este a la derecha. Los dos primeros movimientos te llevan al 2 y al 3.",
    solution: "23698",
    accept: [],
    why: "Desde el 5 subes al 2, giras al 3, bajas al 6 y después al 9. Un paso a la izquierda te deja en el 8.",
    sign: "E"
  },
  {
    title: "El instante de la huida",
    story: "Los lestrigones arrojan piedras desde tres salientes. Cuando los tres grupos lancen a la vez, se agacharán a buscar más rocas. Esa será tu oportunidad.",
    clue: "Los tres grupos acaban de lanzar juntos en el segundo 0. El primero repite cada 4 segundos, el segundo cada 6 y el tercero cada 9. ¿En qué segundo volverán a coincidir por primera vez? Escribe solo el número.",
    help: "Anota los múltiplos de 9 mayores que cero y busca el primero que también puedas dividir entre 4 y entre 6 sin que sobre nada.",
    solution: "36",
    accept: ["36 segundos", "treinta y seis"],
    why: "Los lanzamientos del tercer grupo caen en 9, 18, 27 y 36. Solo el 36 es también múltiplo de 4 y de 6. En ese instante los tres salientes quedan libres.",
    sign: "G"
  },
  {
    title: "El rótulo de los dos frascos",
    story: "Circe y Hermes han usado la misma palabra griega para dos sustancias de efectos opuestos. El armario de los remedios pide la palabra que comparten.",
    clue: "Frasco de Circe · τὸ φάρμακον ποιεῖ\nFrasco de Hermes · τὸ ἀγαθὸν φάρμακον λαμβάνει\nRetira el artículo τὸ de ambas etiquetas. Copia la única palabra que sigue apareciendo en las dos. Puedes escribirla en griego o transcribirla con letras latinas.",
    help: "Tiene ocho letras griegas. En la primera escena se traduce por «pócima» y en la última por «remedio».",
    solution: "φάρμακον",
    accept: ["pharmakon", "farmakon", "farmacon", "pharmacon"],
    why: "Queda φάρμακον en ambos frascos. El adjetivo ἀγαθόν y la intervención de Hermes permiten reconocer el remedio que protege a Odiseo.",
    sign: "R"
  },
  {
    title: "El peso de una sombra",
    story: "A orillas del Océano, la sombra de la madre de Odiseo señala una balanza. En un platillo hay una palabra. En el otro tendrás que poner su valor numérico.",
    clue: "La palabra es ψυχὴν, tal como aparece en el pasaje. Suma el valor de cada letra, incluida la final. Ignora los acentos.\nη = 8 · ν = 50 · υ = 400 · χ = 600 · ψ = 700\nEscribe la suma en cifras.",
    help: "En la isopsefía cada letra aporta su propio valor. La primera mitad del cálculo es 700 + 400 + 600.",
    solution: "1758",
    accept: [],
    why: "ψ + υ + χ + η + ν suman 700 + 400 + 600 + 8 + 50. La balanza se equilibra en 1758. La ν del acusativo también cuenta.",
    sign: "E"
  },
  {
    title: "El rumbo bajo el canto",
    story: "Las sirenas ahogan las órdenes del piloto. Queda una estrofa grabada en el mástil. El rumbo de emergencia se oculta en el comienzo de sus versos.",
    clue: "Nadie suelte las ataduras.\nOíd el golpe de los remos.\nResistid la voz del agua.\nTensad los cabos del mástil.\nEvitad los arrecifes.\nForma un acróstico leyendo la inicial de cada verso de arriba abajo. Escribe el punto cardinal.",
    help: "La primera letra sale de «Nadie» y la segunda de «Oíd». Busca una palabra de cinco letras.",
    solution: "NORTE",
    accept: ["EL NORTE"],
    why: "Nadie, Oíd, Resistid, Tensad y Evitad dejan las iniciales N, O, R, T y E. El piloto recupera su rumbo secreto.",
    sign: "S"
  },
  {
    title: "La maniobra de seis remos",
    story: "Escila levanta a seis compañeros. Sobre los seis remos que caen a cubierta hay letras. El timonel recuerda en qué orden golpearon la madera.",
    clue: "Remo 1 · A      Remo 2 · E\nRemo 3 · P      Remo 4 · S\nRemo 5 · A      Remo 6 · C\nLee primero los remos pares de menor a mayor y después los impares, también de menor a mayor. Escribe la orden de seis letras.",
    help: "Los golpes empiezan por 2, 4 y 6. Después vuelve al número impar más bajo.",
    solution: "ESCAPA",
    accept: [],
    why: "Los remos 2, 4 y 6 forman ESC. Los remos 1, 3 y 5 completan APA. La orden del timonel es ESCAPA.",
    sign: "O"
  },
  {
    title: "Siete años en la isla",
    story: "Odiseo sabe que una inscripción nombra el medio de huida. Calipso ha adelantado cada letra siete posiciones, una por cada año de cautiverio.",
    clue: "Inscripción · I H S Z H\nAlfabeto · ABCDEFGHIJKLMNOPQRSTUVWXYZ\nRetrocede siete posiciones por letra en esta fila sin Ñ. Cuenta la letra anterior como primer paso. ¿Qué tendrás que construir?",
    help: "La H retrocede por G, F, E, D, C, B y llega a la A. Esa letra se repite dos veces.",
    solution: "BALSA",
    accept: ["LA BALSA", "UNA BALSA"],
    why: "Al retroceder siete lugares, I da B, H da A, S da L y Z da S. La H final cierra BALSA. Odiseo ya sabe cómo abandonar la isla.",
    sign: "A"
  },
  {
    title: "Los paños de Nausícaa",
    story: "La corriente ha mezclado cinco paños bordados. Cada uno recoge un momento del encuentro junto al río. Nausícaa reconocerá el relato si los tiendes en orden.",
    clue: "1 · Las criadas huyen.\n2 · Las jóvenes juegan a la pelota.\n3 · Nausícaa se queda sola.\n4 · Nausícaa lava la ropa.\n5 · Odiseo sale del bosque.\nOrdénalos según se cuentan en el pasaje. Toma el comienzo del juego como anterior a la aparición de Odiseo. Escribe los cinco números seguidos.",
    help: "El lavado abre el relato. El héroe sale del bosque mientras las jóvenes están jugando. La huida de las criadas deja sola a la princesa.",
    solution: "42513",
    accept: [],
    why: "Primero lava la ropa (4), luego juegan a la pelota (2). Odiseo sale del bosque (5), las criadas huyen (1) y Nausícaa permanece allí (3).",
    sign: "I"
  },
  {
    title: "Dos miradas ante la puerta",
    story: "Argos y su amo se reconocen sin decir una palabra. El guardián de la casa exige reconstruir su diálogo de gestos.",
    clue: "Escribe A si actúa Argos y O si actúa Odiseo. Sigue esta lista y une las cinco letras.\n1 · Se acerca a la puerta.\n2 · Ve llegar al otro.\n3 · Mueve la cola.\n4 · Ya no tiene fuerzas para acercarse.\n5 · Se seca una lágrima.",
    help: "En Ὀδυσσέα προσιόντα, el que se acerca está en acusativo. El sujeto de εἶδε es el perro. En la última frase cambia el sujeto.",
    solution: "OAAAO",
    accept: ["Odiseo Argos Argos Argos Odiseo"],
    why: "Odiseo llega. Argos lo ve, mueve la cola y no puede acercarse. Odiseo se seca la lágrima. La secuencia queda enmarcada por dos O.",
    sign: "T"
  },
  {
    title: "Las marcas de Euriclea",
    story: "En la tablilla de Euriclea, cada copia de la derecha tiene una letra de más. Al reunir esas marcas sabrás qué ha reconocido la anciana.",
    clue: "ΠΟΔΑΣ → ΠΟΟΔΑΣ\nΥΔΩΡ → ΥΥΔΩΡ\nΓΡΑΥΣ → ΓΡΑΛΥΣ\nΣΚΕΛΟΣ → ΣΚΗΕΛΟΣ\nΦΡΕΝΑ → ΦΡΕΝΑΝ\nExtrae la letra añadida en cada fila y léelas de arriba abajo. Copia la forma griega resultante o su traducción al español.",
    help: "En ΠΟΟΔΑΣ sobra una Ο. La segunda fila añade una Υ. Busca en el pasaje una palabra que empiece por esas dos letras.",
    solution: "οὐλήν",
    accept: ["cicatriz", "la cicatriz", "oulen", "oulhn"],
    why: "Las letras añadidas son Ο, Υ, Λ, Η y Ν. En τὴν οὐλὴν ἔγνω, «reconoció la cicatriz», esa palabra es el objeto directo de ἔγνω.",
    sign: "A"
  },
  {
    title: "El ojo de las hachas",
    story: "Antes de disparar, Odiseo ensaya la alineación con cinco anillas de bronce. Cada anilla lleva grabada una palabra de cinco letras.",
    clue: "CAPAS · CRUJE · VELAS · PESCA · TROYA\nLa flecha atraviesa el centro exacto de cada palabra. Lee de izquierda a derecha las letras que toca. ¿Qué necesita mantener firme el arquero?",
    help: "Deja dos letras a cada lado de la flecha. En CAPAS atraviesa la P.",
    solution: "PULSO",
    accept: ["EL PULSO"],
    why: "Las cinco letras centrales son P, U, L, S y O. Con el pulso firme, Odiseo puede tensar el arco.",
    sign: "C"
  },
  {
    title: "La trama de Penélope",
    story: "Penélope descubre dos hebras bajo el lecho. Para conocer el secreto que lo mantiene unido a la tierra, tendrás que tejer y destejer como ella.",
    clue: "Hebra superior · R  I  E\nHebra inferior · S  C  A\nLee la superior de izquierda a derecha y la inferior de derecha a izquierda. Alterna una letra de cada hebra, empezando por la superior. Escribe la palabra de seis letras.",
    help: "La hebra de arriba empieza con R. En la de abajo, empieza por la A del extremo derecho. Vuelve después a la I de arriba.",
    solution: "RAÍCES",
    accept: ["LAS RAÍCES"],
    why: "Al entrelazar R, I, E con A, C, S se lee RAÍCES. Odiseo talló una pata del lecho en el tronco de un olivo arraigado en la tierra. Penélope reconoce al autor de la obra.",
    sign: "A"
  }
];
