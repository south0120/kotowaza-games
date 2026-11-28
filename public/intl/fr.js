export const ui = {
  brand: 'Arcade des proverbes', brandHome: 'Accueil de l’Arcade des proverbes', menu: 'Menu principal',
  home: 'Jeux', book: 'Album des proverbes', rank: 'Classement', language: 'Langue d’affichage',
  tagline: 'Les proverbes du Japon et du monde entier dans ta poche.',
  description: 'Découvre les proverbes du monde entier en jouant. Compare tes scores et collectionne les cartes illustrées.',
  soundOn: 'Son activé', soundOff: 'Son coupé', enableSound: 'Activer le son', disableSound: 'Couper le son',
  all: 'Tous', jp: 'Japon', world: 'Reste du monde', filter: 'Filtrer les jeux',
  featured: 'À la une', carousel: 'Jeux à la une', show: name => 'Afficher « ' + name + ' »',
  play: 'Jouer', how: 'Comment jouer', gameList: 'Choisis un jeu',
  cardCount: (n, total) => n + ' / ' + total + (total > 1 ? ' cartes' : ' carte'),
  gameCount: n => n + (n > 1 ? ' jeux' : ' jeu'),
  bookIntro: 'Termine une partie pour gagner sa carte. Ouvre les cartes pour lire les proverbes dans leur langue d’origine et découvrir leur sens.',
  collected: 'Obtenue', unplayed: 'À découvrir', backToBook: 'Retour à l’album', original: 'Proverbe original',
  meaning: 'Sa signification', example: 'Exemple d’emploi', source: 'Consulter la source', related: 'Un proverbe à rapprocher',
  playNamed: name => 'Jouer à « ' + name + ' »', playThis: 'Jouer à ce jeu', readCard: 'Lire la carte', scoring: 'Calcul du score', keyboard: 'Clavier',
  stage: name => 'Zone de jeu de « ' + name + ' »', loading: 'Chargement…', controls: 'Commandes', loadFailure: 'Impossible de charger le jeu.', retryLoad: 'Réessayer',
  result: 'Ton résultat', newBest: 'Nouveau record personnel !', best: 'Record personnel', again: 'Rejouer', flip: 'Retourner la carte',
  nicknameLabel: 'Nom dans le classement', nickname: 'Pseudo', submitted: 'Score enregistré', submit: 'Enregistrer mon score', rankOfGame: 'Voir le classement du jeu',
  saved: 'Ton score a été enregistré.', saveError: 'L’enregistrement a échoué. Tu peux réessayer.', invalidName: 'Choisis un pseudo de 1 à 12 caractères.',
  rankIntro: 'Compare ton meilleur score à celui des autres joueurs pour chaque jeu.', selectGame: 'Choisir un jeu', allTime: 'Depuis le début', today: 'Aujourd’hui', challenge: 'Tenter le record',
  noScores: 'Aucun score pour le moment. À toi d’ouvrir le classement !', rankError: 'Impossible de charger le classement.',
  points: n => n + (String(n) === '0' || String(n) === '1' ? ' point' : ' points'),
  error: n => 'Écart de ' + n + ' s', place: n => n + (String(n) === '1' ? 'er' : 'e'),
  restart: 'Changer de langue va recommencer la partie. Continuer ?',
};

export const catalog = {
  eye: {
    title: 'Du collyre depuis l’étage', country: 'Japon', genre: 'Jeu de physique', time: 'Environ 30 s',
    hero: 'Un flacon à la fenêtre, un œil en bas.\nOù le vent emportera-t-il la goutte ?',
    how: 'À la souris, déplace le flacon de gauche à droite et clique pour lâcher une goutte. Sur écran tactile, fais glisser le doigt pour viser et lève-le pour lâcher. Le linge qui sèche indique le sens du vent.',
    key: 'Flèches gauche et droite pour viser, Espace pour lâcher une goutte.',
    score: 'Les cinq gouttes comptent. Une goutte en plein centre de l’œil rapporte 100 points.',
    reading: 'Nikai kara megusuri', meaning: 'Employer un moyen détourné et peu efficace pour atteindre son but peut être exaspérant.',
    example: 'Pour savoir quand Mina était libre, on est passés par deux de ses amies. Il aurait été tellement plus simple de lui téléphoner !'
  },
  dog: {
    title: 'Même le chien en balade tombe sur un bâton', country: 'Japon', genre: 'Course en 3D', time: '45 s',
    hero: 'Pars en balade avec un shiba dans la rue commerçante.\nSur quoi vas-tu tomber aujourd’hui ?',
    how: 'Quand un bâton surgit sur ta voie, balaie l’écran ou touche le côté où tu veux aller. Une heureuse surprise peut aussi t’attendre au détour d’une rue.',
    key: 'Flèches gauche et droite pour changer de voie.',
    score: 'Chaque bâton évité rapporte des points. Enchaîne les esquives pour gagner davantage. Les coups de chance offrent un bonus.',
    reading: 'Inu mo arukeba bō ni ataru', meaning: 'En passant à l’action, on s’expose aux ennuis, mais aussi aux bonnes surprises.',
    example: 'Je suis sorti faire un tour et je suis tombé sur un ami que je n’avais pas vu depuis dix ans !'
  },
  fruit: {
    title: 'Trois ans pour les pêches et les châtaignes, huit pour les kakis', country: 'Japon', genre: 'Récolte de précision', time: '60 s',
    hero: 'Sept parcelles, sept surprises.\nObserve les feuilles et cueille chaque fruit à point.',
    how: 'La première graine lance les 60 années du verger. Touche une parcelle libre pour semer. Pêches et châtaignes mûrissent en 3 ans, les kakis en 8. Touche le fruit mûr pour le cueillir, puis sème de nouveau.',
    key: 'Touches 1 à 7 pour semer ou récolter sur la parcelle correspondante.',
    score: 'Additionne tes récoltes sur 60 ans, soit 60 secondes. Plus tu cueilles près du moment idéal, plus tu marques, jusqu’à 100 points par fruit.',
    reading: 'Momo kuri sannen, kaki hachinen', meaning: 'Chaque arbre met un temps différent à porter ses fruits. Il en va de même pour les projets et les apprentissages.',
    example: 'Mon premier pain était tout plat. Je vais continuer à pétrir : on ne devient pas boulanger en un jour.'
  },
  korea: {
    title: 'Le trésor au bout du fil', country: 'Corée du Sud', genre: 'Jeu de tracé', time: '30 s',
    hero: 'Les perles roulent sur l’établi.\nEnfile-les dans l’ordre pour en faire un collier.',
    how: 'Relie les perles de 1 à 5 avec le doigt, ou touche-les une à une dans l’ordre. La première perle enfilée lance les 30 secondes. À toi de terminer les quatre colliers !',
    key: 'Flèches pour choisir une perle, Espace ou Entrée pour l’enfiler.',
    score: 'Chaque perle vaut 100 points. Un collier sans erreur rapporte 50 points de plus. Le maximum est de 2 200 points.',
    reading: 'Guseuri seo marirado kkweeoya bobae. Même trois mesures de perles ne deviennent un trésor qu’une fois enfilées.',
    meaning: 'De bons matériaux ou des talents prennent toute leur valeur lorsqu’on les rassemble et qu’on sait en faire quelque chose.',
    example: 'J’avais une pile de photos en vrac. En les classant, j’en ai fait un carnet de voyage que toute la famille a pu feuilleter.'
  },
  india: {
    title: 'Goutte à goutte, la jarre se remplit', country: 'Inde (hindi)', genre: 'Puzzle de canaux', time: 'Environ 30 s',
    hero: 'Une goutte d’eau et trois jarres en terre.\nOriente les canaux de bambou pour l’amener à bon port.',
    how: 'Repère la jarre marquée. Touche les flèches des canaux pour dévier l’eau à gauche ou à droite, puis appuie sur le bouton pour lâcher une goutte. Guide les neuf gouttes.',
    key: 'Touches 1 à 3 pour orienter les canaux, Espace ou Entrée pour lâcher une goutte.',
    score: 'Une goutte dans la jarre demandée vaut 100 points. Les neuf gouttes peuvent rapporter 900 points.',
    reading: 'Būnd-būnd se ghaṛā bhartā hai. Goutte à goutte, la jarre se remplit.',
    meaning: 'À force de petites contributions ou de petits efforts, on finit par obtenir un résultat important.',
    example: 'En mettant quelques pièces de côté chaque jour, j’ai fini par pouvoir m’offrir le livre dont j’avais envie.'
  },
  germany: {
    title: 'Un matin en or', country: 'Allemagne', genre: 'Puzzle de miroirs', time: 'Jusqu’à 40 s',
    hero: 'Le jour se lève sur les toits.\nOriente les miroirs pour éclairer ce sourire doré !',
    how: 'Touche un miroir numéroté pour changer son orientation. Sur chaque toit, tu as 12 secondes pour renvoyer la lumière vers le visage doré au bord de la grille. Il y a trois toits à éclairer.',
    key: 'Touches 1 à 4 pour faire pivoter les miroirs numérotés.',
    score: 'Éclaire un toit en un minimum de rotations pour gagner 300 points. Chaque rotation superflue en coûte 25, avec un minimum de 100 points par toit éclairé. Maximum : 900 points.',
    reading: 'L’heure matinale a de l’or en bouche.', meaning: 'Se lever tôt et se mettre à l’ouvrage dès le matin présente des avantages.',
    example: 'J’ai fait mon travail ce matin pendant que la maison était calme. J’ai eu tout l’après-midi pour lire.'
  },
  italy: {
    title: 'La fabrique de couronnes', country: 'Italie', genre: 'Jeu de tracé', time: 'Jusqu’à 34 s',
    hero: 'Prends ta poche à douille pour préparer trois couronnes italiennes.\nRejoins les deux bouts et garde le trou au milieu !',
    how: 'Suis les points lumineux dans l’ordre pour déposer la pâte. Tu peux lever le doigt et reprendre au point suivant. Trois formes t’attendent, avec 10 secondes par plaque.',
    key: 'Pour chaque point, appuie sur la flèche indiquée sous la plaque.',
    score: 'Chaque point relié rapporte 10 points et chaque couronne fermée en rapporte 60 de plus. Le maximum pour les trois est de 480 points.',
    reading: 'Tous les gâteaux en couronne ne sortent pas du four avec un trou.',
    meaning: 'Les choses ne se passent pas toujours comme on l’avait espéré.',
    example: 'Après des jours de répétition, j’ai quand même oublié ma réplique. Tout ne se passe pas toujours comme prévu.'
  },
  brazil: {
    title: 'Grain par grain, la poule remplit son jabot', country: 'Brésil (portugais)', genre: 'Collecte', time: '35 s',
    hero: 'Du maïs est éparpillé dans la cour.\nGuide la poule pour qu’elle picore jusqu’au dernier grain.',
    how: 'Balaie dans une des quatre directions ou touche une case voisine pour avancer d’un pas. Contourne les pierres et picore les huit grains pour passer à la cour suivante. Il y a trois cours.',
    key: 'Les flèches déplacent la poule d’une case.',
    score: 'Chaque grain vaut 100 points. Ramasser tous les grains d’une cour en rapporte 100 de plus. Maximum : 2 700 points.',
    reading: 'Grain par grain, la poule remplit son jabot.', meaning: 'Les petits efforts s’additionnent et finissent par mettre un objectif à notre portée.',
    example: 'Chaque semaine, je glissais une pièce dans un bocal. Un jour, j’ai eu de quoi acheter un nouveau livre.'
  },
  usa: {
    title: 'Un point à temps en épargne neuf', country: 'États-Unis (anglais)', genre: 'Couture de précision', time: '9 points de couture',
    hero: 'La couverture se déchire.\nPasse l’aiguille dans les anneaux dorés pour la raccommoder.',
    how: 'Touche l’écran quand la pointe de l’aiguille entre dans l’anneau doré. Tu as un seul essai par accroc, et neuf accrocs à raccommoder.',
    key: 'Espace ou Entrée pour piquer.',
    score: 'Un point au centre vaut 150 points, un point dans la couronne extérieure en vaut 80. Un essai manqué ou hors délai vaut 0. Maximum : 1 350 points.',
    reading: 'Un point de couture fait à temps en épargne neuf.', meaning: 'S’occuper d’un petit problème tout de suite peut éviter une grosse réparation plus tard.',
    example: 'Elle a repris la couture décousue le soir même, avant qu’un grand trou ne se forme dans son manteau.'
  },
  stone: {
    title: 'Trois ans sur une pierre', country: 'Japon', genre: 'Horloge intérieure', time: 'Environ 20 s',
    hero: 'Assieds-toi sur la pierre et regarde passer les saisons.\nTe lèveras-tu au bout de trois ans, jour pour jour ?',
    how: 'Appuie sur le bouton de départ pour t’asseoir et lancer le compteur. Après 1 an et 150 jours, les chiffres pâlissent. Au bout de 2 ans, ils disparaissent. Guette le printemps après le troisième hiver et lève-toi quand tu estimes que les 3 ans sont écoulés.',
    key: 'Espace ou Entrée pour commencer ou te lever.',
    score: 'Les 3 années durent 20 secondes, à compter du moment où tu es assis. Le plus petit écart avec ces 20 secondes remporte la première place.',
    reading: 'Ishi no ue ni mo sannen', meaning: 'En persévérant avec patience malgré les difficultés, on finit par récolter les fruits de ses efforts.',
    example: 'Après m’être exercé tous les matins, j’ai enfin réussi à jouer le morceau d’un bout à l’autre.'
  },
  cooks: {
    title: 'On a déjà mis du sel !', country: 'Anglais', genre: 'Tri des ingrédients', time: 'Environ 30 s',
    hero: 'Que de mains dans cette cuisine !\nÉcarte les ingrédients en trop pour sauver la soupe.',
    how: 'Lis la commande. Touche ou balaie les mains qui apportent un ingrédient en trop. Laisse tomber dans la marmite ceux dont tu as besoin.',
    key: 'Flèche bas pour ajouter, flèche haut ou Espace pour écarter.',
    score: 'Tu marques des points en choisissant les bons ingrédients et en écartant les autres.',
    reading: 'Trop de cuisiniers gâtent la soupe.', meaning: 'Quand trop de personnes veulent s’occuper de la même tâche, elles risquent de se gêner.',
    example: 'Chacun a voulu rectifier l’assaisonnement. Au moment de servir, la soupe était bien trop salée !'
  },
  beans: {
    title: 'Encore un haricot !', country: 'Swahili', genre: 'Dosage de précision', time: 'Environ 20 s',
    hero: 'Remplis la mesure petit à petit.\nN’oublie pas les haricots encore en l’air !',
    how: 'Garde le doigt sur l’écran pour verser les haricots. Lève-le pour arrêter. Ceux qui sont encore en train de tomber comptent aussi.',
    key: 'Maintiens la barre d’espace enfoncée pour verser.',
    score: 'Remplis trois mesures. Plus tu t’approches du niveau indiqué sur chacune, plus tu marques de points.',
    reading: 'Petit à petit, la mesure se remplit.', meaning: 'Une multitude de petits apports finit par former une quantité importante.',
    example: 'J’ai mis une poignée de haricots de côté chaque jour. Aujourd’hui, j’en ai assez pour une marmite entière.'
  },
  boat: {
    title: 'Trop de bateliers, et la barque grimpe à la montagne', country: 'Japon', genre: 'Descente de rivière', time: 'Environ 42 s',
    hero: 'Un batelier indique la rivière, l’autre la montagne.\nC’est toi qui tiens la barre !',
    how: 'À chaque embranchement, touche le côté où tu veux aller. Donne un coup de rame quand le repère atteint la ligne blanche. Sous un pont suspendu, garde le doigt appuyé pour te baisser et relâche une fois l’arrière du bateau passé.',
    key: 'Flèches gauche et droite pour choisir la voie. Espace pour ramer. Maintiens Espace pour te baisser sous les ponts.',
    score: 'Tes choix aux quatre embranchements et le moment de tes manœuvres déterminent le score. Maximum : 3 200 points.',
    reading: 'Sendō ōku shite fune yama ni noboru', meaning: 'Quand trop de personnes donnent des ordres, un projet risque d’aboutir là où personne ne voulait aller.',
    example: 'On devait faire une affiche pour la fête de l’école. Chacun a demandé une modification et on a fini avec un photomaton !'
  },
  brush: {
    title: 'Même le maître peut rater un trait', country: 'Japon', genre: 'Calligraphie', time: 'Environ 30 s',
    hero: 'Le maître a oublié un trait.\nSauras-tu l’ajouter avant que l’encre ne sèche ?',
    how: 'Compare le caractère au modèle, puis trace du doigt le trait manquant.',
    key: 'Flèches pour déplacer le pinceau, Espace pour commencer ou terminer le trait.',
    score: 'Plus ton trait ressemble à celui du modèle, plus il rapporte de points.',
    reading: 'Kōbō ni mo fude no ayamari', meaning: 'Même une personne qui maîtrise parfaitement son art peut se tromper.',
    example: 'Notre professeur de calligraphie a oublié un trait. Même le pinceau d’un maître peut déraper !'
  },
  tails: {
    title: 'La tête cachée, la queue en vue', country: 'Japon', genre: 'Observation', time: 'Environ 30 s',
    hero: 'Ils se croient bien cachés, mais leur queue dépasse.\nReconnais-tu l’animal recherché ?',
    how: 'Les animaux ont caché leur tête. Observe leur queue et tout ce qui dépasse, puis touche l’animal demandé.',
    key: 'Touches 1, 2 ou 3 pour choisir une réponse.',
    score: 'Chaque animal correctement identifié te rapporte des points.',
    reading: 'Atama kakushite shiri kakusazu', meaning: 'On croit parfois avoir dissimulé un défaut alors qu’il reste visible de tous.',
    example: 'Mon petit frère se croit invisible derrière le rideau. D’ici, je vois très bien ses deux pieds.'
  },
  rabbits: {
    title: 'Qui court deux lièvres à la fois n’en prend aucun', country: 'Japon', genre: 'Enclos à tracer', time: '35 s',
    hero: 'Deux lapins et une clôture un peu courte.\nAttends qu’ils se rapprochent d’un bond !',
    how: 'Ta clôture a une longueur limitée. Quand les deux lapins se rapprochent, trace une boucle autour d’eux d’un seul geste. Reviens près du point de départ et lève le doigt dès qu’un trait relie les deux bouts pour fermer la clôture.',
    key: 'Flèches pour déplacer le tracé, Espace pour commencer ou fermer la clôture.',
    score: 'Un lapin enfermé vaut 100 points. Deux lapins dans le même enclos en valent 300.',
    reading: 'Nito o ou mono wa itto o mo ezu', meaning: 'À poursuivre deux objectifs à la fois, on risque de les manquer tous les deux.',
    example: 'J’ai voulu attraper les deux biscuits en même temps et je les ai tous les deux laissés tomber.'
  },
  detour: {
    title: 'Si tu es pressé, fais un détour', country: 'Japon', genre: 'Choix d’itinéraire', time: 'Environ 30 s',
    hero: 'La barrière du passage à niveau descend déjà.\nÀ vélo, quel chemin prendre pour livrer le colis ?',
    how: 'Observe le passage à niveau et les rues alentour, puis trace du doigt ton itinéraire de livraison à vélo.',
    key: 'Flèches pour avancer. Retour arrière pour annuler le dernier pas.',
    score: 'Plus vite le colis arrive à destination par le chemin choisi, plus tu marques de points.',
    reading: 'Isogaba maware', meaning: 'Quand le temps presse, un chemin sûr peut s’avérer plus rapide qu’un raccourci incertain.',
    example: 'J’ai contourné l’avenue embouteillée par une petite rue tranquille et le colis est arrivé à temps.'
  },
  nest: {
    title: 'Petit à petit, l’oiseau fait son nid', country: 'Français', genre: 'Construction de nid', time: 'Environ 25 s',
    hero: 'Une brindille, puis une autre…\nTon nid retiendra-t-il les œufs quand ils rouleront dedans ?',
    how: 'Fais glisser les brindilles pour construire un nid solide. Quand les œufs tomberont, tu sauras si des trous subsistent.',
    key: 'Flèches pour déplacer les branches, Q et E pour les tourner, Espace pour les poser et Entrée pour lâcher les œufs.',
    score: 'Chaque œuf resté stable dans le nid pendant 3 secondes rapporte 200 points.',
    reading: 'Petit à petit, l’oiseau fait son nid.', meaning: 'Avec de la patience et un travail régulier, on parvient peu à peu à son but.',
    example: 'En dessinant une page chaque jour, j’ai fini par remplir tout un livre illustré.'
  },
  frog: {
    title: 'Qu’a vu la grenouille ?', country: 'Chinois', genre: 'Objets mystères', time: 'Environ 25 s',
    hero: 'Au fond du puits, on ne voit qu’un rond de ciel.\nQu’est-ce qui vient de passer ?',
    how: 'Observe le bout de ciel visible du fond du puits. Parmi les trois réponses, choisis l’objet qui a traversé le rond.',
    key: 'Touches 1, 2 ou 3 pour choisir une réponse.',
    score: 'Il y a cinq questions. Une bonne réponse dans les 2 premières secondes vaut 300 points. Ensuite, elle en vaut 200.',
    reading: 'Jǐng dǐ zhī wā. Une grenouille au fond d’un puits.', meaning: 'La grenouille au fond de son puits représente une personne dont l’expérience et la vision du monde sont limitées.',
    example: 'En vivant pour la première fois à l’étranger, j’ai compris à quel point mon univers avait été petit.'
  },
  shrimp: {
    title: 'La crevette qui s’endort est emportée par le courant', country: 'Espagnol', genre: 'Aventure en rivière', time: 'Environ 24 s',
    hero: 'Laisse le courant te porter jusqu’aux perles.\nRéveille-toi avant le prochain tourbillon !',
    how: 'Lève le doigt pour laisser dériver la crevette et ramasser les perles. À l’approche d’un tourbillon, maintiens l’écran appuyé pour t’accrocher au rocher.',
    key: 'Maintiens Espace pour t’accrocher au rocher.',
    score: 'Chaque perle vaut 100 points. Éviter les tourbillons et enchaîner les réussites rapporte aussi des points.',
    reading: 'La crevette qui s’endort est emportée par le courant.', meaning: 'En manquant de vigilance, on risque de laisser passer une occasion.',
    example: 'Je comptais réserver les billets, mais je me suis endormi. À mon réveil, tout était complet.'
  }
};
