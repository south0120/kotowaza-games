export const ui = {
  brand: 'Fliperama dos Provérbios', brandHome: 'Início do Fliperama dos Provérbios', menu: 'Menu principal',
  home: 'Jogos', book: 'Álbum de provérbios', rank: 'Classificação', language: 'Idioma de exibição',
  tagline: 'Provérbios do Japão e do mundo na palma da mão.',
  description: 'Jogue minigames inspirados em provérbios de vários países. Compare pontuações e colecione cartas ilustradas.',
  soundOn: 'Som ligado', soundOff: 'Som desligado', enableSound: 'Ligar o som', disableSound: 'Desligar o som',
  all: 'Todos', jp: 'Japão', world: 'Pelo mundo', filter: 'Filtrar jogos',
  featured: 'Destaque', carousel: 'Jogos em destaque', show: name => 'Mostrar “' + name + '”',
  play: 'Jogar', how: 'Como jogar', gameList: 'Escolha um jogo', cardCount: (n, total) => n + ' de ' + total + (total === 1 ? ' carta' : ' cartas'),
  gameCount: n => n + (n === 1 ? ' jogo' : ' jogos'),
  bookIntro: 'Termine uma partida para ganhar a carta do jogo. Abra uma carta para ler o provérbio no idioma original e descobrir o que ele quer dizer.',
  collected: 'Na coleção', unplayed: 'Ainda não jogou', backToBook: 'Voltar ao álbum', original: 'Provérbio original',
  meaning: 'O que significa', example: 'Quando usar', source: 'Consultar a fonte', related: 'Um provérbio parecido',
  playNamed: name => 'Jogar “' + name + '”', playThis: 'Jogar agora', readCard: 'Ler o provérbio', scoring: 'Pontuação', keyboard: 'Teclado',
  stage: name => 'Área do jogo “' + name + '”', loading: 'Carregando…', controls: 'Controles', loadFailure: 'Não foi possível carregar o jogo.', retryLoad: 'Tentar de novo',
  result: 'Seu resultado', newBest: 'Novo recorde pessoal!', best: 'Recorde pessoal', again: 'Jogar de novo', flip: 'Virar a carta',
  nicknameLabel: 'Nome na classificação', nickname: 'Apelido', submitted: 'Pontuação registrada', submit: 'Registrar pontuação', rankOfGame: 'Ver a classificação deste jogo',
  saved: 'Sua pontuação foi registrada.', saveError: 'Não foi possível registrar sua pontuação. Tente de novo.', invalidName: 'Digite um nome de 1 a 12 caracteres.',
  rankIntro: 'Compare seu melhor resultado com o de outros jogadores em cada jogo.', selectGame: 'Escolher jogo', allTime: 'Geral', today: 'Hoje', challenge: 'Tentar bater o recorde',
  noScores: 'Ainda não há pontuações. A sua pode ser a primeira!', rankError: 'Não foi possível carregar a classificação.',
  points: n => n + (String(n) === '1' ? ' ponto' : ' pontos'), error: n => 'Diferença de ' + n + ' s', place: n => n + 'º',
  restart: 'Mudar o idioma vai reiniciar esta partida. Quer continuar?',
};

export const catalog = {
  eye: {
    title: 'Colírio do andar de cima', country: 'Japão', genre: 'Jogo de física', time: 'Cerca de 30 s',
    hero: 'Lá em cima, uma janela. Lá embaixo, um olho.\nVeja de onde vem o vento e solte a gota!',
    how: 'No computador, mova o mouse para os lados para mirar com o frasco e clique para soltar uma gota. No celular, arraste o dedo para mirar e levante-o para soltar. A roupa no varal indica a direção do vento.',
    key: 'Setas para a esquerda e para a direita para mirar. Espaço para soltar a gota.',
    score: 'Vale a soma das cinco gotas. Acertar o centro do olho rende 100 pontos por gota.',
    reading: 'Nikai kara megusuri', meaning: 'Tentar resolver algo de forma indireta e pouco eficaz pode ser frustrante.',
    example: 'Perguntei a três pessoas quando a Mina estaria livre. Não teria sido mais fácil perguntar à própria Mina?'
  },
  dog: {
    title: 'Até o cão que sai a passeio esbarra num pau', country: 'Japão', genre: 'Corrida em 3D', time: '45 s',
    hero: 'Corra pela rua das lojas com um cão da raça shiba.\nO que será que vem pela frente?',
    how: 'Quando um galho aparecer na sua faixa, deslize o dedo para o lado ou toque no lado para o qual quer ir. Pelo caminho, você também pode ter uma bela surpresa.',
    key: 'Setas para a esquerda e para a direita para trocar de faixa.',
    score: 'Ganhe pontos ao desviar dos galhos. Desvios seguidos valem mais, e um golpe de sorte rende pontos extras.',
    reading: 'Inu mo arukeba bō ni ataru', meaning: 'Quando saímos pelo mundo, podemos tanto encontrar um problema quanto dar sorte sem esperar.',
    example: 'Saí para caminhar e dei de cara com um velho amigo. Quem diria que íamos nos encontrar hoje!'
  },
  fruit: {
    title: 'Três anos para pêssegos e castanhas, oito para caquis', country: 'Japão', genre: 'Colheita no ponto', time: '60 s',
    hero: 'Sete canteiros. O que será que vai nascer?\nObserve as folhas e colha cada fruto no ponto.',
    how: 'Ao plantar a primeira semente, começam os seus 60 anos. Toque na terra livre para plantar. Pêssegos e castanhas levam 3 anos para amadurecer, e caquis levam 8. Toque no canteiro com frutos maduros para colher e plante de novo.',
    key: 'Teclas de 1 a 7 para plantar ou colher em cada canteiro.',
    score: 'Somam-se as colheitas dos 60 anos (60 segundos). Quanto mais perto do ponto ideal, mais você ganha, até 100 pontos por colheita.',
    reading: 'Momo kuri sannen, kaki hachinen', meaning: 'Assim como cada árvore leva um tempo para dar frutos, cada projeto tem seu próprio ritmo.',
    example: 'Meu primeiro pão não cresceu. Vou continuar fazendo pão, porque aprender leva tempo.'
  },
  korea: {
    title: 'As contas viram tesouro quando vão para o fio', country: 'Coreia do Sul', genre: 'Traçado', time: '30 s',
    hero: 'As contas rolam soltas na bancada.\nPasse o fio por elas, na ordem, para fazer um colar.',
    how: 'Deslize o dedo pelas contas de 1 a 5 ou toque em cada uma nessa ordem. Ao passar o fio pela primeira conta, começam os 30 segundos. Faça quatro colares!',
    key: 'Use as setas para escolher uma conta. Aperte espaço ou Enter para passar o fio.',
    score: 'Cada conta vale 100 pontos. Um colar feito sem erros rende mais 50. A pontuação máxima é de 2.200 pontos.',
    reading: 'Guseuri seo marirado kkweeoya bobae. Até três medidas de contas precisam de um fio para virar tesouro.',
    meaning: 'Bons materiais e talentos ganham valor quando alguém sabe reuni-los e fazer bom uso deles.',
    example: 'As fotos que eu vinha juntando viraram um álbum de viagem que toda a família pôde apreciar.'
  },
  india: {
    title: 'Gota a gota, o pote se enche', country: 'Índia (híndi)', genre: 'Quebra-cabeça de água', time: 'Cerca de 30 s',
    hero: 'Uma gota e três potes de barro.\nVire as canaletas de bambu e leve a água até o pote certo.',
    how: 'Veja qual pote está marcado. Toque nas setas das canaletas para desviá-las para a esquerda ou a direita. Depois, aperte o botão para soltar uma gota. Guie as nove gotas!',
    key: 'As teclas 1, 2 e 3 viram as canaletas. Espaço ou Enter solta uma gota.',
    score: 'Cada gota que chega ao pote marcado vale 100 pontos. As nove gotas podem render 900 pontos.',
    reading: 'Būnd-būnd se ghaṛā bhartā hai. Gota a gota, o pote se enche.',
    meaning: 'Pequenas contribuições ou esforços se acumulam até produzir um grande resultado.',
    example: 'Guardei algumas moedas a cada dia e consegui comprar o livro que eu queria.'
  },
  germany: {
    title: 'Manhã de ouro', country: 'Alemanha', genre: 'Quebra-cabeça de espelhos', time: 'Até 40 s',
    hero: 'Amanhece sobre os telhados.\nVire os espelhos para iluminar aquele sorriso dourado!',
    how: 'Toque em um espelho numerado para mudar seu ângulo. Em até 12 segundos, leve a luz do sol até o rosto dourado fora do tabuleiro. Ilumine três telhados.',
    key: 'Use as teclas de 1 a 4 para girar os espelhos numerados.',
    score: 'Iluminar um telhado com o mínimo de giros vale 300 pontos. Cada giro a mais desconta 25, até o mínimo de 100 por telhado resolvido. O máximo nos três é de 900 pontos.',
    reading: 'A manhã tem ouro na boca.', meaning: 'Acordar cedo e aproveitar logo o começo do dia pode trazer vantagens.',
    example: 'Fiz meu trabalho enquanto a casa ainda estava quieta e fiquei com a tarde inteira livre para ler.'
  },
  italy: {
    title: 'A confeitaria das rosquinhas', country: 'Itália', genre: 'Desenho com o dedo', time: 'Até 34 s',
    hero: 'Pegue o saco de confeitar e faça três rosquinhas italianas.\nJunte as pontas para fechar cada uma!',
    how: 'Siga os pontos luminosos na ordem para traçar a massa. Se levantar o dedo, pode continuar do próximo ponto. Faça três formatos diferentes, com 10 segundos por assadeira.',
    key: 'Em cada ponto, aperte a tecla de seta indicada abaixo da assadeira.',
    score: 'Você ganha 10 pontos por marca alcançada e mais 60 ao fechar a rosquinha. O máximo pelas três é de 480 pontos.',
    reading: 'Nem toda rosquinha sai com furo.', meaning: 'As coisas nem sempre saem como esperamos.',
    example: 'Ensaiamos por vários dias e, mesmo assim, esqueci uma fala. Nem tudo sai conforme o planejado.'
  },
  brazil: {
    title: 'De grão em grão, a galinha enche o papo', country: 'Brasil (português)', genre: 'Caça aos grãos', time: '35 s',
    hero: 'Tem milho dourado espalhado pelo terreiro. Guie a galinha para ela bicar até o último grão.',
    how: 'Deslize o dedo para cima, para baixo ou para os lados. Você também pode tocar em uma casa vizinha para andar um passo. Contorne as pedras e bique os oito grãos de milho para chegar ao próximo terreiro. São três ao todo.',
    key: 'Use as setas para andar uma casa por vez.',
    score: 'Cada grão rende 100 pontos. Limpar um terreiro rende mais 100. A pontuação máxima é de 2.700 pontos.',
    reading: 'De grão em grão, a galinha enche o papo.', meaning: 'Somando pequenos esforços, aos poucos chegamos ao nosso objetivo.',
    example: 'Toda semana eu colocava uma moeda no cofrinho. Quando vi, já dava para comprar um livro novo.'
  },
  usa: {
    title: 'Um ponto a tempo poupa nove', country: 'Estados Unidos (inglês)', genre: 'Costura de precisão', time: '9 pontos de costura',
    hero: 'A colcha está descosturada. Acerte cada aro dourado com a ponta da agulha para remendá-la.',
    how: 'Toque em qualquer parte da tela quando a ponta da agulha estiver alinhada com o aro dourado. Você só pode dar um ponto por rasgo e há nove rasgos para remendar.',
    key: 'Aperte espaço ou Enter para dar um ponto.',
    score: 'Acertar o centro vale 150 pontos, e a área externa do aro vale 80. Errar ou deixar o tempo acabar vale 0. O máximo é de 1.350 pontos.',
    reading: 'Um ponto a tempo poupa nove.', meaning: 'Resolver um problema enquanto ele ainda é pequeno pode poupar muito trabalho depois.',
    example: 'Ela consertou a costura solta naquela noite, antes que se abrisse um buraco grande no casaco.'
  },
  stone: {
    title: 'Três anos sobre uma pedra', country: 'Japão', genre: 'Estimativa de tempo', time: '20 s',
    hero: 'Sente-se na pedra e veja as estações passarem.\nSerá que você se levanta quando der três anos certinhos?',
    how: 'Aperte o botão de início. A contagem começa assim que você termina de se sentar. Com 1 ano e 150 dias, o contador começa a sumir e, aos 2 anos, desaparece. Observe o fim do terceiro inverno: quando chegar a primavera, levante-se para completar os 3 anos.',
    key: 'Espaço ou Enter para começar ou se levantar.',
    score: 'Os 3 anos (1.095 dias) duram 20 segundos a partir do momento em que você já está sentado. Quanto menor a diferença para esse tempo, melhor a sua posição. O melhor resultado é uma diferença de 0 segundo.',
    reading: 'Ishi no ue ni mo sannen', meaning: 'Persistir com paciência diante de uma dificuldade pode acabar dando resultado.',
    example: 'Depois de praticar todas as manhãs, finalmente toquei a música inteira, do começo ao fim.'
  },
  cooks: {
    title: 'Já colocamos sal!', country: 'Inglês', genre: 'Seleção de ingredientes', time: 'Cerca de 30 s',
    hero: 'Tem gente demais na cozinha!\nAfaste os ingredientes que sobram para salvar a sopa.',
    how: 'Leia o pedido. Toque nas mãos que trazem ingredientes desnecessários ou deslize o dedo para afastá-las. Deixe os ingredientes certos caírem na panela.',
    key: 'Seta para baixo para acrescentar. Seta para cima ou espaço para afastar.',
    score: 'Você ganha pontos quando identifica os ingredientes que o pedido exige e os que estão sobrando.',
    reading: 'Com cozinheiros demais, o caldo desanda.', meaning: 'Quando muita gente tenta fazer o mesmo trabalho ao mesmo tempo, uma pessoa pode acabar atrapalhando a outra.',
    example: 'Todo mundo achou que a sopa precisava de tempero. Na hora de servir, estava salgada demais.'
  },
  beans: {
    title: 'Só mais um feijão!', country: 'Suaíli', genre: 'Medida de precisão', time: 'Cerca de 20 s',
    hero: 'Encha a medida com feijão aos poucos.\nLembre de contar os grãos que ainda estão no ar!',
    how: 'Mantenha o dedo na tela para despejar o feijão. Levante-o para parar. Os grãos que ainda estão caindo também contam.',
    key: 'Segure a barra de espaço para despejar o feijão.',
    score: 'Encha três copos. Em cada um, os pontos dependem de quão perto os grãos chegam da marca.',
    reading: 'Pouco a pouco se enche a medida.', meaning: 'Muitas pequenas contribuições acabam somando uma quantidade significativa.',
    example: 'Separei um punhado de feijão por dia. Agora já tenho o suficiente para uma panela inteira.'
  },
  boat: {
    title: 'Com barqueiros demais, o barco sobe o morro', country: 'Japão', genre: 'Aventura no rio', time: 'Cerca de 42 s',
    hero: 'Um barqueiro aponta rio abaixo. Outro, morro acima.\nHoje é você quem está no leme!',
    how: 'Quando o rio se dividir, toque no lado pelo qual quer seguir. Reme quando a marca chegar à linha branca. Na ponte suspensa, mantenha o dedo na tela para se abaixar e só solte depois que a popa passar.',
    key: 'Setas para a esquerda e a direita para escolher o caminho. Espaço para remar. Segure a barra de espaço para se abaixar sob as pontes.',
    score: 'Suas escolhas nas quatro bifurcações e o momento de cada remada determinam a pontuação. O máximo é de 3.200 pontos.',
    reading: 'Sendō ōku shite fune yama ni noboru', meaning: 'Quando muita gente dá ordens, um projeto pode acabar num rumo que ninguém pretendia seguir.',
    example: 'A ideia era fazer um cartaz para a festa da escola. Cada um pediu uma mudança e acabamos montando uma cabine de fotos.'
  },
  brush: {
    title: 'Até o pincel do mestre pode falhar', country: 'Japão', genre: 'Desenho em um traço', time: 'Cerca de 30 s',
    hero: 'O mestre de caligrafia esqueceu um traço.\nVocê consegue completá-lo antes que a tinta seque?',
    how: 'Compare o caractere com o modelo e desenhe com o dedo o traço que o mestre esqueceu.',
    key: 'Setas para mover o pincel. Espaço para começar ou terminar o traço.',
    score: 'Quanto mais parecido o seu traço ficar com o do modelo, mais pontos você ganha.',
    reading: 'Kōbō ni mo fude no ayamari', meaning: 'Até quem domina um ofício pode cometer um erro.',
    example: 'Nosso professor de caligrafia esqueceu um traço. Até o pincel do mestre pode falhar!'
  },
  tails: {
    title: 'Esconde a cabeça, mas deixa a cauda de fora', country: 'Japão', genre: 'Busca na imagem', time: 'Cerca de 30 s',
    hero: 'Todo mundo se escondeu, mas as caudas ficaram de fora!\nVocê consegue identificar o bicho certo?',
    how: 'Os bichos esconderam a cabeça. Observe as caudas e o que ficou de fora, e toque no animal pedido.',
    key: 'Aperte 1, 2 ou 3 para escolher uma resposta.',
    score: 'Ganhe pontos por cada animal que identificar corretamente.',
    reading: 'Atama kakushite shiri kakusazu', meaning: 'Às vezes alguém pensa que escondeu uma falha que continua à vista de todos.',
    example: 'Meu irmãozinho acha que está escondido atrás da cortina, mas estou vendo os dois pés dele.'
  },
  rabbits: {
    title: 'Quem persegue duas lebres não pega nenhuma', country: 'Japão', genre: 'Cerca de um só traço', time: '35 s',
    hero: 'Dois coelhos, uma cerca curta.\nEspere o momento em que eles pulam para perto um do outro!',
    how: 'A cerca tem comprimento limitado. Quando os coelhos se aproximarem, dê uma volta ao redor dos dois com um só traço. Volte para perto do ponto de partida e, quando aparecer uma linha ligando as pontas, levante o dedo para fechar a cerca.',
    key: 'Setas para mover o cursor. Espaço para começar ou terminar a cerca.',
    score: 'Cercar um coelho vale 100 pontos. Se pegar os dois na mesma cerca, você ganha 300.',
    reading: 'Nito o ou mono wa itto o mo ezu', meaning: 'Tentar conseguir duas coisas ao mesmo tempo pode fazer você perder as duas.',
    example: 'Fui pegar os dois biscoitos de uma vez e acabei derrubando os dois no chão.'
  },
  detour: {
    title: 'Está com pressa? Dê a volta', country: 'Japão', genre: 'Traçado de rotas', time: 'Cerca de 30 s',
    hero: 'A cancela da ferrovia está baixando.\nEncontre um caminho para entregar a encomenda a tempo.',
    how: 'Observe a passagem de trem e as ruas laterais. Use o dedo para traçar a rota da entrega de bicicleta.',
    key: 'Setas para avançar. Backspace para voltar um passo.',
    score: 'Quanto mais cedo a encomenda chegar pela rota que você escolheu, mais pontos você ganha.',
    reading: 'Isogaba maware', meaning: 'Quando se tem pressa, um caminho seguro e confiável pode levar mais rápido ao destino.',
    example: 'Evitei a avenida engarrafada e dei a volta por uma rua tranquila. A encomenda chegou no horário.'
  },
  nest: {
    title: 'Lá vêm os ovos!', country: 'Francês', genre: 'Construção de ninhos', time: 'Cerca de 25 s',
    hero: 'Construa um ninho, graveto por graveto.\nSerá que ele aguenta quando os ovos vierem rolando?',
    how: 'Arraste os gravetos para montar um ninho firme. Quando os ovos vierem rolando, você vai descobrir se deixou alguma fresta.',
    key: 'Setas para mover os gravetos, Q e E para girá-los, espaço para colocá-los e Enter para soltar os ovos.',
    score: 'Cada ovo que permanecer no ninho por 3 segundos vale 200 pontos.',
    reading: 'Pouco a pouco, o passarinho faz seu ninho.', meaning: 'Com paciência e trabalho constante, dá para realizar as coisas passo a passo.',
    example: 'Desenhei uma página por dia até completar um livro ilustrado.'
  },
  frog: {
    title: 'O que o sapo viu?', country: 'Chinês', genre: 'Quiz de silhuetas', time: 'Cerca de 25 s',
    hero: 'Do fundo do poço, o céu parece pequeno.\nO que foi que passou lá em cima?',
    how: 'Observe o círculo de céu que se vê do fundo do poço. Escolha entre as três imagens a que mostra o que passou.',
    key: 'Aperte 1, 2 ou 3 para escolher uma resposta.',
    score: 'São cinco perguntas. Uma resposta certa nos primeiros 2 segundos rende 300 pontos. Depois disso, rende 200.',
    reading: 'Jǐng dǐ zhī wā. Um sapo no fundo de um poço.', meaning: 'Quem tem uma visão estreita do mundo é como o sapo que só conhece o pedacinho de céu que vê do poço.',
    example: 'Quando morei fora do país pela primeira vez, percebi como meu mundo tinha sido pequeno.'
  },
  shrimp: {
    title: 'Camarão que dorme a onda leva', country: 'Espanhol', genre: 'Aventura no rio', time: 'Cerca de 24 s',
    hero: 'Deixe a corrente levar você até as pérolas.\nAcorde antes que o redemoinho pegue você!',
    how: 'Levante o dedo para deixar o camarão seguir a corrente e recolher pérolas. Quando um redemoinho se aproximar, mantenha o dedo na tela para se agarrar a uma pedra.',
    key: 'Segure a barra de espaço para se agarrar à pedra.',
    score: 'Cada pérola vale 100 pontos. Escapar dos redemoinhos e emendar acertos também rende pontos.',
    reading: 'A corrente leva o camarão que adormece.', meaning: 'Quem se distrai pode deixar uma oportunidade passar.',
    example: 'Eu ia reservar os ingressos, mas acabei cochilando. Quando acordei, já estavam esgotados.'
  }
};
