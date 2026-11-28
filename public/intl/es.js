export const ui = {
  brand: 'Arcade de refranes', brandHome: 'Inicio de Arcade de refranes', menu: 'Menú principal',
  home: 'Juegos', book: 'Álbum de refranes', rank: 'Clasificación', language: 'Idioma de la interfaz',
  tagline: 'Refranes de Japón y del mundo en tu bolsillo.',
  description: 'Juega con refranes de todo el mundo, compara tus puntuaciones y colecciona sus cartas ilustradas.',
  soundOn: 'Sonido activado', soundOff: 'Sonido desactivado', enableSound: 'Activar el sonido', disableSound: 'Desactivar el sonido',
  all: 'Todos', jp: 'Japón', world: 'Resto del mundo', filter: 'Filtrar juegos',
  featured: 'Destacado', carousel: 'Juegos destacados', show: name => 'Mostrar «' + name + '»',
  play: 'Jugar', how: 'Cómo jugar', gameList: 'Elige un juego',
  cardCount: (n, total) => n + ' de ' + total + (total === 1 ? ' carta' : ' cartas'), gameCount: n => n + (n === 1 ? ' juego' : ' juegos'),
  bookIntro: 'Termina un juego para conseguir su carta. Abre una carta para leer el refrán en su idioma original y descubrir qué significa.',
  collected: 'Conseguida', unplayed: 'Sin jugar', backToBook: 'Volver al álbum', original: 'Refrán original',
  meaning: 'Qué significa', example: 'Cuándo se usa', source: 'Consultar la fuente', related: 'Un refrán parecido',
  playNamed: name => 'Jugar a «' + name + '»', playThis: 'Jugar a este juego', readCard: 'Leer el refrán', scoring: 'Puntuación', keyboard: 'Teclado',
  stage: name => 'Zona de juego de «' + name + '»', loading: 'Cargando…', controls: 'Controles', loadFailure: 'No se pudo cargar el juego.', retryLoad: 'Volver a intentar',
  result: 'Tu resultado', newBest: '¡Nuevo récord personal!', best: 'Récord personal', again: 'Volver a jugar', flip: 'Dar la vuelta a la carta',
  nicknameLabel: 'Nombre en la clasificación', nickname: 'Apodo', submitted: 'Puntuación guardada', submit: 'Guardar puntuación', rankOfGame: 'Ver la clasificación del juego',
  saved: 'Tu puntuación se ha guardado.', saveError: 'No se pudo guardar tu puntuación. Puedes volver a intentarlo.', invalidName: 'Escribe un nombre de entre 1 y 12 caracteres.',
  rankIntro: 'Compara tu mejor resultado en cada juego con el de los demás.', selectGame: 'Seleccionar juego', allTime: 'Histórica', today: 'Hoy', challenge: 'Intentar batir el récord',
  noScores: 'Todavía no hay puntuaciones. ¡La tuya puede ser la primera!', rankError: 'No se pudo cargar la clasificación.',
  points: n => n + (String(n) === '1' ? ' punto' : ' puntos'), error: n => 'Diferencia de ' + n + ' s', place: n => n + '.º',
  restart: 'Si cambias de idioma, esta partida volverá a empezar. ¿Quieres continuar?',
};

export const catalog = {
  eye: {
    title: 'Gotas para los ojos desde el piso de arriba', country: 'Japón', genre: 'Juego de física', time: 'Unos 30 s',
    hero: 'Arriba hay una ventana. Abajo, un ojo.\n¿Dónde caerá la gota con este viento?',
    how: 'Con el ratón, mueve el frasco a izquierda o derecha y haz clic para soltar una gota. En la pantalla táctil, arrastra el dedo para apuntar y levántalo para soltarla. La ropa tendida indica la dirección del viento.',
    key: 'Flechas izquierda y derecha para apuntar. Espacio para soltar la gota.',
    score: 'Cuenta la suma de tus cinco gotas. Acertar en el centro del ojo vale 100 puntos por gota.',
    reading: 'Nikai kara megusuri', meaning: 'Intentar hacer algo de una manera indirecta y poco eficaz puede resultar desesperante.',
    example: 'Para saber cuándo puede venir Mina, se lo preguntamos a una amiga que consultó a otra. ¡Habría sido más fácil llamar a Mina!'
  },
  dog: {
    title: 'Hasta el perro que pasea se topa con un palo', country: 'Japón', genre: 'Carrera en 3D', time: '45 s',
    hero: 'Sal a correr por la calle de las tiendas con un perro shiba.\n¿Con qué te cruzarás hoy?',
    how: 'Cuando un palo aparezca en tu carril, desliza el dedo a un lado o toca el lado hacia el que quieras moverte. También puede aguardarte un golpe de suerte.',
    key: 'Flechas izquierda y derecha para cambiar de carril.',
    score: 'Ganas puntos al esquivar palos. Si esquivas varios seguidos, cada uno vale más. Los golpes de suerte dan puntos extra.',
    reading: 'Inu mo arukeba bō ni ataru', meaning: 'Al salir al mundo puedes encontrarte con un contratiempo o con una suerte que no esperabas.',
    example: 'Salí a pasear y me encontré con un viejo amigo. ¡Quién iba a decir que nos veríamos hoy!'
  },
  fruit: {
    title: 'Tres años para duraznos y castañas, ocho para caquis', country: 'Japón', genre: 'Cosecha a tiempo', time: '60 s',
    hero: 'Siete parcelas, siete sorpresas.\nObserva las hojas y recoge cada fruto en su punto.',
    how: 'Al plantar la primera semilla empiezan tus 60 años. Toca la tierra libre para sembrar. Los duraznos (melocotones) y las castañas maduran en 3 años, los caquis en 8. Toca una parcela madura para cosechar y vuelve a sembrar.',
    key: 'Teclas del 1 al 7 para sembrar o cosechar en cada parcela.',
    score: 'Se suman tus cosechas de 60 años (60 segundos). Cuanto más te acerques al punto justo de madurez, más ganarás, hasta 100 puntos por cosecha.',
    reading: 'Momo kuri sannen, kaki hachinen', meaning: 'Así como cada árbol tarda un tiempo distinto en dar fruto, cada proyecto necesita su propio tiempo.',
    example: 'Mi primer pan salió aplastado. Seguiré horneando, que aprender un oficio lleva su tiempo.'
  },
  korea: {
    title: 'Las cuentas se vuelven un tesoro al ensartarlas', country: 'Corea del Sur', genre: 'Trazado', time: '30 s',
    hero: 'Las cuentas ruedan sueltas por la mesa.\nEnsártalas en orden para hacer un collar.',
    how: 'Pasa el dedo por las cuentas del 1 al 5 o tócalas una a una en ese orden. Al ensartar la primera comienzan los 30 segundos. ¡Completa cuatro collares!',
    key: 'Elige una cuenta con las flechas. Pulsa espacio o Intro para ensartarla.',
    score: 'Cada cuenta vale 100 puntos. Completar un collar sin errores suma 50 más. Máximo de 2200 puntos.',
    reading: 'Guseuri seo marirado kkweeoya bobae. Hasta tres medidas de cuentas deben ensartarse para convertirse en un tesoro.',
    meaning: 'Los buenos materiales y las habilidades adquieren valor cuando se sabe reunirlos y darles un uso.',
    example: 'Tenía un montón de fotos sueltas. Al ordenarlas, hice un álbum de viaje que toda la familia pudo disfrutar.'
  },
  india: {
    title: 'Gota a gota se llena la vasija', country: 'India (hindi)', genre: 'Rompecabezas de agua', time: 'Unos 30 s',
    hero: 'Una gota y tres vasijas de barro.\nGira los canales de bambú para llevar cada gota a su destino.',
    how: 'Busca la vasija marcada. Toca las flechas de los canales para desviar el agua a izquierda o derecha. Después, pulsa el botón para soltar la gota. ¡Guía las nueve!',
    key: 'Con 1, 2 y 3 giras los canales. Con espacio o Intro sueltas una gota.',
    score: 'Cada gota que llega a la vasija indicada vale 100 puntos. Con las nueve puedes sumar 900.',
    reading: 'Būnd-būnd se ghaṛā bhartā hai. Gota a gota se llena la vasija.',
    meaning: 'Con el tiempo, los pequeños aportes o esfuerzos se acumulan hasta dar un gran resultado.',
    example: 'Guardé unas monedas cada día y al final pude comprarme el libro que quería.'
  },
  germany: {
    title: 'Una mañana de oro', country: 'Alemania', genre: 'Rompecabezas de espejos', time: 'Hasta 40 s',
    hero: 'Amanece sobre los tejados.\n¡Gira los espejos para iluminar esa sonrisa dorada!',
    how: 'Toca un espejo numerado para cambiar su ángulo. Tienes 12 segundos para dirigir la luz hacia la cara dorada que está fuera de la cuadrícula. Ilumina los tres tejados.',
    key: 'Usa las teclas del 1 al 4 para girar los espejos numerados.',
    score: 'Iluminar un tejado con el mínimo de giros vale 300 puntos. Cada giro extra resta 25, hasta un mínimo de 100 si lo resuelves. El máximo en los tres tejados es de 900 puntos.',
    reading: 'La mañana tiene oro en la boca.', meaning: 'Madrugar y ponerse en marcha temprano tiene sus ventajas.',
    example: 'Hice el trabajo esta mañana mientras la casa estaba tranquila y me quedó toda la tarde libre para leer.'
  },
  italy: {
    title: 'El obrador de rosquillas', country: 'Italia', genre: 'Dibujo con el dedo', time: 'Hasta 34 s',
    hero: 'Toma la manga pastelera y prepara tres rosquillas italianas.\n¡Une los extremos para que les quede el agujero!',
    how: 'Sigue en orden los puntos iluminados para trazar el contorno con la masa. Puedes levantar el dedo y continuar en el punto siguiente. Hay tres formas y tienes 10 segundos por bandeja.',
    key: 'Para cada punto, pulsa la flecha que aparece debajo de la bandeja.',
    score: 'Ganas 10 puntos por punto trazado y 60 más por cerrar una rosquilla. El máximo entre las tres es de 480 puntos.',
    reading: 'No todas las rosquillas salen con agujero.', meaning: 'Las cosas no siempre salen como uno espera.',
    example: 'Ensayamos durante días y aun así olvidé mi frase. A veces las cosas salen de otra manera.'
  },
  brazil: {
    title: 'Grano a grano, la gallina llena el buche', country: 'Brasil (portugués)', genre: 'Recolección', time: '35 s',
    hero: 'El patio está lleno de granos de maíz. Guía a la gallina para que encuentre hasta el último.',
    how: 'Desliza el dedo hacia arriba, abajo, izquierda o derecha, o toca una casilla contigua para dar un paso. Rodea las piedras y picotea los ocho granos para pasar al patio siguiente. Hay tres patios.',
    key: 'Usa las flechas para avanzar una casilla.',
    score: 'Cada grano vale 100 puntos. Recoger todos los granos de un patio da otros 100. La puntuación máxima es de 2700.',
    reading: 'Grano a grano, la gallina llena el buche.', meaning: 'Los pequeños esfuerzos se suman hasta poner una meta a nuestro alcance.',
    example: 'Cada semana echaba una moneda en un frasco. Al poco tiempo ya tenía suficiente para un libro nuevo.'
  },
  usa: {
    title: 'Una puntada a tiempo ahorra nueve', country: 'Estados Unidos (inglés)', genre: 'Puntería con aguja', time: '9 puntadas',
    hero: 'La colcha tiene varios desgarros. Haz pasar la aguja por cada aro dorado para remendarlos.',
    how: 'Toca cualquier parte de la pantalla cuando la punta de la aguja coincida con el aro dorado. Tienes una sola puntada por desgarro y hay nueve desgarros que remendar.',
    key: 'Pulsa espacio o Intro para dar una puntada.',
    score: 'Acertar en el centro vale 150 puntos y en la zona exterior del aro, 80. Si fallas o se acaba el tiempo, obtienes 0. El máximo es de 1350 puntos.',
    reading: 'Una puntada a tiempo ahorra nueve.', meaning: 'Resolver un problema cuando aún es pequeño puede ahorrarte mucho trabajo después.',
    example: 'Remendó la costura suelta esa misma noche, antes de que se abriera un agujero grande en el abrigo.'
  },
  stone: {
    title: 'Tres años sobre una piedra', country: 'Japón', genre: 'Cálculo del tiempo', time: 'Unos 20 s',
    hero: 'Siéntate en la piedra y mira pasar las estaciones.\n¿Te levantarás al cumplirse exactamente tres años?',
    how: 'Pulsa el botón de inicio para sentarte. El día cero empieza al quedar sentado. El contador empieza a desaparecer al año y 150 días y se oculta a los dos años. Levántate cuando el invierno dé paso a la primavera por tercera vez.',
    key: 'Espacio o Intro para empezar o levantarte.',
    score: 'Tres años (1095 días) pasan en 20 segundos desde que te sientas. Cuanto menor sea la diferencia, mejor será tu puesto.',
    reading: 'Ishi no ue ni mo sannen', meaning: 'La paciencia y la constancia ante una dificultad pueden acabar dando fruto.',
    example: 'Después de practicar cada mañana, por fin pude tocar la pieza entera de principio a fin.'
  },
  cooks: {
    title: '¡Ya le pusimos sal!', country: 'Inglés', genre: 'Selección de ingredientes', time: 'Unos 30 s',
    hero: '¡Hay demasiadas manos en la cocina!\nAparta los ingredientes de más y salva la sopa.',
    how: 'Lee el pedido. Toca o aparta con el dedo las manos que llevan ingredientes que sobran. Deja que los ingredientes que sí hacen falta caigan en la olla.',
    key: 'Flecha abajo para añadir. Flecha arriba o espacio para apartar.',
    score: 'Ganas puntos al distinguir los ingredientes que pide la receta de los que sobran.',
    reading: 'Con tantos cocineros, se echa a perder el caldo.', meaning: 'Cuando demasiadas personas intentan encargarse de lo mismo, pueden acabar estorbándose.',
    example: 'Todos pensaron que la sopa necesitaba sazón. Cuando la servimos, estaba saladísima.'
  },
  beans: {
    title: '¡Un frijol más!', country: 'Suajili', genre: 'Llenado de precisión', time: 'Unos 20 s',
    hero: 'Llena el vaso con frijoles, poco a poco.\n¡Cuenta también los que siguen en el aire!',
    how: 'Mantén pulsada la pantalla para verter los frijoles. Levanta el dedo para parar. Los que siguen cayendo también cuentan.',
    key: 'Mantén pulsada la barra espaciadora para verter los frijoles.',
    score: 'Llena tres vasos. En cada uno puntúas según lo cerca que queden los frijoles de la línea marcada.',
    reading: 'Poco a poco se llena el recipiente de medir.', meaning: 'Muchos aportes pequeños pueden sumar una cantidad considerable.',
    example: 'Guardé un puñado de frijoles cada día. Ahora tengo suficientes para cocinar una olla entera.'
  },
  boat: {
    title: 'Con tanto barquero, la barca sube al monte', country: 'Japón', genre: 'Aventura fluvial', time: 'Unos 42 s',
    hero: 'Un barquero señala río abajo. Otro, monte arriba.\n¡Hoy llevas tú el timón!',
    how: 'En cada bifurcación, toca el lado por el que quieras ir. Rema cuando la marca coincida con la línea blanca. Al llegar a un puente colgante, mantén pulsada la pantalla para agacharte y suelta cuando la popa haya pasado.',
    key: 'Flechas izquierda y derecha para elegir rumbo. Espacio para remar. Mantén pulsada la barra espaciadora para agacharte bajo los puentes.',
    score: 'Tus decisiones en las cuatro bifurcaciones y el momento en que remas determinan tu puntuación. Máximo de 3200 puntos.',
    reading: 'Sendō ōku shite fune yama ni noboru', meaning: 'Cuando demasiadas personas dan instrucciones, el proyecto puede acabar donde nadie pretendía.',
    example: 'Íbamos a hacer un cartel para la fiesta escolar. Cada cual pidió un cambio y acabamos montando una cabina de fotos.'
  },
  brush: {
    title: 'Hasta el pincel del maestro se equivoca', country: 'Japón', genre: 'Dibujo de un trazo', time: 'Unos 30 s',
    hero: 'Al maestro de caligrafía le faltó un trazo.\n¿Puedes añadirlo antes de que se seque la tinta?',
    how: 'Compara el carácter con el modelo y dibuja con el dedo el trazo que olvidó el maestro.',
    key: 'Flechas para mover el pincel. Espacio para empezar o terminar el trazo.',
    score: 'Cuanto más se parezca tu trazo al del modelo, más puntos ganas.',
    reading: 'Kōbō ni mo fude no ayamari', meaning: 'Hasta quien domina un oficio puede cometer un error.',
    example: 'A nuestro profesor de caligrafía se le olvidó un trazo. ¡Hasta el pincel del maestro se equivoca!'
  },
  tails: {
    title: 'Esconde la cabeza y asoma la cola', country: 'Japón', genre: 'Búsqueda visual', time: 'Unos 30 s',
    hero: 'Los animales se esconden, pero se les ve la cola.\n¿Reconoces al que buscas?',
    how: 'Los animales han escondido la cabeza. Fíjate en sus colas y en lo que asoma por detrás, y toca el animal que te piden.',
    key: 'Pulsa 1, 2 o 3 para elegir una respuesta.',
    score: 'Ganas puntos por cada animal que identifiques correctamente.',
    reading: 'Atama kakushite shiri kakusazu', meaning: 'A veces uno cree haber ocultado un defecto que sigue a la vista de todos.',
    example: 'Mi hermano pequeño cree que está bien escondido detrás de la cortina. Desde aquí le veo los dos pies.'
  },
  rabbits: {
    title: 'Quien persigue dos liebres no atrapa ninguna', country: 'Japón', genre: 'Cercas de un trazo', time: '35 s',
    hero: 'Dos conejos y una cerca de longitud limitada.\n¡Espera a que se acerquen de un salto!',
    how: 'La cerca tiene una longitud limitada. Cuando los conejos se acerquen, rodea a los dos de un solo trazo. Vuelve cerca del punto de partida y levanta el dedo cuando aparezca la línea que une los extremos para cerrar la cerca.',
    key: 'Flechas para moverte. Espacio para empezar o terminar la cerca.',
    score: 'Encerrar a un conejo vale 100 puntos. Si atrapas a los dos en la misma cerca, ganas 300.',
    reading: 'Nito o ou mono wa itto o mo ezu', meaning: 'Si intentas conseguir dos cosas a la vez, corres el riesgo de perder las dos.',
    example: 'Intenté agarrar las dos galletas a la vez y se me cayeron las dos al suelo.'
  },
  detour: {
    title: 'Si tienes prisa, da un rodeo', country: 'Japón', genre: 'Trazado de rutas', time: 'Unos 30 s',
    hero: 'La barrera del tren ya está bajando.\nBusca una ruta para entregar el paquete a tiempo.',
    how: 'Observa el paso a nivel y las calles laterales. Traza con el dedo la ruta de reparto en bicicleta.',
    key: 'Flechas para avanzar. Retroceso para deshacer el último paso.',
    score: 'Cuanto antes llegue el paquete por la ruta que elegiste, más puntos ganas.',
    reading: 'Isogaba maware', meaning: 'Cuando tienes prisa, una ruta segura y fiable puede llevarte antes a tu destino.',
    example: 'Evité la avenida atascada y di un rodeo por una calle tranquila. El paquete llegó a tiempo.'
  },
  nest: {
    title: '¡Que vienen los huevos!', country: 'Francés', genre: 'Construcción de nidos', time: 'Unos 25 s',
    hero: 'Construye un nido, ramita a ramita.\n¿Aguantará cuando lleguen los huevos rodando?',
    how: 'Arrastra las ramitas hasta formar un nido firme. Cuando lleguen los huevos rodando, descubrirás si dejaste algún hueco.',
    key: 'Flechas para mover las ramas, Q y E para girarlas, espacio para colocarlas e Intro para soltar los huevos.',
    score: 'Cada huevo que se mantenga en el nido durante 3 segundos vale 200 puntos.',
    reading: 'Poco a poco, el pájaro hace su nido.', meaning: 'Con paciencia y un trabajo constante, las cosas se consiguen paso a paso.',
    example: 'Dibujé una página cada día hasta completar un libro ilustrado.'
  },
  frog: {
    title: '¿Qué vio la rana?', country: 'Chino', genre: 'Adivina la silueta', time: 'Unos 25 s',
    hero: 'Desde el fondo del pozo apenas se ve un círculo de cielo.\n¿Qué acaba de pasar por allí?',
    how: 'Mira el círculo de cielo que se ve desde el fondo del pozo. Elige entre las tres imágenes la que muestra lo que pasó.',
    key: 'Pulsa 1, 2 o 3 para elegir una respuesta.',
    score: 'Hay cinco preguntas. Una respuesta correcta en los primeros 2 segundos vale 300 puntos. Después vale 200.',
    reading: 'Jǐng dǐ zhī wā. Una rana en el fondo de un pozo.', meaning: 'Quien conoce muy poco del mundo y cree conocerlo todo se parece a la rana que solo ha visto el cielo desde su pozo.',
    example: 'La primera vez que viví en otro país me di cuenta de lo pequeño que había sido mi mundo.'
  },
  shrimp: {
    title: 'Camarón que se duerme, se lo lleva la corriente', country: 'Español', genre: 'Aventura fluvial', time: 'Unos 24 s',
    hero: 'Deja que la corriente te lleve hasta las perlas.\n¡Despierta antes de caer en el remolino!',
    how: 'Levanta el dedo para que el camarón se deje llevar por la corriente y recoja perlas. Cuando se acerque un remolino, mantén pulsada la pantalla para agarrarte a una roca.',
    key: 'Mantén pulsada la barra espaciadora para agarrarte a una roca.',
    score: 'Cada perla vale 100 puntos. También ganas puntos por evitar remolinos y encadenar aciertos.',
    reading: 'Al camarón que se duerme se lo lleva la corriente.', meaning: 'Si te descuidas, puedes dejar pasar una oportunidad.',
    example: 'Iba a reservar las entradas, pero me quedé dormido. Cuando desperté, ya se habían agotado.'
  }
};
