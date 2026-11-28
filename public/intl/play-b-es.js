export const es = {
  brush: {
    model: 'Modelo: {0}', clock: '{0}/5 · {1} s', prompt: 'Dibuja el trazo que falta',
    good: '¡Gran trazo! {0} pts', near: '¡Casi! {0} pts', missed: 'Trazo correcto en rojo · {0} pts',
    help: 'Mira el carácter de muestra y dibuja el trazo que falta. Mueve el pincel con las flechas. Pulsa la barra espaciadora para empezar o terminar el trazo.',
    result: 'Cinco caracteres completados. Trazos destacados: {0}/5.'
  },
  tails: {
    fox: 'Zorro', tanuki: 'Tanuki', rabbit: 'Conejo', pig: 'Cerdo', cat: 'Gato', chipmunk: 'Ardilla listada',
    points: '{0} pts', prompt: '¿De quién es esta cola?', correct: '¡Correcto! {0}', reveal: 'Era… {0}',
    help: 'Mira la cola que asoma entre los arbustos. Elige uno de los tres animales o pulsa 1, 2 o 3.',
    result: 'Animales identificados: {0}/{1}.'
  },
  rabbits: {
    short: '¡La cerca es muy corta!', open: '¡Cierra la cerca!', double: '¡Los dos conejos! +300', single: '¡Un conejo! +100',
    escape: '¡Se escaparon!', points: '{0} pts', hud: 'Cercas: {0} · {1} s',
    prompt: 'Rodea y suelta cuando se unan los extremos',
    help: 'Rodea los conejos y vuelve cerca del inicio del trazo. Cuando aparezca una línea entre los dos extremos, levanta el dedo para cerrar la cerca. Tienes cinco cercas. Mueve el cursor con las flechas y pulsa la barra espaciadora para empezar o cerrar la cerca.',
    result: 'Cercas trazadas: {0}. Capturas dobles: {1}.'
  },
  detour: {
    sweetShop: 'A la confitería', diner: 'Al café de la estación', postOffice: 'Al correo de la colina',
    gate: '+{0} m', start: 'S', job: 'Entrega {0}/3', minutes: '{0} min',
    fastest: '¡Ruta más rápida! +{0} pts', delivered: '¡Entrega hecha! +{0} pts',
    prompt: 'Traza una ruta hasta la bandera roja', compare: 'Tu ruta: {0} min · Mínimo: {1} min',
    wait: '1 min por tramo · Paso a nivel: +{0} min',
    help: 'Traza la ruta o toca el siguiente cruce. Llega a la bandera en el menor tiempo posible, contando la espera en el paso a nivel. Usa las flechas para avanzar o retroceder.',
    result: 'Entregas por la ruta más rápida: {0} de 3.'
  },
  nest: {
    help: 'Arrastra para colocar ramas sobre el hueco. Usa las flechas para mover la rama, Q y E para girarla y la barra espaciadora para colocarla.',
    undo: 'Deshacer', drop: 'Soltar huevos ↓', build: 'Pon ramas · {0}/{1}', watch: 'Observa los huevos',
    hint: 'Pon ramas aquí', time: 'Quedan {0} s', result: 'Huevos protegidos durante 3 segundos: {0}/5.'
  },
  frog: {
    '気球': 'Globo', '飛行機': 'Avión', '傘': 'Paraguas', 'たこ': 'Cometa', '土星': 'Saturno', '飛行船': 'Dirigible',
    help: 'Mira qué pasa por encima de la boca del pozo y elige una respuesta.',
    round: 'Ronda {0}/5', points: '{0} pts', prompt: '¿Qué pasó sobre el pozo?',
    correct: '¡Correcto! {0} +{1}', reveal: 'Era… ¡{0}!', time: 'Quedan {0} s', result: 'Aciertos: {0}/5.'
  },
  shrimp: {
    help: 'Déjate llevar por el río para recoger perlas. Agárrate a la orilla para esquivar los remolinos.',
    holdHelp: 'Mantén pulsado para agarrarte a la roca. También puedes mantener pulsada la barra espaciadora.',
    prompt: 'Recoge perlas en la corriente', latched: 'Suelta para volver al río', grab: 'Mantén pulsado para agarrarte',
    catch: '¡Perla recogida!', dodge: '¡Remolino esquivado!', combo: ' (racha)', miss: 'La perla se escapó…', swirl: '¡Te atrapó el remolino!',
    points: '{0} pts', pearls: 'Perlas {0}/9', time: 'Quedan {0} s', holding: 'Agarrado a la roca', drifting: 'Flotando en la corriente',
    result: 'Perlas: {0}/9. Remolinos esquivados: {1}/7.'
  }
};
