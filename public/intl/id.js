export const ui = {
  brand: 'Arkade Peribahasa', brandHome: 'Beranda Arkade Peribahasa', menu: 'Menu utama',
  home: 'Permainan', book: 'Album peribahasa', rank: 'Peringkat', language: 'Bahasa tampilan',
  tagline: 'Peribahasa dari Jepang dan seluruh dunia dalam genggamanmu.',
  description: 'Mainkan permainan singkat yang terinspirasi oleh peribahasa dunia. Bandingkan skor dan kumpulkan kartu peribahasa bergambar.',
  soundOn: 'Suara aktif', soundOff: 'Suara nonaktif', enableSound: 'Aktifkan suara', disableSound: 'Matikan suara',
  all: 'Semua', jp: 'Jepang', world: 'Negara lain', filter: 'Saring permainan',
  featured: 'Pilihan', carousel: 'Permainan pilihan', show: name => 'Tampilkan “' + name + '”',
  play: 'Main', how: 'Cara bermain', gameList: 'Pilih permainan',
  cardCount: (n, total) => n + ' dari ' + total + ' kartu', gameCount: n => n + ' permainan',
  bookIntro: 'Selesaikan satu permainan untuk mendapatkan kartunya. Buka kartu untuk membaca peribahasa dalam bahasa aslinya dan mengenal maknanya.',
  collected: 'Terkumpul', unplayed: 'Belum dimainkan', backToBook: 'Kembali ke album', original: 'Peribahasa asli',
  meaning: 'Makna', example: 'Contoh penggunaan', source: 'Baca sumber', related: 'Peribahasa serupa',
  playNamed: name => 'Mainkan “' + name + '”', playThis: 'Mainkan permainan ini', readCard: 'Baca kartunya', scoring: 'Perhitungan skor', keyboard: 'Papan ketik',
  stage: name => 'Area permainan “' + name + '”', loading: 'Memuat…', controls: 'Kendali', loadFailure: 'Permainan gagal dimuat.', retryLoad: 'Coba lagi',
  result: 'Hasilmu', newBest: 'Rekor pribadi baru!', best: 'Rekor pribadi', again: 'Main lagi', flip: 'Balik kartu',
  nicknameLabel: 'Nama di papan peringkat', nickname: 'Nama panggilan', submitted: 'Skor tercatat', submit: 'Catat skor', rankOfGame: 'Lihat peringkat permainan ini',
  saved: 'Skormu sudah tercatat.', saveError: 'Skormu belum tersimpan. Coba lagi.', invalidName: 'Masukkan nama sepanjang 1 hingga 12 karakter.',
  rankIntro: 'Bandingkan rekor pribadimu di setiap permainan dengan rekor pemain lain.', selectGame: 'Pilih permainan', allTime: 'Sepanjang masa', today: 'Hari ini', challenge: 'Tantang rekor',
  noScores: 'Belum ada skor. Jadilah yang pertama mencatat skor!', rankError: 'Papan peringkat gagal dimuat.',
  points: n => n + ' poin', error: n => 'Selisih ' + n + ' detik', place: n => 'Ke-' + n,
  restart: 'Jika kamu mengganti bahasa, permainan ini akan dimulai dari awal. Lanjutkan?',
};

export const catalog = {
  eye: {
    title: 'Obat tetes mata dari lantai dua', country: 'Jepang', genre: 'Permainan fisika', time: 'Sekitar 30 detik',
    hero: 'Jendela di atas, mata di bawah.\nKe mana angin akan membawa tetesanmu?',
    how: 'Geser tetikus ke kiri atau kanan untuk membidik, lalu klik untuk menjatuhkan satu tetes. Di layar sentuh, geser jari untuk membidik dan angkat untuk meneteskan obat. Perhatikan jemuran untuk mengetahui arah angin.',
    key: 'Gunakan panah kiri dan kanan untuk membidik, lalu tekan spasi untuk meneteskan obat.',
    score: 'Poin dari lima tetes dijumlahkan. Tetesan yang tepat di tengah mata menghasilkan 100 poin.',
    reading: 'Nikai kara megusuri', meaning: 'Mengusahakan sesuatu dengan cara berputar-putar dan kurang efektif bisa membuat kita frustrasi.',
    example: 'Untuk mencari tahu kapan Mina bisa datang, aku bertanya kepada teman yang lalu bertanya kepada teman lainnya. Padahal aku bisa langsung menelepon Mina!'
  },
  dog: {
    title: 'Anjing pun bisa tersandung tongkat saat berjalan', country: 'Jepang', genre: 'Lari 3D', time: '45 detik',
    hero: 'Ajak anjing shiba berlari di sepanjang deretan toko.\nApa yang akan kalian temukan hari ini?',
    how: 'Saat tongkat menggelinding ke jalurmu, usap ke kiri atau kanan, atau ketuk sisi layar yang ingin kamu tuju. Kadang ada keberuntungan di tengah jalan.',
    key: 'Gunakan panah kiri dan kanan untuk berpindah jalur.',
    score: 'Hindari tongkat untuk mendapat poin. Makin banyak tongkat yang kamu hindari berturut-turut, makin besar nilainya. Temuan tak terduga memberi bonus.',
    reading: 'Inu mo arukeba bō ni ataru', meaning: 'Saat berani melangkah keluar, kita bisa menemui masalah atau justru mendapat keberuntungan yang tak disangka.',
    example: 'Aku keluar untuk berjalan-jalan dan malah bertemu sahabat lama yang sudah bertahun-tahun tak kujumpai.'
  },
  fruit: {
    title: 'Persik dan kastanye tiga tahun, kesemek delapan tahun', country: 'Jepang', genre: 'Waktu panen', time: '60 detik',
    hero: 'Tujuh petak, tujuh kejutan.\nPetik setiap buah tepat saat matang.',
    how: 'Enam puluh tahun di kebun dimulai saat kamu menanam benih pertama. Ketuk petak kosong untuk menanam. Persik dan kastanye matang dalam 3 tahun, kesemek dalam 8 tahun. Ketuk petak saat buahnya matang, lalu tanam lagi.',
    key: 'Tekan angka 1 sampai 7 untuk menanam atau memanen di petak yang sesuai.',
    score: 'Kamu punya 60 tahun, setara dengan 60 detik. Makin dekat waktu panen dengan saat buah matang, makin banyak poinmu, hingga 100 poin per panen.',
    reading: 'Momo kuri sannen, kaki hachinen', meaning: 'Sebagaimana tiap pohon membutuhkan waktu berbeda untuk berbuah, setiap usaha juga membutuhkan waktunya sendiri.',
    example: 'Roti pertamaku bantat. Aku akan terus berlatih karena belajar membuat roti memang butuh waktu.'
  },
  korea: {
    title: 'Manik-manik menjadi pusaka setelah dirangkai', country: 'Korea Selatan', genre: 'Merangkai manik', time: '30 detik',
    hero: 'Manik-manik warna-warni berserakan di meja.\nRangkai sesuai urutan hingga menjadi kalung.',
    how: 'Geser jari dari manik nomor 1 sampai 5 atau ketuk satu per satu sesuai urutannya. Waktu 30 detik dimulai saat manik pertama terangkai. Selesaikan keempat kalung!',
    key: 'Pilih manik dengan tombol panah, lalu rangkai dengan spasi atau Enter.',
    score: 'Setiap manik bernilai 100 poin. Kalung tanpa kesalahan memberi bonus 50 poin. Skor tertinggi 2.200 poin.',
    reading: 'Guseuri seo marirado kkweeoya bobae. Bahkan tiga takar manik-manik baru menjadi pusaka setelah dirangkai.',
    meaning: 'Bahan yang bagus atau keterampilan yang berharga baru akan bermanfaat jika dipadukan dan digunakan.',
    example: 'Foto-foto perjalananku tadinya tercecer. Setelah kususun menjadi album, seluruh keluarga bisa menikmati ceritanya.'
  },
  india: {
    title: 'Setetes demi setetes, kendi pun penuh', country: 'India (bahasa Hindi)', genre: 'Teka-teki aliran air', time: 'Sekitar 30 detik',
    hero: 'Satu tetes air, tiga kendi tanah liat.\nAtur talang bambu agar air sampai ke kendi yang tepat.',
    how: 'Cari kendi yang ditandai. Ketuk panah pada talang bambu untuk mengarahkan air ke kiri atau kanan. Lalu tekan tombol untuk melepas satu tetes. Antarkan kesembilan tetes ke sasarannya.',
    key: 'Putar talang dengan tombol 1, 2, dan 3. Tekan spasi atau Enter untuk melepas satu tetes.',
    score: 'Setiap tetes yang masuk ke kendi yang ditandai memberi 100 poin. Kesembilan tetes bisa menghasilkan 900 poin.',
    reading: 'Būnd-būnd se ghaṛā bhartā hai. Setetes demi setetes, kendi pun penuh.',
    meaning: 'Sumbangan atau upaya kecil yang dilakukan terus-menerus lama-lama membuahkan hasil besar.',
    example: 'Aku menyisihkan sedikit uang setiap hari. Kini tabunganku cukup untuk membeli buku yang kuinginkan.'
  },
  germany: {
    title: 'Pagi membawa emas di mulutnya', country: 'Jerman', genre: 'Teka-teki cermin', time: 'Hingga 40 detik',
    hero: 'Matahari terbit di balik atap rumah.\nPantulkan sinarnya hingga senyum emas itu bersinar!',
    how: 'Ketuk cermin bernomor untuk memutarnya. Pada setiap atap, kamu punya 12 detik untuk mengarahkan sinar ke wajah emas di luar petak. Terangi ketiga atap.',
    key: 'Tekan angka 1 sampai 4 untuk memutar cermin bernomor.',
    score: 'Memecahkan teka-teki dengan putaran paling sedikit menghasilkan 300 poin. Setiap putaran tambahan mengurangi 25 poin, dengan nilai minimum 100 untuk atap yang berhasil diterangi. Skor tertinggi 900 poin.',
    reading: 'Pagi membawa emas di mulutnya.', meaning: 'Bangun pagi dan mulai bekerja lebih awal dapat membawa keuntungan.',
    example: 'Aku menyelesaikan pekerjaan tadi pagi selagi rumah masih sepi. Sore ini aku bebas membaca.'
  },
  italy: {
    title: 'Dapur kue cincin', country: 'Italia', genre: 'Menggambar bentuk', time: 'Hingga 34 detik',
    hero: 'Pegang kantong adonan dan bentuk tiga kue cincin Italia.\nPertemukan kedua ujungnya agar bagian tengah berlubang!',
    how: 'Ikuti titik-titik yang menyala secara berurutan dengan adonan. Kamu boleh mengangkat jari lalu melanjutkan dari titik berikutnya. Ada tiga bentuk, masing-masing dengan waktu 10 detik.',
    key: 'Untuk setiap titik, tekan tombol panah yang ditampilkan di bawah loyang.',
    score: 'Setiap titik yang dilewati memberi 10 poin. Cincin yang tertutup menambah 60 poin. Skor tertinggi dari ketiga kue adalah 480 poin.',
    reading: 'Tidak semua kue cincin berhasil dibuat berlubang.', meaning: 'Hasil suatu usaha tidak selalu sesuai dengan rencana.',
    example: 'Kami sudah berlatih berhari-hari, tetapi aku tetap lupa dialog pertama saat naik panggung.'
  },
  brazil: {
    title: 'Sebulir demi sebulir, tembolok ayam terisi', country: 'Brasil (bahasa Portugis)', genre: 'Mengumpulkan jagung', time: '35 detik',
    hero: 'Biji jagung berserakan di halaman.\nPandu ayam untuk mematuk semuanya.',
    how: 'Usap ke atas, bawah, kiri, atau kanan, atau ketuk petak di sebelah ayam untuk melangkah. Hindari batu dan patuk kedelapan biji jagung sebelum pindah ke halaman berikutnya. Ada tiga halaman.',
    key: 'Gunakan tombol panah untuk berpindah satu petak.',
    score: 'Setiap biji bernilai 100 poin. Habiskan semua biji di satu halaman untuk mendapat bonus 100 poin. Skor tertinggi 2.700 poin.',
    reading: 'Sebulir demi sebulir, ayam mengisi temboloknya.', meaning: 'Sedikit usaha yang terus ditambahkan akhirnya cukup untuk mencapai tujuan.',
    example: 'Setiap minggu aku memasukkan sekeping uang ke stoples. Akhirnya uang itu cukup untuk membeli buku baru.'
  },
  usa: {
    title: 'Satu jahitan tepat waktu menghemat sembilan jahitan', country: 'Amerika Serikat (bahasa Inggris)', genre: 'Ketepatan menjahit', time: '9 jahitan',
    hero: 'Ada sobekan pada selimut perca.\nTusukkan jarum tepat di lingkaran emas untuk menambalnya.',
    how: 'Ketuk layar saat ujung jarum berada di lingkaran emas. Kamu mendapat satu kesempatan menjahit untuk setiap sobekan. Ada sembilan sobekan untuk ditambal.',
    key: 'Tekan spasi atau Enter untuk menjahit.',
    score: 'Jahitan tepat di tengah memberi 150 poin, sedangkan bagian tepi lingkaran memberi 80. Jika meleset atau kehabisan waktu, nilainya 0. Skor tertinggi 1.350 poin.',
    reading: 'Satu jahitan tepat waktu menghemat sembilan jahitan.', meaning: 'Menangani masalah selagi kecil bisa menghemat banyak pekerjaan di kemudian hari.',
    example: 'Malam itu juga ia memperbaiki jahitan mantelnya yang lepas, sebelum terbentuk lubang besar.'
  },
  stone: {
    title: 'Tiga tahun di atas batu', country: 'Jepang', genre: 'Menaksir waktu', time: 'Sekitar 20 detik',
    hero: 'Duduklah di atas batu dan saksikan musim berganti.\nBisakah kamu berdiri setelah tepat tiga tahun?',
    how: 'Ketuk Mulai. Waktu dihitung setelah kamu duduk di batu. Penghitung mulai memudar setelah 1 tahun 150 hari dan hilang setelah 2 tahun. Berdirilah saat musim dingin ketiga berganti menjadi musim semi.',
    key: 'Tekan spasi atau Enter untuk mulai duduk atau bangkit berdiri.',
    score: 'Tiga tahun di atas batu berlangsung tepat 20 detik. Makin kecil selisih waktumu, makin tinggi peringkatmu. Hasil sempurna adalah selisih 0,00 detik.',
    reading: 'Ishi no ue ni mo sannen', meaning: 'Kesabaran dan ketekunan saat menghadapi kesulitan akhirnya bisa membuahkan hasil.',
    example: 'Setelah berlatih setiap pagi, akhirnya aku bisa memainkan lagu itu dari awal sampai akhir.'
  },
  cooks: {
    title: 'Garamnya sudah masuk!', country: 'Bahasa Inggris', genre: 'Memilah bahan', time: 'Sekitar 30 detik',
    hero: 'Terlalu banyak tangan meracik sup!\nSingkirkan bahan berlebih agar rasanya pas.',
    how: 'Baca pesanannya. Ketuk atau usap tangan yang membawa bahan yang tidak diperlukan. Biarkan bahan yang dibutuhkan jatuh ke dalam panci.',
    key: 'Panah bawah untuk memasukkan bahan. Panah atas atau spasi untuk melewatkannya.',
    score: 'Dapatkan poin dengan memasukkan bahan yang dipesan dan melewatkan yang berlebih.',
    reading: 'Terlalu banyak juru masak merusak kuah.', meaning: 'Jika terlalu banyak orang mengurus pekerjaan yang sama, mereka bisa saling mengganggu.',
    example: 'Semua orang merasa sup itu kurang bumbu. Saat disajikan, rasanya malah terlalu asin.'
  },
  beans: {
    title: 'Satu kacang lagi!', country: 'Bahasa Swahili', genre: 'Mengisi takaran', time: 'Sekitar 20 detik',
    hero: 'Isi cangkir dengan kacang sedikit demi sedikit.\nHitung juga yang masih di udara!',
    how: 'Tekan dan tahan layar untuk menuangkan kacang. Angkat jari untuk berhenti. Kacang yang masih melayang tetap akan masuk dan dihitung.',
    key: 'Tahan spasi untuk menuangkan kacang, lalu lepaskan untuk berhenti.',
    score: 'Isi tiga cangkir. Makin dekat jumlah kacang ke garis sasaran di tiap cangkir, makin tinggi nilaimu.',
    reading: 'Sedikit demi sedikit, wadah takaran menjadi penuh.', meaning: 'Banyak sumbangan kecil bisa terkumpul menjadi jumlah yang besar.',
    example: 'Setiap hari aku menyisihkan segenggam kacang. Kini jumlahnya cukup untuk dimasak sepanci penuh.'
  },
  boat: {
    title: 'Terlalu banyak juru mudi, perahu malah naik gunung', country: 'Jepang', genre: 'Petualangan sungai', time: 'Sekitar 42 detik',
    hero: 'Satu juru mudi menunjuk ke hilir, yang lain ke gunung.\nHari ini kemudi ada di tanganmu!',
    how: 'Di setiap percabangan, ketuk sisi yang ingin kamu tuju. Dayung saat penanda bertemu garis putih. Saat ada jembatan gantung, tahan layar untuk menunduk. Lepaskan setelah buritan perahu melewatinya.',
    key: 'Pilih arah dengan panah kiri dan kanan. Tekan spasi untuk mendayung. Tahan spasi untuk menunduk di bawah jembatan.',
    score: 'Pilihan di empat percabangan sungai dan ketepatan waktu mendayung menentukan skormu. Skor tertinggi 3.200 poin.',
    reading: 'Sendō ōku shite fune yama ni noboru', meaning: 'Jika terlalu banyak orang memberi arahan, hasilnya bisa melenceng jauh dari tujuan semua orang.',
    example: 'Semula kami ingin membuat poster untuk pentas sekolah. Satu usulan disusul usulan lain, dan akhirnya kami malah membangun bilik foto.'
  },
  brush: {
    title: 'Kuas sang maestro pun bisa keliru', country: 'Jepang', genre: 'Melengkapi goresan', time: 'Sekitar 30 detik',
    hero: 'Ahli kaligrafi itu melewatkan satu goresan.\nLengkapi sebelum tintanya kering!',
    how: 'Bandingkan aksara dengan contohnya. Gambar goresan yang terlewat dengan jarimu.',
    key: 'Gerakkan kuas dengan tombol panah. Tekan spasi untuk memulai atau mengakhiri goresan.',
    score: 'Makin mirip goresanmu dengan contoh, makin banyak poin yang kamu dapat.',
    reading: 'Kōbō ni mo fude no ayamari', meaning: 'Bahkan orang yang sangat ahli dalam bidangnya bisa membuat kesalahan.',
    example: 'Guru kaligrafi kami lupa menulis satu goresan. Kuas sang maestro pun bisa keliru!'
  },
  tails: {
    title: 'Kepala tersembunyi, ekor terlihat', country: 'Jepang', genre: 'Tebak hewan', time: 'Sekitar 30 detik',
    hero: 'Hewan-hewan bersembunyi, tetapi ekornya mencuat.\nBisakah kamu mengenalinya?',
    how: 'Kepala hewan-hewan itu tersembunyi. Perhatikan ekor atau bagian belakang tubuhnya, lalu ketuk hewan yang diminta.',
    key: 'Tekan 1, 2, atau 3 untuk memilih jawaban.',
    score: 'Setiap hewan yang kamu kenali dengan benar menghasilkan poin.',
    reading: 'Atama kakushite shiri kakusazu', meaning: 'Kita kadang merasa sudah menyembunyikan sesuatu, padahal orang lain masih bisa melihatnya dengan jelas.',
    example: 'Adikku merasa sudah bersembunyi di balik tirai. Dari sini aku masih bisa melihat kedua kakinya.'
  },
  rabbits: {
    title: 'Mengejar dua kelinci, tak tertangkap satu pun', country: 'Jepang', genre: 'Menggambar pagar', time: '35 detik',
    hero: 'Dua kelinci lincah, satu pagar pendek.\nTunggu sampai mereka melompat berdekatan!',
    how: 'Panjang pagar terbatas. Saat kedua kelinci berdekatan, lingkari keduanya dalam satu tarikan. Kembali ke dekat titik awal, lalu angkat jari saat garis penghubung kedua ujung muncul agar pagar tertutup.',
    key: 'Gerakkan penunjuk dengan tombol panah. Tekan spasi untuk memulai atau menutup pagar.',
    score: 'Satu kelinci dalam pagar bernilai 100 poin. Jika keduanya masuk ke pagar yang sama, kamu mendapat 300 poin.',
    reading: 'Nito o ou mono wa itto o mo ezu', meaning: 'Mengejar dua tujuan sekaligus bisa membuat kita kehilangan keduanya.',
    example: 'Aku berusaha mengambil dua kue sekaligus, tetapi keduanya malah jatuh ke lantai.'
  },
  detour: {
    title: 'Kalau terburu-buru, ambil jalan memutar', country: 'Jepang', genre: 'Merancang rute', time: 'Sekitar 30 detik',
    hero: 'Palang kereta mulai turun.\nLewat mana paketmu bisa sampai tepat waktu?',
    how: 'Amati perlintasan kereta dan jalan-jalan di sekitarnya. Gambar dengan jari rute yang akan dilalui sepeda pengantar paket.',
    key: 'Gunakan tombol panah untuk bergerak. Tekan Backspace untuk membatalkan langkah terakhir.',
    score: 'Makin cepat paket tiba melalui rute pilihanmu, makin banyak poin yang kamu dapatkan.',
    reading: 'Isogaba maware', meaning: 'Saat sedang terburu-buru, jalan yang aman dan bisa diandalkan kadang justru lebih cepat.',
    example: 'Jalan utama macet. Aku memutar lewat gang yang sepi dan berhasil mengantar paket tepat waktu.'
  },
  nest: {
    title: 'Awas, telurnya menggelinding!', country: 'Bahasa Prancis', genre: 'Merakit sarang', time: 'Sekitar 25 detik',
    hero: 'Susun ranting demi ranting menjadi sarang.\nMampukah sarang itu menahan telur yang menggelinding?',
    how: 'Seret ranting dan susun menjadi sarang yang kokoh. Ketika telurnya menggelinding masuk, kamu akan tahu apakah masih ada celah.',
    key: 'Pindahkan ranting dengan panah, putar dengan Q dan E, lalu letakkan dengan spasi. Tekan Enter untuk melepas telur.',
    score: 'Setiap telur yang bertahan di dalam sarang selama 3 detik memberi 200 poin.',
    reading: 'Sedikit demi sedikit, burung membangun sarangnya.', meaning: 'Kesabaran dan kerja yang teratur membuat tujuan tercapai selangkah demi selangkah.',
    example: 'Aku menggambar satu halaman setiap hari sampai akhirnya selesai satu buku bergambar.'
  },
  frog: {
    title: 'Apa yang dilihat katak?', country: 'Bahasa Tionghoa', genre: 'Tebak siluet', time: 'Sekitar 25 detik',
    hero: 'Dari dasar sumur, langit hanya tampak sebesar lingkaran.\nApa yang barusan melintas?',
    how: 'Amati benda yang melintas di atas mulut sumur. Dari tiga gambar yang tersedia, pilih yang bentuknya sama dengan yang kamu lihat.',
    key: 'Tekan 1, 2, atau 3 untuk memilih jawaban.',
    score: 'Ada lima pertanyaan. Jawaban benar dalam 2 detik pertama bernilai 300 poin. Sesudahnya, jawaban benar bernilai 200.',
    reading: 'Jǐng dǐ zhī wā. Katak di dasar sumur.', meaning: 'Orang yang kurang mengenal dunia bisa mengira pengalamannya yang terbatas sudah mewakili segalanya.',
    example: 'Saat pertama kali tinggal di luar negeri, aku menyadari betapa sempit duniaku selama ini.'
  },
  shrimp: {
    title: 'Udang yang tertidur hanyut terbawa arus', country: 'Bahasa Spanyol', genre: 'Petualangan sungai', time: 'Sekitar 24 detik',
    hero: 'Hanyutlah bersama arus menuju mutiara.\nBangun sebelum pusaran air menyeretmu!',
    how: 'Angkat jari agar udang hanyut dan mengambil mutiara. Saat mendekati pusaran air, tekan dan tahan layar agar udang berpegangan pada batu.',
    key: 'Tahan spasi untuk berpegangan pada batu.',
    score: 'Setiap mutiara memberi 100 poin. Menghindari pusaran dan meraih keberhasilan berturut-turut juga memberi poin.',
    reading: 'Udang yang tertidur hanyut terbawa arus.', meaning: 'Jika lengah, kita bisa melewatkan kesempatan.',
    example: 'Aku berniat memesan tiket tetapi malah tertidur. Saat terbangun, tiketnya sudah habis.'
  }
};
