export const ui = {
  brand: 'Sprichwort-Arcade', brandHome: 'Startseite der Sprichwort-Arcade', menu: 'Hauptmenü',
  home: 'Spiele', book: 'Sammelalbum', rank: 'Ranglisten', language: 'Anzeigesprache',
  tagline: 'Sprichwörter aus Japan und aller Welt für die Hosentasche.',
  description: 'Spiele Minispiele zu Sprichwörtern aus aller Welt, vergleiche deine Ergebnisse und sammle illustrierte Sprichwortkarten.',
  soundOn: 'Ton an', soundOff: 'Ton aus', enableSound: 'Ton einschalten', disableSound: 'Ton ausschalten',
  all: 'Alle', jp: 'Japan', world: 'Weitere Länder', filter: 'Spiele filtern',
  featured: 'Spieletipp', carousel: 'Spiele im Rampenlicht', show: name => '„' + name + '“ anzeigen',
  play: 'Spielen', how: 'So geht’s', gameList: 'Spiel auswählen',
  cardCount: (n, total) => n + ' von ' + total + (total === 1 ? ' Karte' : ' Karten'), gameCount: n => n + (n === 1 ? ' Spiel' : ' Spiele'),
  bookIntro: 'Spiele eine Runde zu Ende und hol dir die Karte dazu. Auf jeder Karte findest du das Sprichwort im Original und erfährst, was es bedeutet.',
  collected: 'Gesammelt', unplayed: 'Noch nicht gespielt', backToBook: 'Zum Sammelalbum', original: 'Sprichwort im Original',
  meaning: 'Bedeutung', example: 'So wird es verwendet', source: 'Quelle lesen', related: 'Ein ähnliches Sprichwort',
  playNamed: name => '„' + name + '“ spielen', playThis: 'Dieses Spiel spielen', readCard: 'Karte lesen', scoring: 'Wertung', keyboard: 'Tastatur',
  stage: name => 'Spielfeld für „' + name + '“', loading: 'Wird geladen …', controls: 'Steuerung', loadFailure: 'Das Spiel konnte nicht geladen werden.', retryLoad: 'Erneut versuchen',
  result: 'Dein Ergebnis', newBest: 'Neuer persönlicher Rekord!', best: 'Dein Rekord', again: 'Noch mal spielen', flip: 'Karte umdrehen',
  nicknameLabel: 'Name in der Rangliste', nickname: 'Spitzname', submitted: 'Ergebnis eingetragen', submit: 'Ergebnis eintragen', rankOfGame: 'Zur Rangliste dieses Spiels',
  saved: 'Dein Ergebnis wurde gespeichert.', saveError: 'Dein Ergebnis konnte nicht gespeichert werden. Versuch es noch einmal.', invalidName: 'Gib einen Namen mit 1 bis 12 Zeichen ein.',
  rankIntro: 'Vergleiche deinen persönlichen Rekord in jedem Spiel mit den Ergebnissen der anderen.', selectGame: 'Spiel auswählen', allTime: 'Gesamt', today: 'Heute', challenge: 'Rekord angreifen',
  noScores: 'Hier steht noch kein Ergebnis. Trag deins als Erstes ein!', rankError: 'Die Rangliste konnte nicht geladen werden.',
  points: n => n + (String(n) === '1' ? ' Punkt' : ' Punkte'), error: n => n + ' s Abweichung', place: n => 'Platz ' + n,
  restart: 'Wenn du die Sprache wechselst, beginnt diese Runde von vorn. Möchtest du wechseln?',
};

export const catalog = {
  eye: {
    title: 'Augentropfen aus dem ersten Stock', country: 'Japan', genre: 'Physikspiel', time: 'Ca. 30 s',
    hero: 'Oben das Fenster, unten das Auge.\nWohin trägt der Wind deinen Tropfen?',
    how: 'Bewege die Maus nach links oder rechts, um mit dem Fläschchen zu zielen. Klicke, um einen Tropfen fallen zu lassen. Auf dem Handy zielst du durch Ziehen und lässt zum Tropfen los. Die Wäsche auf der Leine zeigt dir die Windrichtung.',
    key: 'Ziele mit den Pfeiltasten nach links und rechts. Lass mit der Leertaste einen Tropfen fallen.',
    score: 'Die Punkte deiner fünf Tropfen werden addiert. Ein Treffer genau in die Mitte des Auges bringt 100 Punkte.',
    reading: 'Nikai kara megusuri', meaning: 'Das sagt man, wenn jemand auf einem umständlichen Weg kaum ans Ziel kommt.',
    example: 'Um herauszufinden, wann Mina Zeit hat, haben wir über drei Ecken nachgefragt. Wir hätten sie einfach anrufen können!'
  },
  dog: {
    title: 'Auch ein Hund trifft unterwegs auf einen Stock', country: 'Japan', genre: '3D-Laufspiel', time: '45 s',
    hero: 'Lauf mit deinem Shiba durch die Einkaufsstraße.\nWas kommt euch heute in die Quere?',
    how: 'Rollt ein Stock in deine Spur, wische nach links oder rechts oder tippe auf die Seite, zu der du wechseln möchtest. Unterwegs kannst du auch Glück haben.',
    key: 'Mit den Pfeiltasten nach links und rechts wechselst du die Spur.',
    score: 'Für jeden Stock, dem du ausweichst, gibt es Punkte. Mehrere in Folge zählen immer mehr. Glücksfunde bringen Extrapunkte.',
    reading: 'Inu mo arukeba bō ni ataru', meaning: 'Wer sich auf den Weg macht, kann Schwierigkeiten begegnen oder unverhofft Glück haben.',
    example: 'Ich wollte nur eine Runde spazieren und bin einem alten Freund begegnet, den ich jahrelang nicht gesehen hatte.'
  },
  fruit: {
    title: 'Drei Jahre für Pfirsich und Kastanie, acht für die Kaki', country: 'Japan', genre: 'Erntespiel', time: '60 s',
    hero: 'Sieben Beete, sieben Überraschungen.\nErnte jede Frucht im richtigen Moment.',
    how: 'Mit dem ersten Samen beginnen deine 60 Jahre im Obstgarten. Tippe auf ein freies Beet zum Säen. Pfirsiche und Kastanien reifen nach 3 Jahren, Kakis nach 8. Tippe auf ein Beet mit reifen Früchten, um zu ernten. Danach kannst du neu säen.',
    key: 'Mit den Tasten 1 bis 7 säst oder erntest du im jeweiligen Beet.',
    score: 'Du hast 60 Jahre, also 60 Sekunden. Je genauer du die Reife triffst, desto mehr Punkte gibt es, bis zu 100 pro Ernte.',
    reading: 'Momo kuri sannen, kaki hachinen', meaning: 'So wie jeder Baum seine eigene Zeit braucht, um Früchte zu tragen, braucht auch jedes Vorhaben seine Zeit.',
    example: 'Mein erstes Brot ist flach geblieben. Ich backe weiter, denn das Handwerk lernt man nicht an einem Tag.'
  },
  korea: {
    title: 'Erst aufgefädelt sind Perlen ein Schatz', country: 'Südkorea', genre: 'Perlen fädeln', time: '30 s',
    hero: 'Bunte Perlen liegen lose auf dem Tisch.\nFädle sie der Reihe nach zu einer Kette auf.',
    how: 'Fahre mit dem Finger von Perle 1 bis Perle 5 oder tippe sie einzeln in dieser Reihenfolge an. Mit der ersten Perle beginnen deine 30 Sekunden. Schaffst du alle vier Ketten?',
    key: 'Wähle eine Perle mit den Pfeiltasten aus und fädle sie mit der Leertaste oder Eingabetaste auf.',
    score: 'Jede Perle bringt 100 Punkte. Für eine fehlerfreie Kette kommen 50 dazu. Insgesamt sind 2.200 Punkte möglich.',
    reading: 'Guseuri seo marirado kkweeoya bobae. Selbst drei Maß Perlen werden erst zum Schatz, wenn man sie auffädelt.',
    meaning: 'Gute Materialien oder Fähigkeiten entfalten ihren Wert, wenn man sie zusammenbringt und etwas daraus macht.',
    example: 'Meine Reisefotos waren über mehrere Ordner verstreut. Erst als ich sie zu einem Album zusammengestellt hatte, konnte die Familie die Reise miterleben.'
  },
  india: {
    title: 'Tropfen für Tropfen füllt sich der Krug', country: 'Indien (Hindi)', genre: 'Wasserlabyrinth', time: 'Ca. 30 s',
    hero: 'Ein Tropfen, drei Tonkrüge.\nStell die Bambusrinnen so, dass das Wasser im richtigen Krug landet.',
    how: 'Suche den markierten Krug. Tippe auf die Pfeile an den Rinnen, um das Wasser nach links oder rechts zu lenken. Gib dann den Tropfen frei. Leite so alle neun Tropfen ans Ziel.',
    key: 'Mit 1, 2 und 3 drehst du die Rinnen. Mit der Leertaste oder Eingabetaste gibst du einen Tropfen frei.',
    score: 'Jeder Tropfen im markierten Krug bringt 100 Punkte. Mit allen neun erreichst du 900 Punkte.',
    reading: 'Būnd-būnd se ghaṛā bhartā hai. Tropfen für Tropfen füllt sich der Krug.',
    meaning: 'Viele kleine Beiträge oder Anstrengungen können mit der Zeit etwas Großes bewirken.',
    example: 'Ich habe jeden Tag etwas Kleingeld beiseitegelegt. Jetzt reicht es für das Buch, das ich mir gewünscht habe.'
  },
  germany: {
    title: 'Morgenstund hat Gold im Mund', country: 'Deutschland', genre: 'Spiegelrätsel', time: 'Bis zu 40 s',
    hero: 'Über den Dächern geht die Sonne auf.\nLenke ihren ersten Strahl auf den goldenen Mund.',
    how: 'Tippe auf die nummerierten Spiegel, um sie zu drehen. Leite den Sonnenstrahl zum goldenen Gesicht am Spielfeldrand. Du hast auf jedem der drei Dächer 12 Sekunden Zeit.',
    key: 'Mit den Tasten 1 bis 4 drehst du den jeweiligen Spiegel.',
    score: 'Für die Lösung mit den wenigsten Drehungen gibt es 300 Punkte. Jede zusätzliche Drehung kostet 25 Punkte. Ein gelöstes Dach bringt mindestens 100 Punkte. Insgesamt sind 900 möglich.',
    reading: 'Mit „Morgenstund“ ist die frühe Morgenstunde gemeint.',
    meaning: 'Wer früh aufsteht und mit der Arbeit anfängt, kann die ruhigen Morgenstunden gut nutzen.',
    example: 'Heute früh war das Haus noch still. Ich habe meine Arbeit erledigt und hatte den ganzen Nachmittag zum Lesen.'
  },
  italy: {
    title: 'Die Kringelbäckerei', country: 'Italien', genre: 'Formen nachzeichnen', time: 'Bis zu 34 s',
    hero: 'Nimm den Spritzbeutel und forme drei italienische Kringel.\nTreffen sich die Enden, bleibt in der Mitte ein Loch.',
    how: 'Führe den Teig der Reihe nach über die leuchtenden Punkte. Du kannst den Finger absetzen und am nächsten Punkt weitermachen. Es gibt drei Formen und 10 Sekunden pro Blech.',
    key: 'Drücke für jeden Punkt die Pfeiltaste, die unter dem Blech angezeigt wird.',
    score: 'Jeder getroffene Punkt zählt 10 Punkte, jeder geschlossene Kringel weitere 60. Zusammen sind 480 Punkte möglich.',
    reading: 'Nicht alle Kringel gelingen mit einem Loch.', meaning: 'Auch bei guter Vorbereitung gelingt nicht immer alles wie geplant.',
    example: 'Wir haben tagelang für das Theaterstück geprobt, und dann habe ich ausgerechnet meinen ersten Satz vergessen.'
  },
  brazil: {
    title: 'Korn für Korn füllt das Huhn den Kropf', country: 'Brasilien (Portugiesisch)', genre: 'Sammelspiel', time: '35 s',
    hero: 'Im Hof liegen goldgelbe Maiskörner verstreut.\nZeig dem Huhn den Weg bis zum letzten Korn.',
    how: 'Wische in eine der vier Richtungen oder tippe ein benachbartes Feld an, um einen Schritt zu gehen. Laufe um die Steine herum und picke alle acht Körner auf. Danach geht es in den nächsten von drei Höfen.',
    key: 'Mit jeder Pfeiltaste gehst du ein Feld in die entsprechende Richtung.',
    score: 'Jedes Korn bringt 100 Punkte. Sammelst du alle Körner eines Hofs ein, gibt es noch einmal 100. Insgesamt sind 2.700 Punkte möglich.',
    reading: 'Korn für Korn füllt das Huhn seinen Kropf.', meaning: 'Viele kleine Schritte bringen dich mit der Zeit an dein Ziel.',
    example: 'Jede Woche habe ich eine Münze ins Sparglas gelegt. Irgendwann war genug für ein neues Buch darin.'
  },
  usa: {
    title: 'Ein Stich zur rechten Zeit erspart neun weitere', country: 'USA (Englisch)', genre: 'Nähen nach Augenmaß', time: '9 Stiche',
    hero: 'Die Steppdecke hat Risse.\nFühre die Nadel durch jeden goldenen Ring und flicke den Stoff.',
    how: 'Tippe auf den Bildschirm, sobald die Nadelspitze über dem goldenen Ring liegt. Für jeden der neun Risse hast du einen einzigen Stich.',
    key: 'Setze den Stich mit der Leertaste oder Eingabetaste.',
    score: 'Ein Stich ins Zentrum bringt 150 Punkte, der äußere Ring 80. Ein Fehlstich oder ein abgelaufenes Zeitfenster zählt 0. Maximal sind 1.350 Punkte möglich.',
    reading: 'Ein Stich zur rechten Zeit erspart neun weitere.', meaning: 'Wer ein kleines Problem gleich behebt, erspart sich später viel Arbeit.',
    example: 'Sie hat die lose Naht noch am selben Abend geflickt, bevor daraus ein großes Loch im Mantel werden konnte.'
  },
  stone: {
    title: 'Drei Jahre auf einem Stein', country: 'Japan', genre: 'Zeitgefühl', time: 'Ca. 20 s',
    hero: 'Nimm auf dem Stein Platz und schau den Jahreszeiten zu.\nStehst du nach genau drei Jahren auf?',
    how: 'Tippe auf „Start“. Die Zeit läuft, sobald du auf dem Stein sitzt. Nach einem Jahr und 150 Tagen beginnt die Anzeige zu verblassen, nach zwei Jahren verschwindet sie. Steh auf, wenn nach dem dritten Winter der Frühling beginnt.',
    key: 'Mit der Leertaste oder Eingabetaste setzt du dich hin oder stehst auf.',
    score: 'Drei Jahre auf dem Stein dauern genau 20 Sekunden. Je kleiner deine zeitliche Abweichung, desto besser dein Platz in der Rangliste. Perfekt sind 0,00 Sekunden Abweichung.',
    reading: 'Ishi no ue ni mo sannen', meaning: 'Auch bei einer schwierigen Aufgabe können sich Geduld und Ausdauer am Ende auszahlen.',
    example: 'Ich habe jeden Morgen geübt. Heute konnte ich das Stück zum ersten Mal von Anfang bis Ende spielen.'
  },
  cooks: {
    title: 'Da ist schon Salz drin!', country: 'Englisch', genre: 'Zutaten sortieren', time: 'Ca. 30 s',
    hero: 'Zu viele Hände rühren in der Suppe.\nWelche Zutaten fehlen wirklich noch?',
    how: 'Lies die Bestellung. Tippe die Hände mit überzähligen Zutaten an oder wische sie weg. Lass die benötigten Zutaten in den Topf fallen.',
    key: 'Pfeil nach unten zum Hinzufügen, Pfeil nach oben oder Leertaste zum Überspringen.',
    score: 'Du punktest, wenn du die benötigten Zutaten erkennst und alles Überzählige weglässt.',
    reading: 'Viele Köche verderben den Brei.', meaning: 'Wenn zu viele Leute gleichzeitig dieselbe Aufgabe übernehmen, können sie sich gegenseitig im Weg stehen.',
    example: 'Alle wollten die Suppe noch ein bisschen abschmecken. Als wir sie servierten, war sie völlig versalzen.'
  },
  beans: {
    title: 'Noch eine Bohne!', country: 'Swahili', genre: 'Genau dosieren', time: 'Ca. 20 s',
    hero: 'Lass die Bohnen Stück für Stück in den Becher fallen.\nDenk auch an die, die noch in der Luft sind!',
    how: 'Halte den Bildschirm gedrückt, um Bohnen einzufüllen. Lass los, um zu stoppen. Alle Bohnen, die dann noch fallen, zählen mit.',
    key: 'Halte die Leertaste zum Eingießen gedrückt und lass sie zum Stoppen los.',
    score: 'Fülle drei Becher. Je näher du der markierten Menge kommst, desto mehr Punkte bekommst du.',
    reading: 'Nach und nach füllt sich das Maßgefäß.', meaning: 'Auch kleine Beiträge können sich zu einer beachtlichen Menge summieren.',
    example: 'Jeden Tag habe ich eine Handvoll Bohnen zurückgelegt. Jetzt reichen sie für einen ganzen Topf.'
  },
  boat: {
    title: 'Zu viele Steuerleute bringen das Boot auf den Berg', country: 'Japan', genre: 'Flussfahrt', time: 'Ca. 42 s',
    hero: 'Einer zeigt flussabwärts, einer zum Berg.\nHeute hast du das Ruder in der Hand!',
    how: 'Tippe an jeder Gabelung auf deine Wunschrichtung. Rudere, wenn die Markierung die weiße Linie erreicht. Halte vor einer Hängebrücke gedrückt, um dich zu ducken. Lass los, wenn auch das Heck hindurch ist.',
    key: 'Wähle mit den Pfeiltasten links oder rechts. Drücke die Leertaste zum Rudern. Halte sie an Brücken gedrückt, um dich zu ducken.',
    score: 'An vier Gabelungen zählen deine Routenwahl und dein Timing beim Rudern. Erreichbar sind 3.200 Punkte.',
    reading: 'Sendō ōku shite fune yama ni noboru', meaning: 'Wenn zu viele Leute die Richtung vorgeben, landet man womöglich dort, wo niemand hinwollte.',
    example: 'Für das Schulfest wollten wir ein Plakat gestalten. Alle hatten neue Vorschläge, und am Ende bauten wir eine Fotokabine.'
  },
  brush: {
    title: 'Auch dem Meister verrutscht der Pinsel', country: 'Japan', genre: 'Striche nachzeichnen', time: 'Ca. 30 s',
    hero: 'Dem Kalligrafiemeister fehlt ein Strich.\nErgänze ihn, bevor die Tusche trocknet!',
    how: 'Vergleiche das Schriftzeichen mit der Vorlage. Zeichne mit dem Finger den Strich ein, den der Meister vergessen hat.',
    key: 'Bewege den Pinsel mit den Pfeiltasten. Mit der Leertaste setzt du ihn auf oder hebst ihn ab.',
    score: 'Je genauer dein Strich zur Vorlage passt, desto mehr Punkte erhältst du.',
    reading: 'Kōbō ni mo fude no ayamari', meaning: 'Selbst wer sein Handwerk meisterhaft beherrscht, kann sich einmal irren.',
    example: 'Unser Kalligrafielehrer hat einen Strich vergessen. Auch dem Meister verrutscht mal der Pinsel!'
  },
  tails: {
    title: 'Kopf versteckt, Schwanz entdeckt', country: 'Japan', genre: 'Suchspiel', time: 'Ca. 30 s',
    hero: 'Die Tiere haben sich versteckt.\nWen verrät die Schwanzspitze?',
    how: 'Von den Tieren siehst du nur den Schwanz oder das Hinterteil. Schau genau hin und tippe das gesuchte Tier an.',
    key: 'Wähle mit 1, 2 oder 3 eine Antwort.',
    score: 'Jedes richtig erkannte Tier bringt Punkte.',
    reading: 'Atama kakushite shiri kakusazu', meaning: 'Manchmal glaubt man, etwas gut verborgen zu haben, obwohl es für alle anderen noch deutlich zu sehen ist.',
    example: 'Mein kleiner Bruder versteckt sich hinter dem Vorhang. Seine Füße schauen unten heraus.'
  },
  rabbits: {
    title: 'Wer zwei Hasen jagt, fängt keinen', country: 'Japan', genre: 'Zäune zeichnen', time: '35 s',
    hero: 'Zwei flinke Hasen, ein kurzer Zaun.\nWarte, bis sie nah beieinander sind!',
    how: 'Dein Zaun ist nur begrenzt lang. Warte, bis die beiden Hasen dicht beieinander sind, und umrunde sie in einem Zug. Kehre in die Nähe des Startpunkts zurück. Sobald eine Hilfslinie die beiden Enden verbindet, hebe den Finger, um den Zaun zu schließen.',
    key: 'Bewege dich mit den Pfeiltasten. Mit der Leertaste beginnst und beendest du den Zaun.',
    score: 'Ein Hase im Zaun bringt 100 Punkte. Fängst du beide im selben Zaun, bekommst du 300.',
    reading: 'Nito o ou mono wa itto o mo ezu', meaning: 'Wer zwei Ziele zugleich verfolgt, riskiert, am Ende keines von beiden zu erreichen.',
    example: 'Ich wollte beide Kekse gleichzeitig greifen. Dabei sind mir beide auf den Boden gefallen.'
  },
  detour: {
    title: 'Wer es eilig hat, geht den Umweg', country: 'Japan', genre: 'Routenplanung', time: 'Ca. 30 s',
    hero: 'Am Bahnübergang senkt sich die Schranke.\nAuf welchem Weg kommt dein Paket rechtzeitig an?',
    how: 'Achte auf den Bahnübergang und die Seitenstraßen. Zeichne mit dem Finger die Route für deine Fahrradlieferung.',
    key: 'Wähle deinen Weg mit den Pfeiltasten. Die Rücktaste nimmt den letzten Schritt zurück.',
    score: 'Je schneller das Paket auf deiner Route ankommt, desto mehr Punkte gibt es.',
    reading: 'Isogaba maware', meaning: 'Gerade wenn es eilt, kommt man auf einem sicheren und verlässlichen Weg manchmal schneller an.',
    example: 'Auf der Hauptstraße staute es sich. Über eine ruhige Seitenstraße war ich trotzdem pünktlich zur Auslieferung da.'
  },
  nest: {
    title: 'Jetzt kommen die Eier!', country: 'Französisch', genre: 'Nestbau', time: 'Ca. 25 s',
    hero: 'Baue Zweig für Zweig ein Nest.\nHält es, wenn die Eier hineinrollen?',
    how: 'Ziehe die Zweige an ihren Platz und baue ein stabiles Nest. Wenn die Eier hineinrollen, zeigt sich, ob du eine Lücke gelassen hast.',
    key: 'Pfeiltasten zum Bewegen, Q und E zum Drehen, Leertaste zum Ablegen. Mit der Eingabetaste lässt du die Eier los.',
    score: 'Für jedes Ei, das 3 Sekunden im Nest bleibt, bekommst du 200 Punkte.',
    reading: 'Nach und nach baut der Vogel sein Nest.', meaning: 'Mit Geduld und stetiger Arbeit kommt man Schritt für Schritt ans Ziel.',
    example: 'Jeden Tag habe ich eine Seite gezeichnet. Jetzt ist daraus ein ganzes Bilderbuch geworden.'
  },
  frog: {
    title: 'Was hat der Frosch gesehen?', country: 'Chinesisch', genre: 'Schattenraten', time: 'Ca. 25 s',
    hero: 'Vom Brunnenboden aus ist nur ein Stück Himmel zu sehen.\nWas ist da gerade vorbeigezogen?',
    how: 'Schau durch die runde Brunnenöffnung in den Himmel. Tippe von den drei Bildern dasjenige an, dessen Form du gerade gesehen hast.',
    key: 'Wähle mit 1, 2 oder 3 eine Antwort.',
    score: 'Es gibt fünf Fragen. Eine richtige Antwort in den ersten 2 Sekunden bringt 300 Punkte, danach 200.',
    reading: 'Jǐng dǐ zhī wā. Ein Frosch auf dem Grund eines Brunnens.', meaning: 'Wer von der Welt nur wenig gesehen hat, kann den kleinen Ausschnitt, den er kennt, leicht für das Ganze halten.',
    example: 'Als ich zum ersten Mal im Ausland lebte, merkte ich, wie klein meine Welt bis dahin gewesen war.'
  },
  shrimp: {
    title: 'Wer als Garnele schläft, treibt mit dem Strom', country: 'Spanisch', genre: 'Flussabenteuer', time: 'Ca. 24 s',
    hero: 'Lass dich von der Strömung zu den Perlen tragen.\nWach auf, bevor dich der Strudel erwischt!',
    how: 'Lass den Finger los, damit die Garnele mit der Strömung zu den Perlen treibt. Nähert sich ein Strudel, halte den Bildschirm gedrückt, um dich am Felsen festzuhalten.',
    key: 'Halte die Leertaste gedrückt, um dich am Felsen festzuhalten.',
    score: 'Jede Perle bringt 100 Punkte. Auch für umgangene Strudel und mehrere Erfolge hintereinander gibt es Punkte.',
    reading: 'Eine Garnele, die schläft, wird von der Strömung mitgerissen.', meaning: 'Wer einen Moment nicht aufpasst, kann eine Gelegenheit verpassen.',
    example: 'Ich wollte noch die Karten buchen, bin aber eingenickt. Als ich aufwachte, waren alle ausverkauft.'
  }
};
