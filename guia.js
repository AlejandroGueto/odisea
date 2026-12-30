/* Guía de consulta. Los cuadros siguen la norma ática salvo indicación expresa. */
(() => {
  'use strict';
  const fichas = [];
  const casos = ['Nominativo', 'Vocativo', 'Acusativo', 'Genitivo', 'Dativo'];
  const personas = ['1ª singular','2ª singular','3ª singular','1ª plural','2ª plural','3ª plural'];
  const ficha = (tag, title, stages, html) => fichas.push({tag, title, html: html.join('').normalize('NFC'), stages});
  const p = s => '<p>'+s+'</p>';
  const h = s => '<h3>'+s+'</h3>';
  const u = (...items) => '<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
  function tabla(cab, ...filas) {
    const cols = cab.split('|');
    return '<div class="scroll"><table><thead><tr>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+
      filas.map(f=>{
        const cells = typeof f === 'string' ? f.split('|') : f;
        if(cells.length !== cols.length) throw Error('Revisar cuadro '+cab);
        return '<tr><th scope="row">'+cells[0]+'</th>'+cells.slice(1).map(c=>'<td>'+c+'</td>').join('')+'</tr>';
      }).join('')+'</tbody></table></div>';
  }
  function modelo(cab, filas, ...columnas) {
    const cols = columnas.map(c=>c.split(' '));
    if(cols.some(c=>c.length!==filas.length)) throw Error('Revisar modelo '+cab);
    return tabla(cab,...filas.map((k,i)=>[k,...cols.map(c=>c[i].replaceAll('/',' / '))]));
  }
  const decl = (cab,...c) => modelo('Caso|'+cab,casos,...c);
  const pron = (...c) => modelo('Caso|Masculino|Femenino|Neutro',casos.filter((_,i)=>i!==1),...c);
  const conj = (cab,...c) => modelo('Persona|'+cab,personas,...c);
  const guiaPar = p('Cada celda presenta <strong>singular / plural</strong>. Las formas se dan aisladas, con su acento de diccionario.');
  // La división es escolar. En una terminación pueden confluir la vocal del tema y la desinencia.
  const partes = cuadro => cuadro.replace(/([\u0370-\u03ff\u1f00-\u1fff]+)~([\u0370-\u03ff\u1f00-\u1fff]+(?:\(ν\))?)/gu,
    '<span lang="grc"><span class="stem">$1</span><strong class="ending">$2</strong></span>');
  const prueba = (pregunta,solucion) => '<details><summary>'+pregunta+'</summary>'+p(solucion)+'</details>';
  ficha('Lengua','Alfabeto y lectura en voz alta',[1,2,3,7,8,11,14],[
    p('Lee una oración por grupos de sentido. Prueba primero con <strong>οἱ ἄνεμοι</strong>, «los vientos». Repite después <strong>ἐκ τοῦ ἀσκοῦ</strong>, «del odre», y añade <strong>ἐξέρχονται</strong>, «salen». Haz una pausa al final de la oración.'),
    h('Las 24 letras'),
    tabla('Letra|Nombre|Sonido orientativo|Ejemplo',
      'Α α|alfa|a|ἀνήρ, hombre','Β β|beta|b|βίος, vida','Γ γ|gamma|g de «gato», también ante ε e ι|γῆ, tierra',
      'Δ δ|delta|d|δόμος, casa','Ε ε|épsilon|e breve|ἐν, en','Ζ ζ|dseta|ds en la lectura escolar|Ζέφυρος, Céfiro',
      'Η η|eta|e abierta larga [ɛː]|ἡμέρα, día','Θ θ|theta|[θ], como la z en la pronunciación castellana con distinción|θεός, dios',
      'Ι ι|iota|i|Ἰθάκη, Ítaca','Κ κ|kappa|k|κύων, perro','Λ λ|lambda|l|λίθος, piedra','Μ μ|mi|m|μήτηρ, madre',
      'Ν ν|ni|n|νόστος, regreso','Ξ ξ|xi|ks|ξύλον, madera','Ο ο|ómicron|o breve|ὁδός, camino','Π π|pi|p|πατρίς, patria',
      'Ρ ρ|ro|r|ῥέω, fluir','Σ σ ς|sigma|s, con ς a final de palabra|σῶμα, cuerpo','Τ τ|tau|t|τόξον, arco',
      'Υ υ|ípsilon|[y], una i con los labios redondeados|ὕδωρ, agua','Φ φ|fi|f|φάρμακον, remedio',
      'Χ χ|ji|[x], como la jota de «caja»|χείρ, mano','Ψ ψ|psi|ps|ψυχή, alma','Ω ω|omega|o abierta larga [ɔː]|ὦτα, orejas'),
    h('Vocales, diptongos y espíritus'),
    p('En la escritura habitual, <strong>ε, ο</strong> son breves y <strong>η, ω</strong> largas. La cantidad de α, ι, υ puede variar. El signo ː indica duración. En γγ, la primera gamma es nasal, como la n de «tengo».'),
    tabla('Grafía|Lectura de apoyo|Ejemplo','αι · οι|ai · oi|καί, y · οἱ, los','αυ · ευ|au · eu|ναῦται, marineros · φεύγω, huyo','ει · ου|ei · u|λείπω, dejo · τοῦ, del','ᾳ · ῃ · ῳ|vocal con iota suscrita muda|χώρᾳ, τῇ, πλοίῳ','ἀ · ἁ|espíritu suave sin aspiración · áspero con aspiración|ἀνήρ, hombre · ἁρπάζω, arrebato','αἰ · αἱ|el espíritu se escribe sobre la segunda vocal|αἱ, las','ϊ · ϋ|diéresis, vocal en sílaba propia|ἄϋπνος, insomne'),
    h('Qué se oye en el juego'),
    p('Usamos una lectura escolar erasmiana. Las lecturas se han creado a partir de una transcripción fonética del griego antiguo. El objetivo es distinguir ει (ei) de ου (u), articular ζ como ds y omitir el sonido de la iota suscrita. En οἱ, procura que se oiga la aspiración inicial. En ἐγγύς, la primera γ suena nasal. En θάλατταν, alarga el contacto de la lengua al leer ττ.'),
    p('La síntesis marca el acento mediante intensidad y aproxima varias duraciones. La pronunciación histórica cambió con la época y el dialecto. La lectura sirve de apoyo para practicar y no reproduce con exactitud el acento musical de un aedo.'),
    h('Acentos en contexto'),
    p('Compara <strong>θεός</strong> y <strong>θεὸς τὸν νόστον</strong>. El agudo de la última sílaba suele pasar a grave ante otra palabra sin pausa. El circunflejo se escribe sobre una vocal larga o un diptongo, como en ναῦται. Una palabra enclítica puede dar lugar a un segundo acento en la anterior, como en ἄγριοί εἰσιν.')
  ]);
  ficha('Sintaxis','Cómo analizar y traducir un pasaje',[1,3,4,6,9,12,15],[
    h('Una oración de la cueva'),
    p('<strong>ὁ μὲν δεινὸς Κύκλωψ τοὺς ἑταίρους ἐν τῷ σκοτεινῷ ἄντρῳ ἐσθίει.</strong>'),
    u('<strong>1. Busca el verbo.</strong> Ἐσθίει significa «come» y está en 3ª persona del singular. Busca un sujeto compatible.',
      '<strong>2. Forma grupos.</strong> El artículo ὁ, el adjetivo δεινός y Κύκλωψ concuerdan en nominativo masculino singular. Μέν anuncia un contraste, aunque interrumpa ese grupo.',
      '<strong>3. Delimita las preposiciones.</strong> Ἐν rige todo el grupo en dativo, τῷ σκοτεινῷ ἄντρῳ. Responde a «¿dónde?».',
      '<strong>4. Busca los argumentos del verbo.</strong> Τοὺς ἑταίρους, en acusativo, responde a «¿a quiénes devora?».',
      '<strong>5. Redacta.</strong> «En la oscura cueva, el terrible cíclope devora a los compañeros». La siguiente oración empieza con ὁ δὲ Ὀδυσσεύς, que enlazamos con «Odiseo, por su parte».'),
    h('Cómo comprobar una hipótesis'),
    p('Sustituye el sujeto por un plural y predice el cambio. <strong>ὁ Κύκλωψ ἐσθίει</strong>, «el cíclope come», pasa a <strong>οἱ Κύκλωπες ἐσθίουσιν</strong>, «los cíclopes comen». El grupo τοὺς ἑταίρους conserva el acusativo.'),
    p('Si el sujeto es neutro plural, considera también la concordancia en singular. Si el verbo admite una forma media, consulta su significado antes de decidir entre «se», una pasiva o una traducción activa.'),
    h('Dos nombres, un artículo intercalado'),
    p('Odiseo desea escuchar <strong>τὴν τῶν Σειρήνων ᾠδήν</strong>. Empieza por los extremos. Τήν y ᾠδήν concuerdan en acusativo femenino singular. Entre ambos aparece el genitivo plural τῶν Σειρήνων. El grupo entero se traduce «el canto de las sirenas».'),
    prueba('¿Cómo desharías el grupo τῶν τοῦ Ἡλίου βοῶν?', 'Une τῶν con βοῶν y coloca después el genitivo singular τοῦ Ἡλίου, «de las vacas del Sol». El genitivo exterior depende de ἀπέχεσθαι, «mantenerse apartado de». El interior identifica al dueño.'),
    prueba('Si el verbo está al final, ¿el primer nombre es siempre el sujeto?', 'En τοὺς ἑταίρους ὁ Κύκλωψ ἐσθίει sigue comiendo el cíclope. El artículo τούς señala acusativo. Adelantar el objeto permite destacarlo sin cambiar quién actúa.')
  ]);
  ficha('Gramática','El artículo y los cinco casos',[1,2,3,4,5,7,10,13,15],[
    guiaPar,pron('ὁ/οἱ τόν/τούς τοῦ/τῶν τῷ/τοῖς','ἡ/αἱ τήν/τάς τῆς/τῶν τῇ/ταῖς','τό/τά τό/τά τοῦ/τῶν τῷ/τοῖς'),
    p('El artículo no tiene vocativo. En una llamada puede anteponerse la partícula ὦ. El artículo griego también puede preceder a nombres propios. Traduce ὁ Ὀδυσσεύς por «Odiseo».'),
    tabla('Caso|Función frecuente|Grupo en contexto|Traducción',
      'Nominativo|Sujeto|οἱ ἄνεμοι φέρουσιν|los vientos arrastran',
      'Nominativo|Atributo del sujeto|ἄγριοί εἰσιν|son salvajes',
      'Vocativo|Llamada|ὦ φίλε|¡amigo!',
      'Acusativo|Complemento directo|τὸ τόξον λαμβάνει|coge el arco',
      'Genitivo|Complemento del nombre|ἡ ψυχὴ τῆς μητρός|el alma de la madre',
      'Genitivo|Conjunto del que se toma una parte|ἓξ τῶν ἑταίρων|seis de los compañeros',
      'Genitivo|Complemento de un verbo|τοῦ νόστου ἐπιθυμεῖ|desea el regreso',
      'Dativo|Destinatario|τοῖς ἑταίροις ἔδοσαν|dieron a los compañeros',
      'Dativo|Instrumento|σφαίρᾳ ἔπαιζον|jugaban con una pelota',
      'Dativo|Persona afectada|τοὺς πόδας Ὀδυσσεῖ ἔνιζε|le lavaba los pies a Odiseo'),
    h('Formas que coinciden'),
    p('En neutro son iguales el nominativo, el vocativo y el acusativo de cada número. En <strong>οἱ Ἀχαιοὶ τὰ πλοῖα πληροῦσιν</strong>, «los aqueos cargan las naves», πλοῖα es objeto. En <strong>τὰ πλοῖα ἀπόλλυται</strong>, «las naves se pierden», es sujeto. El artículo por sí solo no resuelve la ambigüedad.'),
    h('El artículo puede convertir una expresión en nombre'),
    tabla('Grupo|Qué sustantiva el artículo|Traducción posible','οἱ ἀγαθοί|Un adjetivo masculino plural|los buenos','τὸ καλόν|Un adjetivo neutro singular|lo bello','οἱ ἐν τῷ ἄντρῳ|Un grupo preposicional|quienes están en la cueva','τὸ πλεῖν|Un infinitivo|la navegación, el hecho de navegar'),
    prueba('En ἐν τῷ σπηλαίῳ, ¿basta τῷ para determinar el género?', 'Τῷ puede ser masculino o neutro. El enunciado τὸ σπήλαιον, τοῦ σπηλαίου confirma el neutro. La preposición ἐν rige dativo aquí, «en la cueva».')
  ]);
  ficha('Gramática','Primera y segunda declinaciones',[1,2,3,4,6,8,10,11,14],[
    guiaPar,h('Primera declinación · femeninos'),
    p('Lee las columnas en este orden. En <strong>α pura</strong> se mantiene la alfa de χώρα. En <strong>α mixta</strong>, también llamada impura, la de θάλαττα alterna con η. En el modelo en <strong>η</strong>, ψυχή conserva esa vocal en todo el singular.'),
    decl('Tierra|Mar|Alma','χώρα/χῶραι χώρα/χῶραι χώραν/χώρας χώρας/χωρῶν χώρᾳ/χώραις','θάλαττα/θάλατται θάλαττα/θάλατται θάλατταν/θαλάττας θαλάττης/θαλαττῶν θαλάττῃ/θαλάτταις','ψυχή/ψυχαί ψυχή/ψυχαί ψυχήν/ψυχάς ψυχῆς/ψυχῶν ψυχῇ/ψυχαῖς'),
    p('En ático, tras ε, ι o ρ suele conservarse α en genitivo y dativo del singular. Compara χώρας con θαλάττης. En los sustantivos de la primera, el genitivo plural termina en -ῶν. La forma χώρας puede ser genitivo singular o acusativo plural.'),
    h('Primera declinación · masculinos'),
    decl('Marinero|Joven','ναύτης/ναῦται ναῦτα/ναῦται ναύτην/ναύτας ναύτου/ναυτῶν ναύτῃ/ναύταις','νεανίας/νεανίαι νεανία/νεανίαι νεανίαν/νεανίας νεανίου/νεανιῶν νεανίᾳ/νεανίαις'),
    p('Los modelos en -ης y -ας tienen genitivo singular en -ου. Observa el vocativo de ναύτης, ὦ ναῦτα. El género se ve en la concordancia de οἱ πιστοὶ ναῦται, «los fieles marineros».'),
    h('Segunda declinación'),
    decl('Viento, masculino|Isla, femenino|Nave, neutro','ἄνεμος/ἄνεμοι ἄνεμε/ἄνεμοι ἄνεμον/ἀνέμους ἀνέμου/ἀνέμων ἀνέμῳ/ἀνέμοις','νῆσος/νῆσοι νῆσε/νῆσοι νῆσον/νήσους νήσου/νήσων νήσῳ/νήσοις','πλοῖον/πλοῖα πλοῖον/πλοῖα πλοῖον/πλοῖα πλοίου/πλοίων πλοίῳ/πλοίοις'),
    p('Memoriza cada sustantivo con el artículo y el genitivo. <strong>Ἡ νῆσος, τῆς νήσου</strong> es femenino y sigue la segunda declinación. Así se explica πρὸς τὴν νῆσον, «hacia la isla».'),
    prueba('¿Qué cambia al pasar de τῆς χώρας a τὰς χώρας?', 'La misma forma χώρας acompaña al genitivo singular τῆς, «de la tierra», y al acusativo plural τάς, «las tierras». En τῇ χώρᾳ el dativo singular lleva iota suscrita tanto en el artículo como en el sustantivo.')
  ]);
  ficha('Gramática','Tercera declinación y formas especiales',[1,3,5,6,7,9,10,12,13,14,15],[
    guiaPar,p('Parte del genitivo. En Κύκλωπος se ve el tema Κυκλωπ-. Al añadir la sigma del nominativo, π + σ da ψ. En πατρίδος aparece πατριδ-, cuya dental cae ante sigma.'),
    h('Oclusivas y nasales'),
    decl('Cíclope|Divinidad|Cuerpo','Κύκλωψ/Κύκλωπες Κύκλωψ/Κύκλωπες Κύκλωπα/Κύκλωπας Κύκλωπος/Κυκλώπων Κύκλωπι/Κύκλωψι(ν)','δαίμων/δαίμονες δαῖμον/δαίμονες δαίμονα/δαίμονας δαίμονος/δαιμόνων δαίμονι/δαίμοσι(ν)','σῶμα/σώματα σῶμα/σώματα σῶμα/σώματα σώματος/σωμάτων σώματι/σώμασι(ν)'),
    h('Temas en silbante, vocal y diptongo'),
    decl('Flor|Ciudad|Rey','ἄνθος/ἄνθη ἄνθος/ἄνθη ἄνθος/ἄνθη ἄνθους/ἀνθῶν ἄνθει/ἄνθεσι(ν)','πόλις/πόλεις πόλι/πόλεις πόλιν/πόλεις πόλεως/πόλεων πόλει/πόλεσι(ν)','βασιλεύς/βασιλεῖς βασιλεῦ/βασιλεῖς βασιλέα/βασιλέας βασιλέως/βασιλέων βασιλεῖ/βασιλεῦσι(ν)'),
    p('Compara el modelo βασιλεύς con <strong>Ὀδυσσεύς</strong>. El acusativo es Ὀδυσσέα, el genitivo Ὀδυσσέως y el dativo Ὀδυσσεῖ. En la escena del lecho de Penélope encontrarás λέχος, λέχους, como ἄνθος, ἄνθους.'),
    h('Cuándo sirve quitar -ος y cuándo hay que reconstruir'),
    tabla('Genitivo|Tema de referencia|Operación','σώματος|σωματ-|Quita -ος. La τ desaparece al final de σῶμα y reaparece en σώματα.','λέχους|λεχεσ-|La σ desaparece entre vocales. La contracción de ε y ο da ου.','πόλεως|πολι- y πολε-|Reconoce la alternancia entre πόλιν y πόλεως. El genitivo termina en -εως.','ἀνδρός|ἀνδρ-|El nominativo ἀνήρ muestra otra forma del tema. Aprende también el acusativo ἄνδρα.'),
    h('La familia y la casa'),
    decl('Hombre, marido|Mujer, esposa|Padre|Madre',
      'ἀνήρ/ἄνδρες ἄνερ/ἄνδρες ἄνδρα/ἄνδρας ἀνδρός/ἀνδρῶν ἀνδρί/ἀνδράσι(ν)',
      'γυνή/γυναῖκες γύναι/γυναῖκες γυναῖκα/γυναῖκας γυναικός/γυναικῶν γυναικί/γυναιξί(ν)',
      'πατήρ/πατέρες πάτερ/πατέρες πατέρα/πατέρας πατρός/πατέρων πατρί/πατράσι(ν)',
      'μήτηρ/μητέρες μῆτερ/μητέρες μητέρα/μητέρας μητρός/μητέρων μητρί/μητράσι(ν)'),
    h('Busca el lema en las escenas de reconocimiento'),
    tabla('Forma del texto|Nominativo y genitivo|Análisis','τὰ ὦτα|οὖς, ὠτός|acusativo neutro plural, las orejas','τοὺς πόδας|πούς, ποδός|acusativo masculino plural, los pies','λευκῷ ὀδόντι|ὀδούς, ὀδόντος|dativo masculino singular, con un colmillo blanco','ἐν ταῖς χερσί|χείρ, χειρός|dativo femenino plural, en las manos','τὴν φρένα|φρήν, φρενός|acusativo femenino singular, el ánimo','τὸ ὕδωρ|ὕδωρ, ὕδατος|nominativo neutro singular en el lavado de pies, el agua')
  ]);
  ficha('Gramática','Adjetivos y concordancia',[1,3,4,5,6,9,10,14],[
    guiaPar,p('El adjetivo concuerda en género, número y caso con el sustantivo. Puede pertenecer a otra declinación. En <strong>οἱ ἄφρονες ἑταῖροι</strong>, «los insensatos compañeros», ἄφρονες sigue la tercera y ἑταῖροι la segunda.'),
    h('Primera clase · καλός, καλή, καλόν'),
    decl('Masculino|Femenino|Neutro','καλός/καλοί καλέ/καλοί καλόν/καλούς καλοῦ/καλῶν καλῷ/καλοῖς','καλή/καλαί καλή/καλαί καλήν/καλάς καλῆς/καλῶν καλῇ/καλαῖς','καλόν/καλά καλόν/καλά καλόν/καλά καλοῦ/καλῶν καλῷ/καλοῖς'),
    p('El femenino suele seguir la primera declinación y los otros dos géneros la segunda. Algunos adjetivos tienen dos terminaciones, como ἀθάνατος, ἀθάνατον, «inmortal». El masculino y el femenino comparten forma.'),
    h('Tercera y primera · ἡδύς, ἡδεῖα, ἡδύ'),
    pron('ἡδύς/ἡδεῖς ἡδύν/ἡδεῖς ἡδέος/ἡδέων ἡδεῖ/ἡδέσι(ν)','ἡδεῖα/ἡδεῖαι ἡδεῖαν/ἡδείας ἡδείας/ἡδειῶν ἡδείᾳ/ἡδείαις','ἡδύ/ἡδέα ἡδύ/ἡδέα ἡδέος/ἡδέων ἡδεῖ/ἡδέσι(ν)'),
    p('El modelo se reconoce en τὸν ἡδὺν καρπόν, «el dulce fruto». También lo sigue ὀξύς, «afilado», que aparece en neutro en τὸ ὀξὺ ξύλον.'),
    h('Dos terminaciones de la tercera declinación'),
    p('Para describir a un compañero insensato se usa ἄφρων, ἄφρον. Para valorar un relato como verdadero se usa ἀληθής, ἀληθές. Las dos primeras columnas siguen un tema en nasal. Las dos últimas, un tema en silbante.'),
    decl('Insensato · masc. y fem.|Insensato · neutro|Verdadero · masc. y fem.|Verdadero · neutro',
      'ἄφρων/ἄφρονες ἄφρον/ἄφρονες ἄφρονα/ἄφρονας ἄφρονος/ἀφρόνων ἄφρονι/ἄφροσι(ν)',
      'ἄφρον/ἄφρονα ἄφρον/ἄφρονα ἄφρον/ἄφρονα ἄφρονος/ἀφρόνων ἄφρονι/ἄφροσι(ν)',
      'ἀληθής/ἀληθεῖς ἀληθές/ἀληθεῖς ἀληθῆ/ἀληθεῖς ἀληθοῦς/ἀληθῶν ἀληθεῖ/ἀληθέσι(ν)',
      'ἀληθές/ἀληθῆ ἀληθές/ἀληθῆ ἀληθές/ἀληθῆ ἀληθοῦς/ἀληθῶν ἀληθεῖ/ἀληθέσι(ν)'),
    prueba('¿Cómo pasa οἱ ἄφρονες ἑταῖροι a complemento directo?', 'Τοὺς ἄφρονας ἑταίρους. El adjetivo tiene acusativo plural en -ας y el sustantivo en -ους. El caso, el género y el número coinciden.'),
    h('Dos modelos irregulares'),
    p('<strong>Μέγας, μεγάλη, μέγα</strong> significa «grande». El tema μεγαλ- aparece en todo el femenino y en buena parte del masculino y el neutro.'),
    pron('μέγας/μεγάλοι μέγαν/μεγάλους μεγάλου/μεγάλων μεγάλῳ/μεγάλοις','μεγάλη/μεγάλαι μεγάλην/μεγάλας μεγάλης/μεγάλων μεγάλῃ/μεγάλαις','μέγα/μεγάλα μέγα/μεγάλα μεγάλου/μεγάλων μεγάλῳ/μεγάλοις'),
    p('<strong>Πολύς, πολλή, πολύ</strong> significa «mucho». Distingue los temas πολυ- y πολλ-.'),
    pron('πολύς/πολλοί πολύν/πολλούς πολλοῦ/πολλῶν πολλῷ/πολλοῖς','πολλή/πολλαί πολλήν/πολλάς πολλῆς/πολλῶν πολλῇ/πολλαῖς','πολύ/πολλά πολύ/πολλά πολλοῦ/πολλῶν πολλῷ/πολλοῖς'),
    h('πᾶς, πᾶσα, πᾶν · todo'),
    pron('πᾶς/πάντες πάντα/πάντας παντός/πάντων παντί/πᾶσι(ν)','πᾶσα/πᾶσαι πᾶσαν/πάσας πάσης/πασῶν πάσῃ/πάσαις','πᾶν/πάντα πᾶν/πάντα παντός/πάντων παντί/πᾶσι(ν)'),
    prueba('En πάντα τὰ πλοῖα ἀπόλλυται, ¿por qué se traduce «todas las naves se pierden»?', 'Πάντα concuerda con τὰ πλοῖα, sujeto neutro plural de un verbo en singular. La misma forma πάντα podría ser un acusativo masculino singular en otro contexto.'),
    h('Posición y función'),
    p('<strong>Ἡ καλὴ νύμφη</strong> es «la hermosa ninfa». Si el adjetivo ocupa posición predicativa, <strong>καλὴ ἡ νύμφη</strong> puede significar «la ninfa es hermosa», con la cópula omitida. En <strong>τοὺς ἄνδρας σύας ποιεῖ</strong>, el nombre σύας expresa en qué convierte Circe a los hombres. Es un predicativo del complemento directo.')
  ]);
  ficha('Gramática','Personales, demostrativos y relativos',[6,7,8,9,10,12,13,15],[
    h('Pronombres personales'),
    tabla('Caso|Yo|Tú|Nosotros|Vosotros','Nominativo|ἐγώ|σύ|ἡμεῖς|ὑμεῖς','Acusativo|ἐμέ, με|σέ, σε|ἡμᾶς|ὑμᾶς','Genitivo|ἐμοῦ, μου|σοῦ, σου|ἡμῶν|ὑμῶν','Dativo|ἐμοί, μοι|σοί, σοι|ἡμῖν|ὑμῖν'),
    p('En singular hay formas tónicas y enclíticas. La terminación personal del verbo ya indica el sujeto. El ἐγώ de <strong>ἐγὼ τὸν πόδα τοῦ λέχους ἐποίησα</strong> destaca al constructor, «yo hice la pata de la cama».'),
    h('Tres usos de αὐτός'),
    guiaPar,pron('αὐτός/αὐτοί αὐτόν/αὐτούς αὐτοῦ/αὐτῶν αὐτῷ/αὐτοῖς','αὐτή/αὐταί αὐτήν/αὐτάς αὐτῆς/αὐτῶν αὐτῇ/αὐταῖς','αὐτό/αὐτά αὐτό/αὐτά αὐτοῦ/αὐτῶν αὐτῷ/αὐτοῖς'),
    u('<strong>αὐτὸς ὁ ἀνήρ</strong>, «el hombre en persona». Tiene valor intensivo.',
      '<strong>ὁ αὐτὸς ἀνήρ</strong>, «el mismo hombre». Señala identidad.',
      '<strong>αὐτὸν ἰδών</strong>, «al verlo». El acusativo remite a Argos en el pasaje del perro. En los casos distintos del nominativo es frecuente este uso de tercera persona.'),
    h('Demostrativos'),
    p('<strong>Ὅδε</strong> señala lo inmediato, <strong>οὗτος</strong> puede recoger algo ya mencionado y <strong>ἐκεῖνος</strong> suele indicar distancia. Para «este hombre» son posibles οὗτος ὁ ἀνήρ y ὁ ἀνὴρ οὗτος.'),
    h('ὅδε · este de aquí'),
    pron('ὅδε/οἵδε τόνδε/τούσδε τοῦδε/τῶνδε τῷδε/τοῖσδε','ἥδε/αἵδε τήνδε/τάσδε τῆσδε/τῶνδε τῇδε/ταῖσδε','τόδε/τάδε τόδε/τάδε τοῦδε/τῶνδε τῷδε/τοῖσδε'),
    h('οὗτος · este, ese'),
    pron('οὗτος/οὗτοι τοῦτον/τούτους τούτου/τούτων τούτῳ/τούτοις','αὕτη/αὗται ταύτην/ταύτας ταύτης/τούτων ταύτῃ/ταύταις','τοῦτο/ταῦτα τοῦτο/ταῦτα τούτου/τούτων τούτῳ/τούτοις'),
    h('ἐκεῖνος · aquel'),
    pron('ἐκεῖνος/ἐκεῖνοι ἐκεῖνον/ἐκείνους ἐκείνου/ἐκείνων ἐκείνῳ/ἐκείνοις','ἐκείνη/ἐκεῖναι ἐκείνην/ἐκείνας ἐκείνης/ἐκείνων ἐκείνῃ/ἐκείναις','ἐκεῖνο/ἐκεῖνα ἐκεῖνο/ἐκεῖνα ἐκείνου/ἐκείνων ἐκείνῳ/ἐκείνοις'),
    prueba('¿Qué distingue αὕτη de αὐτή?', 'El espíritu áspero y el acento inicial de αὕτη identifican el demostrativo «esta». Αὐτή presenta espíritu suave y acento final, «ella misma». En la etapa de Calipso, ἐκεῖνος recupera al personaje masculino, Odiseo.'),
    h('El relativo ὅς, ἥ, ὅ'),
    pron('ὅς/οἵ ὅν/οὕς οὗ/ὧν ᾧ/οἷς','ἥ/αἵ ἥν/ἅς ἧς/ὧν ᾗ/αἷς','ὅ/ἅ ὅ/ἅ οὗ/ὧν ᾧ/οἷς'),
    p('El relativo suele tomar género y número del antecedente. Su función en la subordinada determina el caso. En <strong>ὁ κύων ὃν ὁρῶ</strong>, «el perro que veo», κύων es nominativo y ὅν es objeto de ὁρῶ. En el episodio de Euriclea, τήν tiene uso relativo épico y μιν es un pronombre personal átono.'),
    h('Interrogativo e indefinido'),
    tabla('Caso|¿Quién? Masculino y femenino|¿Qué? Neutro|Alguien|Algo','Nominativo|τίς / τίνες|τί / τίνα|τις / τινές|τι / τινά','Acusativo|τίνα / τίνας|τί / τίνα|τινά / τινάς|τι / τινά','Genitivo|τίνος / τίνων|τίνος / τίνων|τινός / τινῶν|τινός / τινῶν','Dativo|τίνι / τίσι(ν)|τίνι / τίσι(ν)|τινί / τισί(ν)|τινί / τισί(ν)'),
    p('El interrogativo conserva el acento en la primera sílaba de las formas del cuadro. El indefinido es enclítico. Su acento visible depende de la palabra anterior. Compara <strong>τίς ἦλθεν;</strong>, «¿quién llegó?», y <strong>ἦλθέ τις</strong>, «llegó alguien».')
  ]);
  ficha('Sintaxis','Preposiciones, partículas y enlaces',[1,2,3,4,5,6,7,8,10,11,12,13,14,15],[
    p('Localiza la preposición y averigua qué caso rige en esa frase. El mismo lugar puede ser el punto de partida, el lugar donde se está o el destino.'),
    tabla('Preposición y caso|Valor en el ejemplo|Griego|Traducción',
      'ἐκ, ἐξ + genitivo|Procedencia desde el interior|ἐκ τοῦ ἀσκοῦ|del odre',
      'ἀπό + genitivo|Punto de partida|ἀπὸ τῶν πετρῶν|desde los acantilados',
      'πρό + genitivo|Posición anterior|πρὸ τῶν πυλῶν|ante las puertas',
      'πλήν + genitivo|Excepción|πλὴν τοῦ Ζεφύρου|excepto el Céfiro',
      'ἐν + dativo|Lugar|ἐν τῷ μεγάρῳ|en la sala',
      'σύν + dativo|Compañía|σὺν τῷ πατρί|junto a su padre',
      'εἰς + acusativo|Destino|εἰς τὴν πατρίδα|a la patria',
      'μετά + genitivo|Compañía|μετὰ τῶν φίλων|con los amigos',
      'μετά + acusativo|Posterioridad|μετὰ τὸν πόλεμον|después de la guerra',
      'πρός + dativo|Proximidad|πρὸς τῷ ποταμῷ|junto al río',
      'πρός + acusativo|Dirección|πρὸς τὴν θάλατταν|hacia el mar',
      'ἐπί + dativo|Situación|ἐπὶ τῇ ἀκτῇ|en la orilla',
      'ἐπί + acusativo|Blanco de un ataque|ἐπὶ τὰ πλοῖα|contra las naves',
      'παρά + genitivo|Origen personal|παρὰ τοῦ Ἑρμοῦ|de manos de Hermes',
      'παρά + acusativo|Dirección hacia un lugar cercano|παρὰ τὸν Ὠκεανόν|hasta la orilla del Océano'),
    h('Un mismo nombre en tres direcciones'),
    tabla('Pregunta|Expresión de práctica|Pista','¿De dónde salen?|ἐκ τοῦ ἄντρου|Origen, genitivo','¿Dónde se esconden?|ἐν τῷ ἄντρῳ|Situación, dativo','¿Adónde vuelven?|εἰς τὸ ἄντρον|Destino, acusativo'),
    prueba('En πρὸς τῷ ποταμῷ, ¿Nausícaa camina hacia el río?', 'Πρός con dativo indica que se encuentra junto al río. Para señalar la dirección podrías emplear πρὸς τὸν ποταμόν, con acusativo.'),
    h('Cómo encajan las oraciones'),
    tabla('Forma|Pista de lectura','μέν … δέ|Relacionan dos miembros. En español puede bastar «por su parte», «en cambio» o una pausa.','δέ|Introduce una continuación o un contraste. Suele seguir a la primera palabra del grupo.','γάρ|Da una razón. Traduce «pues» o «porque» al principio del miembro.','καί|Enlaza palabras y oraciones. También puede significar «también» o «incluso».','ἀλλά|Introduce una rectificación o un contraste, «sino» o «pero».','οὐ, οὐκ, οὐχ|Negación ante consonante, vocal con espíritu suave y vocal con aspiración, respectivamente.','οὐδέ · οὐκέτι|«Ni» o «tampoco» frente a «ya no».','ἐπεί · ὡς|En las etapas de Nausícaa y Argos introducen una circunstancia temporal, «cuando».')
  ]);
  ficha('Verbos','Presente, imperfecto y aumento',[1,2,3,4,8,11,12,13,14],[
    p('El tema de presente permite contemplar una acción en su desarrollo o como hábito. En indicativo, el imperfecto la sitúa en el pasado. El presente de una narración también puede acercar al lector un hecho pasado.'),
    h('Λύω, «desato» · activo y mediopasivo'),
    conj('Presente activo|Imperfecto activo|Presente mediopasivo|Imperfecto mediopasivo',
      'λύω λύεις λύει λύομεν λύετε λύουσι(ν)','ἔλυον ἔλυες ἔλυε(ν) ἐλύομεν ἐλύετε ἔλυον',
      'λύομαι λύῃ/λύει λύεται λυόμεθα λύεσθε λύονται','ἐλυόμην ἐλύου ἐλύετο ἐλυόμεθα ἐλύεσθε ἐλύοντο'),
    p('En ἐ-λύ-ο-μεν se distinguen el aumento, el tema, la vocal temática y la terminación de persona. En ἐ-λύ-ε-τε cambia la vocal. La forma ἔλυον puede significar «yo desataba» o «ellos desataban». La ν entre paréntesis es móvil y aparece con frecuencia ante vocal o al final de un enunciado.'),
    h('Εἰμί, «soy, estoy»'),
    conj('Presente|Imperfecto|Futuro','εἰμί εἶ ἐστί(ν) ἐσμέν ἐστέ εἰσί(ν)','ἦ/ἦν ἦσθα ἦν ἦμεν ἦτε ἦσαν','ἔσομαι ἔσῃ/ἔσει ἔσται ἐσόμεθα ἔσεσθε ἔσονται'),
    p('Como cópula, εἰμί une el sujeto con su atributo. Puede también indicar existencia o localización. Gran parte del presente tiene usos enclíticos. Por eso se lee <strong>ἥσυχός ἐστι</strong>, «está tranquila», en el pasaje de las sirenas. El futuro tiene formas medias y se traduce «seré, estaré». Εἰμί carece de aoristo propio.'),
    h('Cómo reconocer el aumento'),
    tabla('Tipo|Presente|Imperfecto|Observación',
      'Silábico|λύω|ἔλυον|Ante consonante se antepone ἐ-.',
      'Temporal|ἐσθίω|ἤσθιον|La ε pasa a η.',
      'Temporal|ἀκούω|ἤκουον|La α puede pasar a η.',
      'Temporal|ὀνομάζω|ὠνόμαζον|La ο pasa a ω.',
      'Interior|ἐκφέρω|ἐξέφερον|El aumento sigue al preverbio. Ante vocal, ἐκ se hace ἐξ.',
      'Irregular|ὁράω|ἑώρων|Conviene memorizar la forma entera.'),
    p('El aumento aparece normalmente en los tiempos históricos del indicativo ático. La lengua épica admite formas sin aumento. En infinitivos y participios de aoristo se prescinde del aumento.'),
    prueba('¿Por qué traducimos ἤσθιον por «comían» en la isla del loto?', 'Reconstruye ἐσθίω a partir del aumento temporal. La terminación -ον coincide en 1ª singular y 3ª plural. El sujeto οἱ ἑταῖροι determina la lectura en plural.')
  ]);
  ficha('Verbos','Contractos en -άω, -έω y -όω',[1,6,8,9,10,14,15],[
    p('La última vocal del tema se une en ático a la vocal siguiente. La forma de diccionario permite recuperar la vocal que se ha contraído. Los modelos son <strong>τιμάω</strong>, «honrar», <strong>ποιέω</strong>, «hacer», y <strong>δηλόω</strong>, «mostrar».'),
    h('Indicativo activo · presente / imperfecto'),
    conj('τιμάω|ποιέω|δηλόω',
      'τιμῶ/ἐτίμων τιμᾷς/ἐτίμας τιμᾷ/ἐτίμα τιμῶμεν/ἐτιμῶμεν τιμᾶτε/ἐτιμᾶτε τιμῶσι(ν)/ἐτίμων',
      'ποιῶ/ἐποίουν ποιεῖς/ἐποίεις ποιεῖ/ἐποίει ποιοῦμεν/ἐποιοῦμεν ποιεῖτε/ἐποιεῖτε ποιοῦσι(ν)/ἐποίουν',
      'δηλῶ/ἐδήλουν δηλοῖς/ἐδήλους δηλοῖ/ἐδήλου δηλοῦμεν/ἐδηλοῦμεν δηλοῦτε/ἐδηλοῦτε δηλοῦσι(ν)/ἐδήλουν'),
    h('Indicativo mediopasivo · presente / imperfecto'),
    conj('τιμάω|ποιέω|δηλόω',
      'τιμῶμαι/ἐτιμώμην τιμᾷ/ἐτιμῶ τιμᾶται/ἐτιμᾶτο τιμώμεθα/ἐτιμώμεθα τιμᾶσθε/ἐτιμᾶσθε τιμῶνται/ἐτιμῶντο',
      'ποιοῦμαι/ἐποιούμην ποιῇ/ἐποιοῦ ποιεῖται/ἐποιεῖτο ποιούμεθα/ἐποιούμεθα ποιεῖσθε/ἐποιεῖσθε ποιοῦνται/ἐποιοῦντο',
      'δηλοῦμαι/ἐδηλούμην δηλοῖ/ἐδηλοῦ δηλοῦται/ἐδηλοῦτο δηλούμεθα/ἐδηλούμεθα δηλοῦσθε/ἐδηλοῦσθε δηλοῦνται/ἐδηλοῦντο'),
    p('La segunda persona singular del presente mediopasivo de ποιέω admite también ποιεῖ. Una forma aislada puede admitir más de un análisis.'),
    h('Qué vocal esperar'),
    tabla('Vocal del tema|Ante ε|Ante ει de 3ª singular|Ante ο|Ante ω',
      'α|α larga · τιμᾶτε|ᾳ · τιμᾷ|ω · τιμῶμεν|ω · τιμῶ',
      'ε|ει · ποιεῖτε|ει · ποιεῖ|ου · ποιοῦμεν|ω · ποιῶ',
      'ο|ου · δηλοῦτε|οι · δηλοῖ|ου · δηλοῦμεν|ω · δηλῶ'),
    p('Las columnas corresponden a cuatro terminaciones del presente activo. Busca por este orden la 2ª plural, la 3ª singular, la 1ª plural y la 1ª singular. En las formas contraídas el acento depende de qué sílaba estaba acentuada antes de la unión. Compara τιμῶ y ἐτίμων.'),
    h('Reconstruir una forma'),
    tabla('Antes de la contracción|Resultado|Lectura','τιμά-ομεν|τιμῶμεν|honramos','ὁρά-ει|ὁρᾷ|ve','βοά-ουσιν|βοῶσιν|gritan','ποιέ-ει|ποιεῖ|hace','φιλέ-ει|φιλεῖ|ama','πληρό-ουσιν|πληροῦσιν|llenan','δηλό-ει|δηλοῖ|muestra'),
    p('En la escena de Circe, ποιεῖ aparece dos veces. <strong>Τὸ φάρμακον ποιεῖ</strong> significa «prepara el brebaje». En <strong>τοὺς ἄνδρας σύας ποιεῖ</strong> aparecen dos acusativos, «convierte a los hombres en cerdos».'),
    prueba('¿Por qué se leen πλεῖν y πλέουσιν en el mismo viaje?', 'El breve tema πλε- de πλέω contrae ante ε en πλεῖν, «navegar». Conserva las dos vocales de πλέουσιν, «navegan». Compara ῥεῖ y ῥέουσιν, «fluye» y «fluyen». Δέω, «atar», suele contraer también ante ο. Así se explica προσδοῦσιν, «atan a».')
  ]);
  ficha('Verbos','Aoristo sigmático, fuerte y radical',[1,2,7,11,12,13,15],[
    p('El aoristo presenta la acción globalmente, aunque haya durado años. El contraste con el imperfecto se aprecia cuando Euriclea <strong>lavaba</strong> los pies, ἔνιζε, y <strong>reconoció</strong> la cicatriz, ἔγνω.'),
    h('Tres modelos de indicativo activo'),
    conj('Sigmático · λύω|Fuerte · λείπω|Radical · γιγνώσκω',
      'ἔλυσα ἔλυσας ἔλυσε(ν) ἐλύσαμεν ἐλύσατε ἔλυσαν',
      'ἔλιπον ἔλιπες ἔλιπε(ν) ἐλίπομεν ἐλίπετε ἔλιπον',
      'ἔγνων ἔγνως ἔγνω ἔγνωμεν ἔγνωτε ἔγνωσαν'),
    u('<strong>Sigmático.</strong> Ἔ-λυ-σα presenta una sigma característica. La 3ª singular termina en -σε(ν).',
      '<strong>Fuerte temático.</strong> Ἔ-λιπ-ον usa las terminaciones del imperfecto, pero cambia el tema. En ἔλειπον se conserva λειπ-, «dejaba».',
      '<strong>Radical atemático.</strong> En ἔ-γνω-μεν la desinencia se une directamente al tema. En ἔγνω la 3ª singular carece de terminación visible.'),
    h('Cuando se añade sigma'),
    tabla('Grupo|Presente|Aoristo|Qué cambia','Labial + σ|γράφω|ἔγραψα|φ + σ da ψ','Velar + σ|φυλάττω|ἐφύλαξα|La velar del tema φυλακ- con σ da ξ.','Dental + σ|πείθω|ἔπεισα|La dental cae ante σ.','Vocal de contracto|τιμάω|ἐτίμησα|α pasa a η.','Vocal de contracto|ποιέω|ἐποίησα|ε pasa a η.','Vocal de contracto|δηλόω|ἐδήλωσα|ο pasa a ω.','Tema en nasal|μένω|ἔμεινα|No se ve sigma. Aparece alargamiento compensatorio.'),
    p('La ausencia de sigma no basta para decidir qué aoristo tienes delante. Hay aoristos de tipo primero como ἔμεινα y formas especiales de los verbos en -μι.'),
    h('Diez familias para reconocer a primera vista'),
    tabla('Lema|Aoristo, 1ª singular|Infinitivo de aoristo|Significado',
      'λείπω|ἔλιπον|λιπεῖν|dejar','φεύγω|ἔφυγον|φυγεῖν|huir','λαμβάνω|ἔλαβον|λαβεῖν|tomar','βάλλω|ἔβαλον|βαλεῖν|lanzar','πίπτω|ἔπεσον|πεσεῖν|caer',
      'ἔρχομαι|ἦλθον|ἐλθεῖν|ir o venir','ὁράω|εἶδον|ἰδεῖν|ver','λέγω|εἶπον|εἰπεῖν|decir','ἐσθίω|ἔφαγον|φαγεῖν|comer','ἔχω|ἔσχον|σχεῖν|tener'),
    h('Tres verbos en -μι'),
    conj('δίδωμι · dar|τίθημι · poner|ἵημι · enviar',
      'ἔδωκα ἔδωκας ἔδωκε(ν) ἔδομεν ἔδοτε ἔδοσαν',
      'ἔθηκα ἔθηκας ἔθηκε(ν) ἔθεμεν ἔθετε ἔθεσαν',
      'ἧκα ἧκας ἧκε(ν) εἷμεν εἷτε εἷσαν'),
    p('Fíjate en la κ del singular y su ausencia en el plural de estos modelos áticos. Los lotófagos <strong>ἔδοσαν</strong>, «dieron», y Atenea <strong>ἔθηκεν</strong>, «puso». En <strong>ἀφῆκε πεσεῖν</strong>, «dejó caer», aparece el compuesto ἀφίημι.'),
    prueba('¿Qué diferencia hay entre ἔμενεν y ἔμεινεν?', 'Ἔμενεν es imperfecto, «permanecía». Ἔμεινεν es aoristo primero de μένω, «se quedó». En la playa, las criadas huyeron y Nausícaa se quedó. El relato presenta dos decisiones completas.'),
    prueba('¿Por qué ἔβη, «fue», no tiene ni -σε ni -ε?', 'Es la 3ª singular del aoristo radical de βαίνω. Separa el aumento ἐ- y el tema βη-. Compara la misma estructura en ἔγνω.')
  ]);
  ficha('Verbos','Voz media y voz pasiva',[3,4,5,7,8,9,10,12,14,15],[
    p('En el presente y el imperfecto, las voces media y pasiva comparten formas. En la media, el sujeto puede actuar en interés propio, defenderse o experimentar un estado. El significado de cada verbo importa tanto como su terminación.'),
    h('Aoristo de indicativo'),
    conj('Medio · λύω|Pasivo · λύω|Medio · ποιέω',
      'ἐλυσάμην ἐλύσω ἐλύσατο ἐλυσάμεθα ἐλύσασθε ἐλύσαντο',
      'ἐλύθην ἐλύθης ἐλύθη ἐλύθημεν ἐλύθητε ἐλύθησαν',
      'ἐποιησάμην ἐποιήσω ἐποιήσατο ἐποιησάμεθα ἐποιήσασθε ἐποιήσαντο'),
    p('Compara ἔλυσε, «desató», ἐλύσατο, «desató para sí», y ἐλύθη, «fue desatado». El aoristo pasivo con -θη- lleva terminaciones activas. También hay aoristos pasivos en -η-, como ἐγράφην, «fui escrito».'),
    h('El aoristo fuerte medio'),
    conj('Imperfecto de λείπω · mediopasivo|Aoristo de λείπω · medio',
      'ἐλειπόμην ἐλείπου ἐλείπετο ἐλειπόμεθα ἐλείπεσθε ἐλείποντο',
      'ἐλιπόμην ἐλίπου ἐλίπετο ἐλιπόμεθα ἐλίπεσθε ἐλίποντο'),
    p('Fíjate en λειπ- frente a λιπ-. La misma diferencia aparece entre los infinitivos λείπεσθαι y λιπέσθαι, y entre los participios λειπόμενος y λιπόμενος.'),
    h('Verbos del viaje'),
    tabla('Forma|Lema|Sentido aquí','σέβεται|σέβομαι|respeta','ἐξέρχονται|ἐξέρχομαι|salen','βούλεται|βούλομαι|quiere','δύναται|δύναμαι|puede','κάθηται|κάθημαι|está sentado','ὀδύρεται|ὀδύρομαι|se lamenta','ἀμύνεται|ἀμύνω|se defiende','ὀργίζεται|ὀργίζομαι|se enfada'),
    p('La etiqueta escolar <strong>deponente</strong> suele aplicarse a verbos como βούλομαι, que presentan formas medias y se traducen con un verbo activo en español. Un mismo verbo puede cambiar de voz a lo largo del paradigma. Así sucede con ἔρχομαι y su aoristo ἦλθον.'),
    tabla('Presente|Aoristo|Qué mirar al traducir',
      'ἔρχομαι|ἦλθον|«Voy» y «fui». El aoristo presenta forma activa.',
      'γίγνομαι|ἐγενόμην|«Llego a ser» y «llegué a ser». El aoristo es fuerte medio.',
      'βούλομαι|ἐβουλήθην|«Quiero» y «quise». Aunque contiene -θη-, expresa la voluntad del sujeto.',
      'μάχομαι|ἐμαχεσάμην|«Lucho» y «luché». Reconoce -σα- en el aoristo medio.'),
    h('Prueba de traducción'),
    p('En <strong>ὁ δεσμὸς ὑπὸ τοῦ ναύτου λύεται</strong>, «el nudo es desatado por el marinero», el grupo con ὑπό y genitivo identifica al agente. En <strong>ὁ Τηλέμαχος ἀμύνεται</strong>, «Telémaco se defiende», el sujeto actúa en su propia defensa.')
  ]);
  ficha('Sintaxis','Infinitivos y construcciones de infinitivo',[2,4,7,8,9,10,12,13,15],[
    p('El infinitivo conserva voz, aspecto y complementos verbales. No expresa persona ni número. Identifica el verbo del que depende y pregunta quién realiza la acción del infinitivo.'),
    tabla('Modelo|Presente activo|Presente mediopasivo|Aoristo activo|Aoristo medio',
      'λύω|λύειν|λύεσθαι|λῦσαι|λύσασθαι',
      'τιμάω|τιμᾶν|τιμᾶσθαι|τιμῆσαι|τιμήσασθαι',
      'ποιέω|ποιεῖν|ποιεῖσθαι|ποιῆσαι|ποιήσασθαι',
      'δηλόω|δηλοῦν|δηλοῦσθαι|δηλῶσαι|δηλώσασθαι'),
    p('El infinitivo de aoristo pasivo de λύω es <strong>λυθῆναι</strong>. El de presente de εἰμί es <strong>εἶναι</strong>. Un aoristo fuerte como ἔλιπον da <strong>λιπεῖν</strong>. El aoristo radical ἔγνων da <strong>γνῶναι</strong>.'),
    h('Tres construcciones para la traducción'),
    u('<strong>Un sujeto compartido.</strong> Ὁ Ὀδυσσεὺς βούλεται ἀκούειν, «Odiseo desea escuchar». Quien desea y quien escucha son la misma persona.',
      '<strong>Una orden con dos sujetos.</strong> Κελεύει Εὐρύκλειαν τὸ λέχος ἐκφέρειν, «ordena a Euriclea que saque la cama». Penélope da la orden. El acusativo Εὐρύκλειαν indica quién debe ejecutarla y τὸ λέχος es el objeto de ἐκφέρειν.',
      '<strong>Un contenido comunicado.</strong> Λέγει τὸν ἄνδρα σοφὸν εἶναι, «dice que el hombre es sabio». En la oración de infinitivo, el sujeto y su atributo están en acusativo.'),
    p('La función del acusativo se decide por el contexto. En <strong>βούλεται αὐτὸν ἀθάνατον ποιεῖν</strong>, «quiere hacerlo inmortal», Calipso desea y también realizaría la acción de hacer. Αὐτόν es el objeto de ποιεῖν y ἀθάνατον, su predicativo.'),
    prueba('Ἐκέλευσεν αὐτὸν ἀπέχεσθαι. ¿Quién ordena y quién debe abstenerse?', 'Tiresias es el sujeto tácito de ἐκέλευσεν. Αὐτόν designa a Odiseo, que recibe la orden y es el sujeto lógico de ἀπέχεσθαι. En español puedes decir «le ordenó que se abstuviera».'),
    prueba('¿Por qué ἐπανελθεῖν, «volver», puede designar una acción aún pendiente?', 'El aoristo del infinitivo presenta el regreso como un hecho completo. En οὐκέτι ἤθελον ἐπανελθεῖν, «ya no querían volver», el regreso pertenece al deseo que los compañeros han perdido.')
  ]);
  ficha('Sintaxis','Participios y genitivo absoluto',[3,8,9,10,11,12,13],[
    p('El participio funciona como adjetivo y como verbo. Concuerda con un nombre o pronombre y puede llevar sus propios complementos. Conviene localizar primero con qué palabra concuerda y después decidir si encaja una relativa o una construcción circunstancial.'),
    guiaPar,h('Presente activo de λύω'),
    pron('λύων/λύοντες λύοντα/λύοντας λύοντος/λυόντων λύοντι/λύουσι(ν)','λύουσα/λύουσαι λύουσαν/λυούσας λυούσης/λυουσῶν λυούσῃ/λυούσαις','λῦον/λύοντα λῦον/λύοντα λύοντος/λυόντων λύοντι/λύουσι(ν)'),
    h('Aoristo activo de λύω'),
    pron('λύσας/λύσαντες λύσαντα/λύσαντας λύσαντος/λυσάντων λύσαντι/λύσασι(ν)','λύσασα/λύσασαι λύσασαν/λυσάσας λυσάσης/λυσασῶν λυσάσῃ/λυσάσαις','λῦσαν/λύσαντα λῦσαν/λύσαντα λύσαντος/λυσάντων λύσαντι/λύσασι(ν)'),
    h('Otros modelos en nominativo singular'),
    tabla('Tema y voz|Masculino|Femenino|Neutro','Presente de εἰμί|ὤν|οὖσα|ὄν','Presente activo de ἔχω|ἔχων|ἔχουσα|ἔχον','Aoristo fuerte de ὁράω|ἰδών|ἰδοῦσα|ἰδόν','Aoristo radical de γιγνώσκω|γνούς|γνοῦσα|γνόν','Presente mediopasivo|λυόμενος|λυομένη|λυόμενον','Aoristo medio|λυσάμενος|λυσαμένη|λυσάμενον','Aoristo pasivo|λυθείς|λυθεῖσα|λυθέν'),
    h('Escila, Calipso y Argos'),
    u('<strong>Σκύλλα ἔχουσα ἓξ δεινὰς κεφαλάς</strong>, «Escila, que tiene seis cabezas terribles». Ἔχουσα concuerda con Σκύλλα y rige el acusativo κεφαλάς.',
      '<strong>Βλέπων ὀδύρεται</strong>, «se lamenta mientras mira». El participio de presente y el verbo personal describen acciones simultáneas de Odiseo.',
      '<strong>Ὀδυσσέα προσιόντα εἶδε</strong>, «vio acercarse a Odiseo». El participio, en acusativo, se refiere a lo que Argos ve hacer a Odiseo.',
      '<strong>Αὐτὸν ἰδών</strong>, «al verlo». El participio de aoristo ἰδών, en nominativo, concuerda con Odiseo. El acusativo αὐτόν representa a Argos.'),
    h('Tres maneras de leer un participio'),
    tabla('Construcción|Pista|Traducción de ejemplo',
      'Atributiva|οἱ πλέοντες ἄνδρες, dentro del grupo con artículo|los hombres que navegan',
      'Circunstancial|βλέπων ὀδύρεται, ligado al sujeto|se lamenta mientras mira',
      'Predicativa|Ὀδυσσέα προσιόντα εἶδε, con un verbo de percepción|vio acercarse a Odiseo'),
    prueba('¿Qué cambiaría si leyéramos προσιὼν εἶδε en la escena de Argos?', 'El nominativo προσιών haría que se acercara el sujeto de εἶδε, el perro. Con προσιόντα, acusativo, quien se acerca es Odiseo. Una terminación cambia el movimiento de la escena.'),
    h('Ampliación de 2º · genitivo absoluto'),
    p('<strong>Τοῦ ἀνέμου παυσαμένου οἱ ναῦται ἔπλευσαν.</strong> «Cuando cesó el viento, los marineros zarparon». El genitivo ἀνέμου es sujeto de παυσαμένου y forma con él un grupo independiente del sujeto de ἔπλευσαν. Aquí la acción de cesar es anterior a la de zarpar. El contexto permite también otros valores, como causa o concesión.')
  ]);
  ficha('Verbos','Futuro, perfecto y repaso de modos',[2,4,7,8,11,12,13,15],[
    p('En los textos predomina la narración en presente y en pasado. Para ampliar, sigue el verbo λύω en otros tiempos y modos del ático. Las formas del cuadro son de indicativo.'),
    conj('Futuro activo|Futuro medio|Futuro pasivo',
      'λύσω λύσεις λύσει λύσομεν λύσετε λύσουσι(ν)',
      'λύσομαι λύσῃ/λύσει λύσεται λυσόμεθα λύσεσθε λύσονται',
      'λυθήσομαι λυθήσῃ/λυθήσει λυθήσεται λυθησόμεθα λυθήσεσθε λυθήσονται'),
    conj('Perfecto activo|Perfecto mediopasivo','λέλυκα λέλυκας λέλυκε(ν) λελύκαμεν λελύκατε λελύκασι(ν)','λέλυμαι λέλυσαι λέλυται λελύμεθα λέλυσθε λέλυνται'),
    p('El futuro sitúa un hecho después del momento de referencia. El perfecto suele destacar el estado resultante. Compara ἔλυσα, «desaté», con λέλυκα, «he desatado» o «tengo desatado». La reduplicación λε- se conserva fuera del indicativo.'),
    h('El resultado visto desde el pasado'),
    conj('Pluscuamperfecto activo|Pluscuamperfecto mediopasivo','ἐλελύκη ἐλελύκης ἐλελύκει(ν) ἐλελύκεμεν ἐλελύκετε ἐλελύκεσαν','ἐλελύμην ἐλέλυσο ἐλέλυτο ἐλελύμεθα ἐλέλυσθε ἐλέλυντο'),
    p('En ἐλελύκει, «había desatado», se reconocen el aumento ἐ-, la reduplicación λε- y el tema de perfecto activo λυκ-. Se ofrecen formas áticas. También se encuentran variantes en -ειν y -εις en la primera y segunda personas del singular.'),
    h('Cuatro modos en contexto'),
    tabla('Modo|Ejemplo creado para practicar|Sentido','Indicativo|λύομεν τὸν ἀσκόν.|Desatamos el odre.','Subjuntivo exhortativo|λύωμεν τὸν ἀσκόν.|Desatemos el odre.','Optativo de deseo|εἴθε ὁ ἀνὴρ ἔλθοι.|¡Ojalá venga el hombre!','Imperativo|λῦσον τὸν ἀσκόν.|Desata el odre.'),
    p('La forma λύσω puede ser futuro de indicativo o aoristo de subjuntivo. En <strong>τί λύσω;</strong> caben «¿qué desataré?» y una deliberación, «¿qué debo desatar?». La situación decide entre ambos sentidos.')
  ]);
  ficha('Literatura','Los 24 cantos y las 15 etapas',[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[
    p('El poema comienza cuando ya han pasado muchos años desde la caída de Troya. El juego reordena una selección de episodios para seguir el viaje. Una etapa puede reunir acciones de varios cantos y un canto puede aportar varias etapas.'),
    tabla('Cantos|Qué sucede|Dónde encontrarlo',
      'I–IV|Telémaco busca noticias de su padre en Pilos y Esparta. En Ítaca, los pretendientes dilapidan los bienes de la casa.|Contexto del regreso',
      'V|Hermes lleva a Calipso la orden de dejar partir a Odiseo. El héroe naufraga.|Etapa 10',
      'VI–VIII|Nausícaa lo socorre. En el palacio de Alcínoo, el canto de Demódoco lo hace llorar.|Etapa 11',
      'IX|Odiseo revela su nombre y narra la partida, el ataque a los cícones, el loto y la cueva de Polifemo.|Etapas 1–3',
      'X|Eolo, los lestrigones y Circe. La diosa envía a Odiseo a consultar a Tiresias.|Etapas 4–6',
      'XI|Entre las sombras, Odiseo habla con Tiresias, su madre Anticlea y varios héroes.|Etapa 7',
      'XII|Las sirenas, Escila y Caribdis. Los compañeros sacrifican las vacas del Sol. Solo Odiseo sobrevive al naufragio y llega a Ogigia.|Etapas 8–9 y enlace con la 10',
      'XIII–XVI|Los feacios dejan a Odiseo en Ítaca. Atenea lo disfraza de mendigo. En casa de Eumeo se da a conocer a Telémaco.|Antes de la etapa 12',
      'XVII–XX|Argos reconoce a su dueño. Durante el lavado de los pies, Euriclea descubre la cicatriz.|Etapas 12–13',
      'XXI–XXII|La prueba del arco permite a Odiseo recuperar el arma. Sigue el enfrentamiento con los pretendientes.|Etapa 14',
      'XXIII|Penélope pone a prueba al recién llegado con el secreto del lecho.|Etapa 15',
      'XXIV|Odiseo se reúne con su padre Laertes. Atenea detiene la violencia entre las familias.|Después del juego'),
    h('Quién cuenta la vuelta'),
    p('En los cantos IX–XII, Odiseo se convierte en narrador ante los feacios. Cuenta hechos anteriores al naufragio que el público ya conoce. Este retroceso se llama <strong>analepsis</strong>. El final del relato de Odiseo enlaza con la estancia en la isla de Calipso.'),
    p('<strong>Para debatir.</strong> Compara el orden de las escenas de la película con el del poema. ¿Qué sabe el espectador cuando Odiseo entra en la cueva? ¿Cuánto cambiaría la tensión si ya conociese el destino de sus compañeros?')
  ]);
  ficha('Literatura','Homero, la voz del aedo y el hexámetro',[1,3,7,8,11,13,15],[
    h('De la actuación al poema'),
    p('La tradición griega atribuyó a Homero la <em>Ilíada</em> y la <em>Odisea</em>. Ambas obras crecieron dentro de una tradición de poesía oral. Se suele situar una fase decisiva de su composición en torno a los siglos VIII y VII a. C. La fecha, la identidad de quienes intervinieron y el papel de la escritura siguen siendo objeto de debate.'),
    p('El <strong>aedo</strong> canta relatos heroicos ante un auditorio. En Ítaca actúa Femio. En la corte de los feacios, Demódoco canta sobre Troya ante un superviviente de la guerra cuya identidad desconoce. Las lágrimas del huésped permiten a Alcínoo advertir que aquellas historias lo afectan.'),
    h('La primera invitación a escuchar'),
    p('<strong>ἄνδρα μοι ἔννεπε, μοῦσα, πολύτροπον</strong> <em>(Odisea, I, 1)</em>. «Cuéntame, Musa, la historia del hombre de tantos recursos». La palabra que abre el poema está en acusativo. El nombre propio se hace esperar.'),
    tabla('Palabra|Análisis|Papel en la invocación','ἄνδρα|ἀνήρ, acusativo masculino singular|Objeto del relato, «al hombre»','μοι|ἐγώ, dativo singular átono|Destinatario, «a mí»','ἔννεπε|ἐννέπω, presente de imperativo activo, 2ª singular|Petición dirigida a la Musa, «cuéntame»','μοῦσα|μοῦσα, vocativo femenino singular|Persona invocada','πολύτροπον|πολύτροπος, acusativo masculino singular|Epíteto de ἄνδρα, «de muchos giros»'),
    p('La lengua épica reúne rasgos de distintas tradiciones dialectales. <strong>Πολύμητις Ὀδυσσεύς</strong>, «Odiseo, rico en astucia», es un ejemplo de expresión formularia. El nombre y el epíteto forman una unidad que puede volver a usarse en posiciones métricas semejantes. Los pasajes del juego son adaptaciones en prosa de base ática con algunos rasgos épicos.'),
    h('Mide el primer verso'),
    p('El hexámetro tiene seis pies. El dáctilo combina una sílaba larga y dos breves, <strong>— ⏑ ⏑</strong>. El espondeo combina dos largas, <strong>— —</strong>. En los cuatro primeros pies caben ambas posibilidades. El quinto suele ser dáctilo. El sexto consta de una larga y una sílaba final de cantidad libre, indicada con ×.'),
    tabla('Pie|Segmento de I, 1|Esquema','1|ἄν-δρα μοι|— ⏑ ⏑','2|ἔν-νε-πε|— ⏑ ⏑','3|μοῦ-σα πο-|— ⏑ ⏑','4|-λύ-τρο-πον|— ⏑ ⏑','5|ὃς μά-λα|— ⏑ ⏑','6|πολ-λά|— ×'),
    p('El límite del pie puede caer dentro de una palabra. La sílaba inicial de ἄνδρα es larga por posición. En μοι ἔννεπε, el diptongo final de μοι cuenta como breve ante la vocal siguiente. Esta licencia se llama <strong>correpción épica</strong>. Tras μοῦσα hay una cesura dentro del tercer pie.'),
    p('Para practicar, marca cada larga con dos pulsos y cada breve con uno. Al llegar a la cesura, reconoce el fin de la invocación sin alterar la medida. Acento de palabra y cantidad silábica son fenómenos distintos.')
  ]);
  ficha('Literatura','Personajes y decisiones del regreso',[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[
    p('Para distinguir a los personajes, identifica qué saben, qué necesitan del viajero y qué pueden hacer por él. Un mismo personaje puede cambiar de función a lo largo del poema.'),
    h('Dioses y viajeros'),
    tabla('Personaje|Intervención|Detalle para interpretar',
      'Odiseo · Ὀδυσσεύς|Dirige la expedición y cuenta buena parte del viaje.|Se oculta bajo el nombre «Nadie» y termina revelando su identidad a Polifemo.',
      'Atenea · Ἀθήνη|Aconseja a Telémaco, asiste a Odiseo y alimenta el valor de Nausícaa.|Cambia de apariencia para influir en los mortales.',
      'Poseidón · Ποσειδῶν|Persigue a Odiseo por la ceguera de su hijo Polifemo.|La maldición permite el regreso, pero en condiciones terribles.',
      'Hermes · Ἑρμῆς|Entrega a Odiseo una planta protectora y transmite a Calipso la orden de dejarlo partir.|Actúa como mediador entre mundos.',
      'Eolo · Αἴολος|Guarda los vientos y entrega el odre.|La desconfianza de los compañeros deshace su ayuda.',
      'Euríloco · Εὐρύλοχος|Desconfía de Circe y más tarde propone sacrificar ganado del Sol.|Se enfrenta al liderazgo del héroe en situaciones de miedo y hambre.'),
    h('Entre la hospitalidad y el peligro'),
    tabla('Figura|Escena|Indicio narrativo',
      'Polifemo|El cíclope encierra y devora a sus huéspedes.|La promesa de comerse a «Nadie» el último ridiculiza el regalo de hospitalidad.',
      'Lestrigones|Lanzan piedras en el puerto y capturan tripulantes.|El puerto protegido se convierte en una trampa.',
      'Circe|Convierte en cerdos a los hombres, devuelve su forma y orienta la expedición.|Puede ofrecer un brebaje peligroso y también instrucciones que salvan vidas.',
      'Tiresias y Anticlea|El adivino anuncia riesgos y la madre de Odiseo le trae noticias del hogar.|Una misma visita pone al héroe ante el futuro y ante lo que ya ha perdido.',
      'Sirenas|Prometen conocimiento sobre Troya y el mundo.|El viajero elige escuchar después de limitar su libertad de movimiento.',
      'Escila y Caribdis|Una arrebata a seis hombres y la otra amenaza con engullir la nave entera.|La decisión del capitán compromete vidas ajenas.',
      'Calipso|Ofrece al héroe una vida inmortal en Ogigia.|La escena de la orilla revela lo que desea Odiseo.',
      'Nausícaa, Arete y Alcínoo|La princesa y sus padres facilitan el regreso desde la tierra de los feacios.|La acogida al extranjero permite que Odiseo recupere su historia y su nombre.'),
    h('Quién reconoce a quién en Ítaca'),
    tabla('Figura|Señal o prueba|Consecuencia',
      'Eumeo|El porquerizo acoge al desconocido antes de saber quién es.|La lealtad puede comprobarse antes del reconocimiento.',
      'Telémaco|Atenea transforma la apariencia de su padre en la cabaña de Eumeo.|Padre e hijo preparan juntos el enfrentamiento.',
      'Argos|El perro mueve la cola y baja las orejas.|El gesto silencioso arranca una lágrima a Odiseo.',
      'Euriclea|La antigua nodriza palpa la cicatriz al lavar los pies.|Odiseo le pide que guarde el secreto.',
      'Antínoo y Eurímaco|Dirigen a los pretendientes que consumen los bienes del palacio.|El arco cambia la relación de fuerzas en la sala.',
      'Penélope|Ordena mover la cama. Odiseo explica que la había construido sobre el tronco de un olivo arraigado.|Un conocimiento compartido restaura la confianza.',
      'Laertes|Su hijo muestra la cicatriz y recuerda los árboles que recibió de niño.|La memoria familiar completa la vuelta al hogar.')
  ]);
  ficha('Lengua','Vocabulario y familias de palabras',[1,2,3,5,6,7,8,9,10,12,13,15],[
    p('Agrupa los lemas por escenas y practica en dos direcciones. Primero traduce el término griego. Después cubre esa columna e intenta recuperar la palabra con su artículo y su genitivo.'),
    h('El viaje y el regreso'),
    tabla('Lema|Significado|Pista en español','ὁ νόστος, νόστου|regreso a casa|En «nostalgia» se combinan regreso y dolor, ἄλγος.','ἡ πατρίς, πατρίδος|patria|Reconoce la raíz de «patriota».','ἡ θάλαττα, θαλάττης|mar|La variante θάλασσα se reconoce en «talasoterapia».','ὁ ἄνεμος, ἀνέμου|viento|El anemómetro mide la velocidad del viento.','ὁ ναύτης, ναύτου|marinero|«Astronauta» nombra al navegante de los astros.','ὁ ἑταῖρος, ἑταίρου|compañero|Distingue al compañero de navegación del huésped, ξένος.','ὁ πλοῦς, πλοῦ|navegación, viaje por mar|Compáralo con πλέω, «navego», y πλοῖον, «nave».'),
    h('Poderes, cuerpo y memoria'),
    tabla('Lema|Significado|Pista en español','ἡ ξενία, ξενίας|hospitalidad|«Xenofobia» contiene el término ξένος, extranjero o huésped.','τὸ φάρμακον, φαρμάκου|remedio, droga, veneno|El contexto decide si el fármaco cura o daña.','ὁ ὀφθαλμός, ὀφθαλμοῦ|ojo|El oftalmólogo estudia y trata el ojo.','ἡ κεφαλή, κεφαλῆς|cabeza|La cefalea es dolor de cabeza.','ἡ ψυχή, ψυχῆς|aliento, vida, alma|En el episodio de las sombras designa el alma de una persona muerta.','τὸ αἷμα, αἵματος|sangre|El tema del genitivo se conserva en «hematología».','ὁ πούς, ποδός|pie|El podólogo atiende los pies.','ὁ ὀδούς, ὀδόντος|diente, colmillo|«Odontología» conserva el tema ὀδοντ-.','ἡ χείρ, χειρός|mano|La cirugía recibió su nombre del trabajo realizado con las manos.'),
    h('Palabras pequeñas que cambian el relato'),
    tabla('Forma|Sentido|Ejemplo','οὐκέτι|ya no|οὐκέτι ἤθελον, ya no querían','πάλιν|de nuevo, de vuelta|πάλιν φέρουσιν, traen de vuelta','μόνη|sola|μόνη ἔμεινεν, solo ella se quedó','ἅμα|a la vez|En Euriclea coinciden el gozo y el dolor.','αὐτίκα|al instante|αὐτίκα ἔγνω, reconoció al instante','τότε|entonces|τότε γιγνώσκει, entonces reconoce')
  ]);
  ficha('Literatura','Claves para comentar el poema',[2,3,4,6,8,9,10,11,12,13,14,15],[
    p('Un comentario gana precisión cuando conecta una interpretación con una palabra, un gesto o una decisión concreta. Comienza por localizar el episodio y distinguir la voz del narrador de la del personaje.'),
    tabla('Concepto|Qué observar|Pregunta para el comentario',
      'νόστος · regreso|El loto borra el deseo de volver y Calipso ofrece una alternativa al hogar.|¿En cuál de las dos escenas tiene Odiseo mayor libertad de elección?',
      'μῆτις · inteligencia práctica|El nombre «Nadie» y la prueba del lecho dependen de prever la reacción del otro.|¿Qué rasgo de Odiseo reconoce Penélope además de su identidad?',
      'ξενία · hospitalidad|Polifemo, los feacios y Eumeo reciben a extraños.|¿Quién ofrece ayuda antes de exigir un nombre?',
      'κλέος · fama|Odiseo desea que se sepa quién ha vencido al cíclope.|¿Qué precio tiene hacerse famoso cuando el enemigo puede invocar a Poseidón?',
      'οἶκος · casa y familia|La ausencia del señor de Ítaca compromete bienes, vínculos y herencia.|¿Por qué preocupa a Telémaco el consumo de los recursos del palacio?',
      'ἀναγνώρισις · reconocimiento|Un animal, una nodriza y una esposa identifican al héroe de maneras distintas.|¿Qué tipo de prueba necesita cada cual y qué explica esa diferencia?'),
    h('Modelo breve de comentario'),
    p('«Al ver a Argos, Odiseo se enjuga una lágrima. El participio ἰδών sitúa el gesto justo después de reconocer al perro. El viajero necesita seguir disfrazado, pero el cuerpo delata una emoción que no puede expresar en voz alta. El lector conoce la identidad del mendigo y comprende lo que ese gesto significa».'),
    h('Taller de comparación con la película'),
    u('Elige dos momentos de la misma escena. Anota el minuto y describe un detalle de la imagen o del sonido sin interpretarlo todavía.',
      'Busca en el pasaje griego una forma que cumpla una función parecida. Puede ser un verbo de percepción, una negación, un cambio de tiempo o un nombre repetido.',
      'Explica qué cambia al pasar de la palabra a la imagen. Si el cortometraje omite una escena, razona qué información debe obtener el espectador por otra vía.'),
    p('<strong>Revisión final.</strong> Comprueba que has identificado a los personajes, traducido el ejemplo griego, explicado su efecto y distinguido los versos de Homero de nuestra adaptación.')
  ]);
  ficha('Gramática','Terminaciones de las tres declinaciones',[1,2,3,4,5,8,11,13,14],[
    p('Lee primero la palabra completa. Después tapa su terminación e intenta recuperarla. En estos cuadros se destaca la parte final que permite reconocer el caso y el número. Esta división escolar reúne a veces la vocal del tema y la desinencia.'),
    h('Primera declinación · tres modelos femeninos en singular'),
    partes(decl('Día · α pura|Mar · α mixta|Aldea · η',
      'ἡμέρ~α ἡμέρ~α ἡμέρ~αν ἡμέρ~ας ἡμέρ~ᾳ',
      'θάλαττ~α θάλαττ~α θάλαττ~αν θαλάττ~ης θαλάττ~ῃ',
      'κώμ~η κώμ~η κώμ~ην κώμ~ης κώμ~ῃ')),
    h('Primera declinación · masculinos en singular'),
    partes(decl('Joven · -ας|Ciudadano · -ης|Marinero · -ης',
      'νεανί~ας νεανί~α νεανί~αν νεανί~ου νεανί~ᾳ',
      'πολίτ~ης πολῖτ~α πολίτ~ην πολίτ~ου πολίτ~ῃ',
      'ναύτ~ης ναῦτ~α ναύτ~ην ναύτ~ου ναύτ~ῃ')),
    h('Primera declinación · el plural compartido'),
    partes(decl('Días|Mares|Ciudadanos',
      'ἡμέρ~αι ἡμέρ~αι ἡμέρ~ας ἡμερ~ῶν ἡμέρ~αις',
      'θάλαττ~αι θάλαττ~αι θαλάττ~ας θαλαττ~ῶν θαλάττ~αις',
      'πολῖτ~αι πολῖτ~αι πολίτ~ας πολιτ~ῶν πολίτ~αις')),
    prueba('Si el acusativo singular es τὴν θάλατταν, ¿cuál es el genitivo plural?', 'Τῶν θαλαττῶν, «de los mares». En θάλαττα la alternancia entre α y η afecta al singular. El genitivo plural sigue el mismo modelo que ἡμερῶν.'),
    h('Segunda declinación · singular / plural'),
    partes(decl('Ser humano · masculino|Camino · femenino|Regalo · neutro',
      'ἄνθρωπ~ος/ἄνθρωπ~οι ἄνθρωπ~ε/ἄνθρωπ~οι ἄνθρωπ~ον/ἀνθρώπ~ους ἀνθρώπ~ου/ἀνθρώπ~ων ἀνθρώπ~ῳ/ἀνθρώπ~οις',
      'ὁδ~ός/ὁδ~οί ὁδ~έ/ὁδ~οί ὁδ~όν/ὁδ~ούς ὁδ~οῦ/ὁδ~ῶν ὁδ~ῷ/ὁδ~οῖς',
      'δῶρ~ον/δῶρ~α δῶρ~ον/δῶρ~α δῶρ~ον/δῶρ~α δώρ~ου/δώρ~ων δώρ~ῳ/δώρ~οις')),
    p('Un genitivo singular largo obliga a desplazar el acento de ἄνθρωπος a la penúltima sílaba en ἀνθρώπου. En δώρου cambia el tipo de acento con respecto a δῶρον.'),
    h('Tercera declinación · singular / plural'),
    partes(decl('Cuervo · velar|Cuerpo · dental|Divinidad · nasal',
      'κόρα~ξ/κόρακ~ες κόρα~ξ/κόρακ~ες κόρακ~α/κόρακ~ας κόρακ~ος/κοράκ~ων κόρακ~ι/κόρα~ξι(ν)',
      'σῶμα/σώματ~α σῶμα/σώματ~α σῶμα/σώματ~α σώματ~ος/σωμάτ~ων σώματ~ι/σώμα~σι(ν)',
      'δαίμων/δαίμον~ες δαῖμον/δαίμον~ες δαίμον~α/δαίμον~ας δαίμον~ος/δαιμόν~ων δαίμον~ι/δαίμο~σι(ν)')),
    p('Las formas sin realce carecen de terminación añadida visible. En κόραξ la ξ reúne la κ del tema y la σ del nominativo. Antes de -σι la κ vuelve a combinarse con σ, mientras que la τ y la ν de los otros temas desaparecen.'),
    prueba('¿Cómo recuperarías el tema de τὸ αἷμα?', 'Usa el genitivo αἵματος. El tema αἱματ- vuelve a aparecer en αἵματι, «en la sangre» según el contexto. Al final de palabra la dental desaparece.')
  ]);
  ficha('Verbos','Cómo reconocer la persona y el tiempo',[1,2,4,6,7,8,11,12,13,15],[
    p('Empieza por el final, busca el aumento y compara el tema con el del presente. En estos ejemplos se resaltan las terminaciones completas, incluida la vocal temática cuando aparece.'),
    h('Indicativo de λύω · voz activa'),
    partes(conj('Presente|Imperfecto|Futuro|Aoristo sigmático',
      'λύ~ω λύ~εις λύ~ει λύ~ομεν λύ~ετε λύ~ουσι(ν)',
      'ἔλυ~ον ἔλυ~ες ἔλυ~ε(ν) ἐλύ~ομεν ἐλύ~ετε ἔλυ~ον',
      'λύσ~ω λύσ~εις λύσ~ει λύσ~ομεν λύσ~ετε λύσ~ουσι(ν)',
      'ἔλυσ~α ἔλυσ~ας ἔλυσ~ε(ν) ἐλύσ~αμεν ἐλύσ~ατε ἔλυσ~αν')),
    p('Presente y futuro usan terminaciones primarias. Imperfecto y aoristo de indicativo usan las secundarias. En el aoristo sigmático la α caracteriza varias terminaciones. En la 3ª singular encontramos ε.'),
    prueba('¿Qué dos pistas separan λύσομεν de ἐλύσαμεν?', 'La forma de futuro «desataremos» lleva ο y carece de aumento. El aoristo «desatamos» presenta ἐ- y α. Ambas tienen σ y terminan en -μεν.'),
    h('Voz media · en presente e imperfecto también pasiva'),
    partes(conj('Presente|Imperfecto|Aoristo sigmático',
      'λύ~ομαι λύ~ῃ/λύ~ει λύ~εται λυ~όμεθα λύ~εσθε λύ~ονται',
      'ἐλυ~όμην ἐλύ~ου ἐλύ~ετο ἐλυ~όμεθα ἐλύ~εσθε ἐλύ~οντο',
      'ἐλυσ~άμην ἐλύσ~ω ἐλύσ~ατο ἐλυσ~άμεθα ἐλύσ~ασθε ἐλύσ~αντο')),
    prueba('¿Es lo mismo λύσω que ἐλύσω?', 'En indicativo λύσω es futuro activo, «desataré». Ἐλύσω es 2ª singular del aoristo medio, «desataste para ti». El aumento y la terminación contraída permiten distinguirlas.'),
    h('Verbos en -μι · presente de indicativo activo'),
    partes(conj('Dar|Poner|Colocar de pie',
      'δίδω~μι δίδω~ς δίδω~σι(ν) δίδο~μεν δίδο~τε διδό~ασι(ν)',
      'τίθη~μι τίθη~ς τίθη~σι(ν) τίθε~μεν τίθε~τε τιθέ~ασι(ν)',
      'ἵστη~μι ἵστη~ς ἵστη~σι(ν) ἵστα~μεν ἵστα~τε ἱστ~ᾶσι(ν)')),
    p('Compara δίδωμι y δίδομεν. La raíz cambia la cantidad de su vocal entre singular y plural. La terminación se une directamente al tema. En ἱστᾶσι la contracción reúne dos alfas.'),
    h('Reconstruye cuatro formas del viaje'),
    partes(tabla('Forma|Lema|Pista|Traducción',
      'ἔδο~σαν|δίδωμι|Aoristo activo, 3ª plural. La σ pertenece a la terminación -σαν.|dieron',
      'ἔθηκ~εν|τίθημι|Aoristo activo, 3ª singular. La κ aparece en el singular.|puso',
      'ἐβούλ~οντο|βούλομαι|Imperfecto medio, 3ª plural. Se conserva el tema de presente.|querían',
      'ἔλιπ~εν|λείπω|Aoristo fuerte activo, 3ª singular. Busca λιπ- frente a λειπ-.|dejó')),
    prueba('En ἔφυγον, ¿quién huyó?', 'La forma puede ser 1ª singular o 3ª plural del aoristo de φεύγω. En la playa, el sujeto αἱ δοῦλαι hace que traduzcamos «huyeron».')
  ]);
  ficha('Lengua','Del griego de clase al verso de Homero',[1,3,7,12,13],[
    p('Compara la adaptación con pequeños fragmentos del poema. Cuando cambia una palabra, decide qué se ha conservado y qué se ha simplificado. Las referencias indican el canto y el verso de la <em>Odisea</em>.'),
    h('Una desinencia de la lengua épica · I, 2'),
    p('<strong lang="grc">ἐπεὶ Τροίης ἱερὸν πτολίεθρον ἔπερσεν</strong> · «Después de saquear la sagrada ciudadela de Troya».'),
    tabla('Forma del verso|Observación|Para traducir',
      'ἐπεί|Introduce aquí una subordinada temporal.|después de que',
      'Τροίης|Genitivo épico. En ático se espera Τροίας.|de Troya',
      'ἱερὸν πτολίεθρον|Adjetivo y sustantivo en acusativo neutro singular.|la sagrada ciudadela',
      'ἔπερσεν|Aoristo de πέρθω, 3ª singular. El sujeto es el héroe.|saqueó'),
    prueba('¿Por qué se lee τὴν Τροίαν en la etapa de Troya?', 'En la adaptación, ἔλιπεν, «dejó», lleva el nombre de la ciudad como complemento directo. En el verso el objeto es la ciudadela y el nombre de Troya depende de ella. Además del dialecto, ha cambiado el caso.'),
    h('El nombre que desarma al cíclope · IX, 366'),
    p('<strong lang="grc">Οὖτις ἐμοί γʼ ὄνομα</strong> · «Mi nombre es Nadie». La grafía γʼ representa la partícula γε con la vocal final elidida. El dativo ἐμοί señala a quién pertenece el nombre.'),
    prueba('¿Qué tienen en común Οὖτις y οὔ τις?', 'El nombre inventado suena como la negación seguida del indefinido τις, «nadie». Cuando Polifemo grita pidiendo ayuda, los demás cíclopes pueden entender que nadie le hace daño.'),
    h('La despedida de Argos · XVII, 302–304'),
    tabla('En el poema|En la etapa 12|Qué cambia',
      'οὐρῇ|τῇ οὐρᾷ|El dativo «con la cola» presenta η en el verso y α en la adaptación ática.',
      'οὔατα|τὰ ὦτα|Dos formas del plural neutro de οὖς, «las orejas».',
      'κάββαλεν|κατέβαλε|Dos formas de aoristo de καταβάλλω, «bajó». En la segunda se distingue el aumento interior.',
      'ἐλθέμεν|ἐλθεῖν|Dos infinitivos de aoristo de ἔρχομαι, «acercarse» en este contexto.',
      'δάκρυ|δάκρυον|En ambos casos se trata de la lágrima que se enjuga Odiseo.'),
    prueba('En νόσφιν ἰδών, ¿qué matiz añade νόσφιν?', 'El héroe desvía la mirada, «mirando hacia otro lado». El gesto protege su identidad ante Eumeo. Nuestra adaptación explicita a quién ha visto y pierde ese detalle del disimulo.'),
    h('La cicatriz y el jabalí · XIX, 392–393'),
    p('<strong lang="grc">οὐλήν, τήν ποτέ μιν σῦς ἤλασε λευκῷ ὀδόντι</strong> · «La cicatriz que un jabalí le había hecho tiempo atrás con su blanco colmillo».'),
    tabla('Pista|Cómo encaja','τήν|Recoge οὐλήν, «cicatriz». Tiene aquí función de relativo, equivalente a ἥν.','ποτέ μιν|El primer término sitúa la herida en el pasado. El segundo es átono y se refiere a Odiseo.','σῦς ἤλασε|El nominativo singular identifica al animal que causó la herida. El verbo está en aoristo.','λευκῷ ὀδόντι|El dativo expresa el instrumento. El adjetivo permite localizar el grupo.'),
    prueba('¿Por qué «había hecho» si el griego emplea un aoristo?', 'La herida precede al lavado de los pies. Elegimos el pluscuamperfecto español para mostrar los dos planos del relato y mantenemos «aoristo» en el análisis del verbo griego.'),
    h('Textos y cuadros de consulta'),
    p('Puedes comprobar las formas en la edición de A. T. Murray de la <em>Odisea</em> en Scaife ATLAS. Abre <a href="https://atlas.perseus.tufts.edu/library/passage/urn%3Acts%3AgreekLit%3Atlg0012.tlg002.perseus-grc2%3A1.1-1.14/" target="_blank" rel="noopener">el comienzo</a>, <a href="https://atlas.perseus.tufts.edu/nodes/urn%3Acts%3AgreekLit%3Atlg0012.tlg002.perseus-grc2%3A9.366/" target="_blank" rel="noopener">el nombre inventado</a>, <a href="https://atlas.perseus.tufts.edu/library/passage/urn%3Acts%3AgreekLit%3Atlg0012.tlg002.perseus-grc2%3A17.268-17.358/" target="_blank" rel="noopener">la escena de Argos</a> o <a href="https://atlas.perseus.tufts.edu/library/passage/urn%3Acts%3AgreekLit%3Atlg0012.tlg002.perseus-grc2%3A19.392-20.89/" target="_blank" rel="noopener">la escena de Euriclea</a>.'),
    p('Para contrastar los paradigmas, consulta los cuadros de H. W. Smyth en <a href="https://grammars.alpheios.net/smyth/xhtml/body.1_div1.2_div2.4.html" target="_blank" rel="noopener">declinación</a>, <a href="https://grammars.alpheios.net/smyth/xhtml/body.1_div1.2_div2.6.html" target="_blank" rel="noopener">pronombres</a> y <a href="https://grammars.alpheios.net/smyth/xhtml/body.1_div1.2_div2.9.html" target="_blank" rel="noopener">conjugación</a>.')
  ]);
  // Cultura. Los números romanos remiten a cantos de la Odisea y los arábigos, a versos.
  {
    const reto = (pregunta,respuesta) => '<details><summary>'+pregunta+'</summary>'+p(respuesta)+'</details>';
    const fuente = (url,t) => '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+t+'</a>';
    const canto = (n,t) => fuente('https://homer.johnhboyer.com/odyssey/book/'+n+'/',t);
    const leer = (...obras) => h('Para leer las fuentes')+p(obras.join(' · '));
    ficha('Cultura','De las tablillas al canto de Homero',[1,8,11],[
      p('En el palacio de Pilos se han encontrado tablillas con inventarios. En el canto III, Telémaco llega a Pilos en busca de noticias de su padre. ¿Podría una de esas tablillas contener la conversación entre Telémaco y Néstor?'),
      h('Tres tiempos que conviene separar'),
      tabla('Cuándo|Qué testimonio tenemos|Qué nos permite saber',
        'Siglos XIV–XII a. C.|En los palacios micénicos, escribas anotan en arcilla bienes y personas. Usan la escritura silábica lineal B.|Las tablillas conservan una forma temprana del griego y permiten conocer la administración de los palacios.',
        'En torno a 1200 a. C.|Muchos centros palaciales sufren destrucciones. El fuego cuece accidentalmente parte de la arcilla.|Sobreviven inventarios. La desaparición de los archivos interrumpe nuestra documentación escrita del griego durante siglos.',
        'Siglos VIII–VII a. C.|Hay inscripciones en un alfabeto adaptado del fenicio. En este periodo suele situarse una fase decisiva de la composición de los poemas homéricos.|Los poemas reúnen recuerdos antiguos y elementos de épocas posteriores. La fecha y la forma de su fijación escrita siguen abiertas al debate.'),
      h('La cuestión homérica'),
      p('¿Quién compuso los poemas y cómo recibieron su forma actual? Milman Parry estudió cómo combinan los cantores expresiones que encajan en el verso. Con Albert Lord investigó la épica oral de los eslavos del sur. Esas actuaciones ayudan a entender cómo un <strong>ἀοιδός</strong>, un aedo, podía recrear una historia al cantarla. La comparación deja abierta la identidad de Homero.'),
      p('Busca <strong lang="grc">γλαυκῶπις Ἀθήνη</strong>, «Atenea de ojos brillantes», al final de I, 44 y I, 364. La misma fórmula sirve para dar paso a una respuesta de la diosa y para cerrar la escena en la que hace dormir a Penélope.'),
      h('Un oyente que conoce el desenlace'),
      p('En VIII, 487–531, Odiseo pide a Demódoco que cante la historia del caballo de madera. Al oírla, llora. El narrador compara al vencedor de Troya con una mujer que abraza a su marido caído y a la que los vencedores arrastran cautiva.'),
      reto('¿Qué aporta el símil de la cautiva al relato de una victoria?', 'El narrador nos hace mirar la victoria desde el lado de quienes han perdido casa y familia. Al comparar a Odiseo con la cautiva, nos permite reconocer un dolor compartido entre enemigos.'),
      reto('¿Cómo responderías a la pregunta sobre la tablilla de Pilos?', 'Conocemos documentos administrativos en lineal B. La conversación pertenece al relato épico. Que los dos testimonios se refieran a Pilos permite compararlos. El diálogo sigue siendo una recreación poética.'),
      leer(canto(1,'Odisea I, 44 y 364'),canto(8,'VIII, 487–531'),fuente('https://www.ub.uio.no/english/about/projects/damos/index.html','Universidad de Oslo · Lineal B'),fuente('https://www-current.chs.harvard.edu/book/the-singer-of-tales-3rd-edition/','Albert Lord · The Singer of Tales'))
    ]);
    ficha('Cultura','La casa y la asamblea de Ítaca',[12,13,14,15],[
      p('Cada vez que los pretendientes se sientan a comer en palacio, el patrimonio de Telémaco disminuye. ¿Quién puede obligarlos a marcharse? La respuesta explica por qué la <strong>Telemaquia</strong>, los cantos I–IV, empieza con una crisis doméstica que acaba en una asamblea.'),
      h('Del banquete a la plaza'),
      tabla('Palabra|Escena|Qué está en juego',
        'οἶκος · casa|Telémaco enumera el ganado y el vino que consumen los pretendientes (II, 46–64).|La casa incluye parientes, trabajadores, personas esclavizadas, tierras y bienes. De todos ellos depende el futuro de la familia.',
        'ἀγορή · asamblea|El anciano Egiptio recuerda que nadie la convocaba desde la partida de Odiseo (II, 25–34).|Quienes viven en Ítaca deben decidir si la ruina de una familia también les afecta. La forma ática es ἀγορά.',
        'σκῆπτρον · cetro|El heraldo pone el cetro en manos de Telémaco para que hable. El joven termina arrojándolo al suelo, entre lágrimas (II, 35–38 y 80–81).|Telémaco consigue la palabra. Todavía carece de poder para imponer su petición.'),
      p('Al final, Méntor reprocha a la mayoría que permanezca en silencio. Leócrito disuelve la reunión (II, 224–259). La asamblea del poema permite hablar y disputar la autoridad. Sería anacrónico atribuirle las reglas de votación de la Atenas clásica.'),
      h('El precio del trabajo doméstico'),
      p('En I, 428–435, el narrador recuerda que Laertes compró a Euriclea por bienes equivalentes a veinte bueyes. La mujer que cuidó a Telémaco y reconoce a Odiseo por la cicatriz vive en la casa como esclava. Su conocimiento de la familia le concede influencia en momentos decisivos.'),
      p('El canto XXII lleva esta desigualdad al extremo. Euriclea acusa a doce de las cincuenta esclavas de la casa. Odiseo ordena que mueran y Telémaco decide cómo ejecutarlas (XXII, 417–473). El relato recoge la acusación y el llanto de las mujeres. En esa escena ellas carecen de ocasión para defenderse.'),
      reto('¿Qué se pierde si traducimos siempre οἶκος por «edificio»?', 'El edificio podría seguir intacto mientras se agotan los bienes y se rompe la autoridad familiar. El sustantivo abarca las relaciones y los recursos que permiten vivir allí.'),
      reto('Compara el silencio de la asamblea con el de las esclavas. ¿Tiene el mismo sentido?', 'Méntor entiende que los asistentes podrían intervenir para frenar a los pretendientes. Las acusadas están sometidas a quienes las juzgan. Conviene distinguir la pasividad que un personaje reprocha del silencio que imponen las relaciones de poder.'),
      leer(canto(1,'Odisea I, 428–435'),canto(2,'II, 25–81 y 224–259'),canto(22,'XXII, 417–473'))
    ]);
    ficha('Cultura','La hospitalidad y sus límites',[3,11,12,14],[
      p('Un forastero se detiene a la puerta con una lanza. Telémaco toma su mano derecha, recoge el arma y lo invita a comer. Ya habrá tiempo de averiguar qué necesita (I, 118–124). El público sabe que el visitante es Atenea disfrazada. Telémaco todavía lo ignora.'),
      h('Acoger a quien llega'),
      p('La <strong>ξενία</strong> es una relación de hospitalidad que puede crear obligaciones recíprocas. El sustantivo <strong>ξένος</strong>, en Homero también <strong>ξεῖνος</strong>, puede designar al extranjero, al huésped o al anfitrión. Odiseo invoca a Zeus como protector de forasteros y suplicantes en IX, 266–271.'),
      tabla('Lugar|Gesto decisivo|Cómo interpretarlo',
        'La cueva (IX, 224–233 y 364–370)|Los griegos comen queso en ausencia del dueño. Polifemo promete a «Nadie» el regalo de devorarlo el último.|La conducta de los visitantes invita a discutir sus límites. El cíclope convierte el don que esperaban en una amenaza.',
        'El río (VI, 206–210)|Nausícaa pide a las criadas que den comida y bebida al desconocido y lo ayuden a lavarse.|Reconoce la necesidad del náufrago antes de saber su nombre.',
        'La cabaña (XIV, 55–64)|Eumeo explica que incluso un regalo modesto puede ser bien recibido.|Un porquerizo esclavizado defiende el mismo deber que la hija del rey.',
        'El palacio (XVII, 462–487)|Antínoo arroja un escabel al mendigo. Otros pretendientes le recuerdan que los dioses pueden viajar de incógnito.|El público reconoce a Odiseo y entiende el riesgo del agresor.'),
      h('Dos voces, una misma fórmula'),
      p('Nausícaa y Eumeo repiten <span lang="grc">πρὸς γὰρ Διός εἰσιν ἅπαντες / ξεῖνοί τε πτωχοί τε</span> (VI, 207–208 y XIV, 57–58). «Pues todos los forasteros y mendigos están bajo la protección de Zeus». La barra señala el cambio de verso.'),
      reto('¿Qué función cumplen ξεῖνοι y πτωχοί? ¿Qué aporta τε… τε?', 'Los dos nominativos plurales forman el sujeto de εἰσιν. Las dos partículas los unen. ἅπαντες, «todos», extiende la protección a ambos grupos.'),
      reto('¿Qué circunstancias cambian entre el río y la cabaña?', 'Cambian los recursos y la posición social de quien recibe a Odiseo. La fórmula permite oír la misma obligación en boca de una princesa y de un trabajador esclavizado.'),
      leer(canto(6,'Odisea VI, 206–210'),canto(9,'IX, 224–278'),canto(14,'XIV, 55–64'),canto(17,'XVII, 462–487'))
    ]);
    ficha('Cultura','El telar, el mástil y el lecho',[8,10,13,15],[
      p('Lee dos escenas con la misma palabra griega. En una, Penélope trabaja en palacio. En la otra, Odiseo fabrica una balsa. ¿Qué significa <strong>ἱστός</strong> en cada una?'),
      tabla('Fíjate en la forma|Busca una pista cerca|Decide por el contexto',
        'ἱστόν (II, 94)|ὕφαινε, «tejía»|El telar vertical o la labor tendida en él. Penélope prepara una mortaja para su suegro Laertes.',
        'ἱστόν (V, 254)|ἐπίκριον, «verga»|El mástil. La verga es el palo transversal que sostiene la vela.',
        'ἱστῷ (etapa 8)|προσδοῦσιν, «atan a»|Los marineros atan a Odiseo al mástil. El dativo expresa aquí el punto al que lo sujetan.'),
      h('Penélope controla el tiempo'),
      p('Laertes sigue vivo. Penélope promete decidir sobre su matrimonio cuando termine el sudario. Durante tres años teje de día y deshace su labor de noche. En el cuarto se descubre el ardid. Cumplir una obligación familiar le sirve para aplazar otra decisión.'),
      p('Antínoo denuncia la treta ante la asamblea (II, 93–110). Más tarde, Penélope se la cuenta al mendigo (XIX, 137–156). Observa el cambio de <strong>ὑφαίνεσκεν</strong>, «solía tejer», a <strong>ὑφαίνεσκον</strong>, «solía tejer yo». La terminación cambia con el narrador y el grupo <strong>-σκ-</strong> refuerza el carácter repetido de la acción.'),
      h('La técnica del navegante'),
      p('En V, 233–261, Calipso aporta herramientas y tela. Odiseo corta veinte troncos, los alisa, los taladra y los une. Ya en el mar, mantiene a su izquierda la Osa, llamada también el Carro (V, 270–277). Fabricar la balsa y orientarla requieren saberes distintos.'),
      p('En Ítaca, Odiseo recuerda que levantó la habitación alrededor de un olivo y talló uno de los postes de la cama en su tronco (XXIII, 188–204). El público reconoce al mismo artesano que conoció en Ogigia.'),
      reto('¿Por qué resulta tan eficaz pedir que saquen la cama de la alcoba?', 'Para moverla entera habría que cortar el tronco que sigue enraizado. La protesta de Odiseo revela cómo se fabricó. Penélope puede cotejar los detalles con lo que ella sabe.'),
      reto('¿Cómo presentarías la historia del telar desde el punto de vista de Penélope?', 'Una posible apertura sería «Al caer la noche, encendía las antorchas y recuperaba el tiempo que había gastado durante el día». Elige después si quieres destacar el peligro de ser descubierta o la presión de tener que casarte.'),
      leer(canto(2,'Odisea II, 93–110'),canto(5,'V, 233–277'),canto(19,'XIX, 137–156'),canto(23,'XXIII, 188–204'))
    ]);
    ficha('Cultura','Ofrendas, sacrificios y memoria de los muertos',[6,7,8,9],[
      p('En Pilos se sacrifica una novilla a Atenea. En Trinacia, los compañeros de Odiseo sacrifican reses del Sol. Los dos relatos comparten incluso versos enteros. ¿Por qué una ofrenda provoca la cólera de un dios?'),
      h('Compara los dos sacrificios'),
      tabla('Gesto|Pilos · III, 420–463|Trinacia · XII, 339–365',
        'Elegir el animal|Néstor encarga que traigan una novilla y un orfebre dora sus cuernos.|Agotadas las provisiones, Euríloco persuade a los hombres para que tomen animales del rebaño sagrado.',
        'Preparar la ofrenda|Se lavan las manos, se esparce cebada y se reza a Atenea.|A falta de cebada, los hombres arrancan hojas tiernas de una encina.',
        'Verter una libación|Néstor derrama vino sobre el fuego.|Los compañeros usan agua porque ya no les queda vino.',
        'Compartir la comida|Los presentes prueban las vísceras y ensartan el resto de la carne.|La narración reproduce los gestos y parte de las palabras del banquete de Pilos.'),
      p('En XII, 127–141, Circe había advertido a Odiseo del peligro de tocar el ganado. Helios reclama justicia a Zeus por la pérdida de sus animales (XII, 374–388). La falta de vino y cebada permite medir la escasez que sufren los viajeros.'),
      h('Hablar con los muertos'),
      p('La <strong>νέκυια</strong> del canto XI es una evocación de los muertos. Junto al Océano, Odiseo cava una fosa y vierte una <strong>χοή</strong>, una ofrenda líquida. Derrama primero una mezcla de miel y leche, después vino y finalmente agua. Sacrifica luego una oveja y un carnero y reserva el acceso a la sangre para consultar primero a Tiresias (XI, 23–50 y 90–99).'),
      p('Elpénor le pide que no deje su cuerpo sin duelo ni sepultura (XI, 51–78). Ya de vuelta en Eea, la tripulación lo incinera con sus armas, levanta un <strong>τύμβος</strong>, «túmulo», y clava encima su <strong>ἐρετμόν</strong>, «remo» (XII, 8–15).'),
      reto('¿Se habría evitado la ira del Sol con vino y cebada?', 'El propio Helios señala la muerte de sus reses como motivo de su reclamación. Los sustitutos muestran la pobreza de medios del grupo. La elección del ganado vulnera la prohibición que conocían.'),
      reto('¿Qué vería un marinero que pasase frente al túmulo de Elpénor?', 'Un remo en lo alto le permitiría reconocer que allí yace alguien de su mismo oficio. Elpénor quiere que quienes lleguen en el futuro sepan de él. Hasta un remero anónimo para los viajeros tiene derecho a ser recordado.'),
      leer(canto(3,'Odisea III, 420–463'),canto(11,'XI, 23–99'),canto(12,'XII, 8–15 y 339–388'))
    ]);
    ficha('Cultura','Gloria, astucia y regreso',[1,2,3,7,10,14,15],[
      p('En los <strong>Apólogos</strong> (IX–XII), Odiseo cuenta sus aventuras ante los feacios. Al presentarse, asegura que su fama llega al cielo (IX, 19–20). Poco después explica cómo se salvó precisamente gracias a ocultar su nombre.'),
      h('Dos formas de vencer'),
      tabla('Término|Decisión de Odiseo|Efecto',
        'βίη · fuerza|En la cueva considera matar con la espada al cíclope dormido (IX, 299–305).|Renuncia al golpe porque la roca de la salida seguiría bloqueándolos.',
        'μῆτις · inteligencia práctica|Se presenta como Οὖτις, «Nadie» (IX, 364–367).|Cuando Polifemo grita que «Nadie» lo está matando, los otros cíclopes entienden que ningún hombre lo ataca.',
        'κλέος · fama|Ya desde el barco, revela quién lo ha cegado (IX, 502–505).|Polifemo puede nombrarlo al pedir a Poseidón que impida o dificulte el regreso (IX, 528–535).'),
      p('En IX, 408–414 se oye el juego entre <span lang="grc">μή τίς</span>, «nadie» en la frase condicional, y <span lang="grc">μῆτις</span>, «astucia». En la misma escena, la forma épica <span lang="grc">βίηφιν</span> significa «por la fuerza».'),
      h('¿Qué vale más que la fama?'),
      p('En la <em>Ilíada</em> (IX, 410–416), Aquiles plantea dos destinos. Si permanece en Troya, lo espera una gloria imperecedera. Si vuelve, vivirá muchos años. Cuando Odiseo encuentra su sombra en la <em>Odisea</em> (XI, 488–491), Aquiles afirma que preferiría trabajar como jornalero de un hombre pobre antes que reinar sobre los muertos.'),
      p('En Ogigia, Odiseo reconoce que Penélope es mortal y Calipso puede ofrecerle la inmortalidad. Aun así desea ver el día del <strong>νόστος</strong>, el regreso (V, 203–224). El contraste invita a pensar qué personas y qué lugares dan valor a una vida.'),
      h('Juzgar las conductas en Ítaca'),
      p('Telémaco acusa a los pretendientes de <strong>ὕβρις</strong>, un abuso que atropella a otros (I, 368). Más adelante teme la <strong>νέμεσις</strong>, la indignación de la gente, si expulsa a su madre (II, 130–137). En ese pasaje el reproche procede expresamente de seres humanos.'),
      p('La muerte de los pretendientes, la <strong>μνηστηροφονία</strong> del canto XXII, deja familias dispuestas a vengarse. El acuerdo que Atenea establece en XXIV, 531–548 pone fin al enfrentamiento. El regreso tiene así una dimensión política además de la familiar.'),
      reto('¿Basta con llamar «astuto» a Odiseo para explicar todo lo que hace en la cueva?', 'La astucia explica que oculte su identidad. La búsqueda de reconocimiento ayuda a entender que la proclame después, aunque sus compañeros intenten disuadirlo. El mismo personaje persigue fines que chocan entre sí.'),
      reto('¿Qué cambiaría si el poema terminara con el reconocimiento de Penélope?', 'Quedaría resuelto el reencuentro de la pareja. Faltarían el reconocimiento de Laertes y el problema de la represalia entre las familias de Ítaca. Explica cuál de esos finales elegirías para una adaptación y qué perderías al hacerlo.'),
      leer(canto(2,'Odisea II, 130–137'),canto(5,'V, 203–224'),canto(9,'IX, 364–414 y 502–535'),canto(11,'XI, 488–491'),canto(24,'XXIV, 531–548'),fuente('https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0012.tlg001.newman1856-eng2%3A9/','Ilíada IX, 410–416'))
    ]);
  }

  window.GUIA = fichas;
})();
