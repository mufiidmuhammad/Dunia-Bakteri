/* ====================================================
   DUNIA BAKTERI – Interactive Biology Learning App
   Main JavaScript Application
   Hub/Landing Page Structure
   ==================================================== */

'use strict';

// ==========================================
//  APP STATE
// ==========================================
const AppState = {
  currentPage: 'home',
  progress: 0,
  completedPages: new Set(),
  objectivesChecked: new Set(),
  quizScores: [],
  lastQuizScore: null,
  microscope: {
    specimen: null,
    magnification: 4,
    zoom: 50,
    focus: 50,
    light: 70
  },
  badges: {
    explorer: false,
    microscopist: false,
    identifier: false,
    master: false
  },
  dndCorrect: 0,
  dndTotal: 0,
  observations: [],
  identificationDone: false
};

// Menu pages (excluding home/landing)
const MENU_PAGES = ['objectives','material','types','microscope','experiment','quiz','evaluation','references'];

// ==========================================
//  DATA
// ==========================================

const OBJECTIVES = [
  'Menjelaskan pengertian bakteri sebagai organisme prokariotik.',
  'Mengidentifikasi karakteristik umum bakteri.',
  'Menjelaskan struktur sel bakteri dan fungsi setiap bagiannya.',
  'Mengklasifikasikan bakteri berdasarkan bentuknya (coccus, bacillus, spirillum, vibrio).',
  'Membedakan beberapa jenis bakteri berdasarkan karakteristiknya.',
  'Menjelaskan manfaat dan dampak negatif bakteri bagi kehidupan.',
  'Memahami prinsip dasar penggunaan mikroskop cahaya.',
  'Menggunakan simulasi mikroskop untuk mengamati objek bakteri virtual.',
  'Menganalisis perbedaan bakteri berdasarkan hasil pengamatan.'
];

const STRUCTURE_DATA = {
  capsule: {
    name: 'Kapsul',
    badge: 'Lapisan Pelindung Luar',
    desc: 'Kapsul adalah lapisan lendir tebal yang mengelilingi dinding sel bakteri. Tidak semua bakteri memilikinya. Fungsi utamanya adalah melindungi bakteri dari kekeringan, serangan sel fagosit (sistem imun), dan membantu bakteri menempel pada permukaan. Bakteri berkapsul umumnya lebih virulen (berbahaya).'
  },
  cellwall: {
    name: 'Dinding Sel',
    badge: 'Struktur Penyokong',
    desc: 'Dinding sel bakteri tersusun dari peptidoglikan, yaitu suatu polisakarida yang diikat silang oleh rantai peptida pendek. Dinding sel berfungsi memberikan bentuk yang tetap pada bakteri, melindungi bakteri dari tekanan osmotik, dan mencegah pecahnya sel. Bakteri Gram-positif memiliki lapisan peptidoglikan tebal, sedangkan Gram-negatif tipis.'
  },
  membrane: {
    name: 'Membran Plasma',
    badge: 'Pengatur Lalu Lintas Molekul',
    desc: 'Membran plasma (membran sitoplasma) adalah lapisan fosfolipid ganda yang terletak di bawah dinding sel. Membran ini bersifat semipermeabel, mengatur masuk dan keluarnya zat dari sel, serta menjadi tempat berlangsungnya reaksi metabolisme tertentu, termasuk respirasi sel dan sintesis lipid.'
  },
  cytoplasm: {
    name: 'Sitoplasma',
    badge: 'Cairan Sel',
    desc: 'Sitoplasma adalah cairan koloid yang mengisi ruang dalam sel bakteri. Terdiri dari air (±70%), protein, lipid, karbohidrat, ion-ion anorganik, dan berbagai molekul organik. Di sinilah sebagian besar reaksi metabolisme seluler berlangsung. Sitoplasma juga mengandung ribosom, DNA (nukleoid), dan plasmid.'
  },
  ribosome: {
    name: 'Ribosom',
    badge: 'Pabrik Protein',
    desc: 'Ribosom adalah organel kecil (diameter ~20 nm) yang berfungsi sebagai tempat sintesis protein. Ribosom bakteri berukuran 70S (terdiri dari subunit 30S dan 50S), berbeda dengan ribosom eukariot (80S). Perbedaan ini dimanfaatkan dalam pengembangan antibiotik yang menargetkan ribosom bakteri tanpa merusak sel manusia.'
  },
  dna: {
    name: 'DNA / Nukleoid',
    badge: 'Materi Genetik',
    desc: 'DNA bakteri berbentuk sirkuler (melingkar) dan terletak di area nukleoid, bukan di dalam membran inti sejati. DNA ini membawa informasi genetik lengkap bakteri. Panjang DNA bakteri E. coli bila direntangkan mencapai ±1,5 mm meskipun bakteri itu sendiri hanya berukuran ~2 μm. DNA tersebut terkemas sangat padat melalui superkoiling.'
  },
  plasmid: {
    name: 'Plasmid',
    badge: 'DNA Ekstra',
    desc: 'Plasmid adalah DNA sirkuler kecil yang terpisah dari kromosom utama bakteri. Plasmid tidak esensial untuk kelangsungan hidup bakteri dalam kondisi normal, namun sering membawa gen-gen yang menguntungkan seperti resistensi terhadap antibiotik, kemampuan mendegradasi senyawa tertentu, atau faktor virulensi. Plasmid dapat ditransfer antar bakteri melalui konjugasi.'
  },
  flagel: {
    name: 'Flagel',
    badge: 'Alat Gerak',
    desc: 'Flagel adalah struktur berbenang panjang yang berfungsi sebagai alat gerak bakteri. Tersusun dari protein flagelin yang tersusun membentuk helix. Flagel berputar seperti baling-baling dengan bantuan motor molekuler di pangkalnya. Bakteri bisa bergerak menuju (taksis positif) atau menjauhi (taksis negatif) suatu rangsangan kimia atau fisika. Berdasarkan jumlah dan posisi flagel, bakteri diklasifikasikan menjadi monotrik, amfitrik, lofotrik, dan peritrik.'
  },
  pili: {
    name: 'Pili / Fimbriae',
    badge: 'Struktur Adhesi',
    desc: 'Pili (tunggal: pilus) atau fimbriae adalah rambut-rambut protein pendek dan kaku yang terdapat pada permukaan beberapa bakteri. Fungsinya adalah membantu bakteri menempel pada permukaan sel inang atau benda padat. Pili seks (F-pili) berperan dalam transfer materi genetik melalui konjugasi antar bakteri. Fimbriae penting dalam proses infeksi karena memungkinkan bakteri melekat pada jaringan host.'
  }
};

const SHAPES_DATA = [
  {
    id: 'coccus', name: 'Coccus', latin: 'Coccus', icon: '⚫',
    image: 'asset/Icon-Coccus.png',
    desc: 'Bakteri berbentuk bulat atau bola. Nama berasal dari kata Yunani "kokkos" yang berarti biji. Dapat hidup sendiri (monococcus), berpasangan (diplococcus), berkelompok seperti rantai (streptococcus), atau seperti tandan anggur (staphylococcus).',
    examples: ['Staphylococcus aureus', 'Streptococcus pneumoniae', 'Neisseria meningitidis'],
    svgPath: `<circle cx="30" cy="30" r="22" fill="#2a9d8f" opacity="0.8"/>
              <circle cx="30" cy="30" r="14" fill="#a8e6cf" opacity="0.6"/>
              <circle cx="22" cy="22" r="4" fill="white" opacity="0.5"/>`
  },
  {
    id: 'bacillus', name: 'Bacillus', latin: 'Bacillus', icon: '📊',
    image: 'asset/ icon-Bacillus.png',
    desc: 'Bakteri berbentuk batang atau silinder. Ujungnya bisa datar, membulat, atau meruncing. Bisa hidup sendiri (monobasil), berpasangan (diplobasil), atau membentuk rantai (streptobasil).',
    examples: ['Escherichia coli', 'Bacillus subtilis', 'Lactobacillus acidophilus'],
    svgPath: `<rect x="8" y="18" width="44" height="24" rx="12" fill="#2a9d8f" opacity="0.8"/>
              <rect x="14" y="22" width="32" height="16" rx="8" fill="#a8e6cf" opacity="0.6"/>
              <circle cx="20" cy="26" r="3" fill="white" opacity="0.5"/>`
  },
  {
    id: 'spirillum', name: 'Spirillum', latin: 'Spirillum', icon: '🌀',
    image: 'asset/ icon-Spirillum.png',
    desc: 'Bakteri berbentuk spiral atau heliks. Tubuhnya kaku dan berputar membentuk lengkungan seperti pegas. Spirillum bergerak dengan flagel yang terdapat di kedua ujungnya (amfitrik).',
    examples: ['Spirillum volutans', 'Helicobacter pylori', 'Campylobacter jejuni'],
    svgPath: `<path d="M5,40 Q15,10 25,30 Q35,50 45,20 Q50,5 55,20" fill="none" stroke="#2a9d8f" stroke-width="5" stroke-linecap="round"/>
              <path d="M5,40 Q15,10 25,30 Q35,50 45,20 Q50,5 55,20" fill="none" stroke="#a8e6cf" stroke-width="2" stroke-linecap="round"/>`
  },
  {
    id: 'vibrio', name: 'Vibrio', latin: 'Vibrio', icon: '〰️',
    image: 'asset/icon-Vibrio.png',
    desc: 'Bakteri berbentuk seperti koma atau bengkok sebagian. Merupakan perantara antara bacillus lurus dan spirillum. Umumnya memiliki satu flagel polar.',
    examples: ['Vibrio cholerae', 'Vibrio parahaemolyticus', 'Vibrio vulnificus'],
    svgPath: `<path d="M10,40 Q20,20 40,25 Q55,28 58,38" fill="none" stroke="#2a9d8f" stroke-width="6" stroke-linecap="round"/>
              <path d="M10,40 Q20,20 40,25 Q55,28 58,38" fill="none" stroke="#a8e6cf" stroke-width="3" stroke-linecap="round"/>`
  }
];

const BACTERIA_DB = {
  ecoli: {
    name: 'Escherichia coli', short: 'E. coli', shape: 'bacillus',
    category: 'neutral', color: '#e76f51', icon: '🦠',
    desc: 'Bakteri gram-negatif berbentuk batang, penghuni normal usus besar manusia. Sebagian besar strain tidak berbahaya, bahkan membantu pencernaan dan produksi vitamin K. Namun beberapa strain patogen menyebabkan diare, infeksi saluran kemih, dan keracunan makanan.',
    magnViews: {
      4: 'Bidang pengamatan luas, objek belum terlihat sebagai bakteri individual.',
      10: 'Objek mulai terlihat sebagai kumpulan titik-titik kecil berwarna merah-jingga.',
      40: 'Bentuk batang pendek mulai dapat diamati, bakteri tersusun tidak beraturan.',
      100: 'Detail morfologi batang terlihat jelas. Struktur individu dapat dibedakan.'
    },
    color1: '#e76f51', color2: '#f4a261'
  },
  staph: {
    name: 'Staphylococcus aureus', short: 'S. aureus', shape: 'coccus',
    category: 'harmful', icon: '🦠',
    desc: 'Bakteri gram-positif berbentuk bulat, sering tersusun seperti tandan anggur. Dapat ditemukan di kulit dan hidung manusia. Beberapa strain resisten antibiotik (MRSA) menjadi ancaman serius di rumah sakit. Menyebabkan infeksi kulit, keracunan makanan, dan pneumonia.',
    magnViews: {
      4: 'Bidang pengamatan luas, belum tampak struktur bakteri.',
      10: 'Terlihat kumpulan objek kecil berwarna ungu (setelah pewarnaan Gram).',
      40: 'Susunan seperti tandan anggur mulai terlihat.',
      100: 'Susunan kokus bergerombol (staphylo) terlihat jelas, ungu Gram-positif.'
    },
    color1: '#9b59b6', color2: '#a8d8ea'
  },
  strep: {
    name: 'Streptococcus', short: 'Streptococcus', shape: 'coccus',
    category: 'both', icon: '🦠',
    desc: 'Bakteri gram-positif berbentuk bulat yang tersusun dalam rantai panjang (strepto = rantai). Beberapa spesies menguntungkan seperti S. thermophilus (pembuatan yogurt), sementara lainnya patogen seperti S. pyogenes (radang tenggorokan) dan S. pneumoniae (pneumonia).',
    magnViews: {
      4: 'Belum terlihat detail bakteri.',
      10: 'Terlihat massa bakteri kecil.',
      40: 'Susunan rantai bulat-bulat mulai tampak.',
      100: 'Rantai kokus (strepto) terlihat jelas, karakteristik bentuknya dapat diidentifikasi.'
    },
    color1: '#2a9d8f', color2: '#a8e6cf'
  },
  bacillus: {
    name: 'Bacillus subtilis', short: 'B. subtilis', shape: 'bacillus',
    category: 'beneficial', icon: '🦠',
    desc: 'Bakteri gram-positif berbentuk batang yang umum ditemukan di tanah. Kemampuannya membentuk endospora membuatnya sangat tahan terhadap kondisi ekstrim. Digunakan sebagai probiotik, bioinsektisida alami, dan dalam penelitian biologi molekuler. Juga berperan penting dalam siklus nitrogen tanah.',
    magnViews: {
      4: 'Belum tampak struktur individual.',
      10: 'Terlihat sebagai massa batang.',
      40: 'Bentuk batang panjang dengan ujung membulat mulai jelas.',
      100: 'Batang gram-positif terlihat jelas, beberapa tampak memiliki endospora (titik lebih terang di dalam).'
    },
    color1: '#2a9d8f', color2: '#264653'
  },
  vibrio: {
    name: 'Vibrio cholerae', short: 'V. cholerae', shape: 'vibrio',
    category: 'harmful', icon: '🦠',
    desc: 'Bakteri gram-negatif berbentuk koma (vibrio), penyebab penyakit kolera yang sangat menular. Ditularkan melalui air atau makanan yang terkontaminasi. Menghasilkan toksin kolera yang menyebabkan diare parah, dehidrasi berat, dan kematian jika tidak ditangani. Habitat alaminya adalah perairan pesisir dan estuaria.',
    magnViews: {
      4: 'Belum tampak bentuk individual.',
      10: 'Terlihat sebagai massa bakteri.',
      40: 'Bentuk koma atau bengkok mulai tampak, berbeda dari bacillus lurus.',
      100: 'Bentuk koma yang khas terlihat sangat jelas, sering tampak bergerak aktif.'
    },
    color1: '#e9c46a', color2: '#f4a261'
  },
  spirillum: {
    name: 'Spirillum volutans', short: 'Spirillum', shape: 'spirillum',
    category: 'neutral', icon: '🦠',
    desc: 'Bakteri gram-negatif berbentuk spiral kaku, ditemukan di air tawar yang kaya bahan organik. Salah satu bakteri terbesar yang dapat diamati dengan mikroskop cahaya. Bergerak dengan cepat menggunakan flagel amfitrik di kedua ujungnya. Bukan patogen, dipelajari terutama sebagai model dalam penelitian motilitas bakteri.',
    magnViews: {
      4: 'Pada pembesaran rendah, mungkin terlihat gerakan bakteri besar ini.',
      10: 'Bentuk spiral kasar mulai dapat diamati.',
      40: 'Struktur spiral kaku dan flagel di ujung-ujungnya mulai terlihat.',
      100: 'Detail spiral lengkap dengan flagel bipolar terlihat jelas.'
    },
    color1: '#264653', color2: '#2a9d8f'
  }
};

const DND_DATA = [
  { id: 'lacto', name: 'Lactobacillus', category: 'beneficial', benefit: 'Fermentasi yogurt dan keju, probiotik untuk usus.' },
  { id: 'rhizo', name: 'Rhizobium', category: 'beneficial', benefit: 'Fiksasi nitrogen dalam bintil akar kacang-kacangan.' },
  { id: 'aceto', name: 'Acetobacter', category: 'beneficial', benefit: 'Produksi asam asetat (cuka) dari alkohol.' },
  { id: 'sthermo', name: 'S. thermophilus', category: 'beneficial', benefit: 'Starter kultur dalam pembuatan yogurt.' },
  { id: 'vcho', name: 'V. cholerae', category: 'harmful', harm: 'Menyebabkan kolera, diare berat, dehidrasi.' },
  { id: 'salmo', name: 'Salmonella typhi', category: 'harmful', harm: 'Menyebabkan tifus (demam tifoid).' },
  { id: 'myco', name: 'M. tuberculosis', category: 'harmful', harm: 'Menyebabkan tuberkulosis (TBC) pada paru-paru.' },
  { id: 'clost', name: 'C. tetani', category: 'harmful', harm: 'Menyebabkan tetanus melalui toksin yang dihasilkan.' }
];

const QUIZ_PG = [
  {
    q: 'Bakteri termasuk organisme prokariotik. Apa yang dimaksud prokariotik?',
    opts: ['A. Memiliki membran inti sel yang jelas', 'B. Tidak memiliki membran inti sel sejati', 'C. Memiliki banyak organel bermembran', 'D. Memiliki nukleus yang besar'],
    ans: 1, topic: 'Pengertian Bakteri',
    feedback: 'Prokariotik berarti "sebelum inti" – bakteri tidak memiliki membran nukleus sejati. DNA-nya berada bebas di sitoplasma dalam area yang disebut nukleoid.'
  },
  {
    q: 'Jika lensa okuler 10× digunakan bersama lensa objektif 40×, berapakah pembesaran total?',
    opts: ['A. 40×', 'B. 100×', 'C. 400×', 'D. 1000×'],
    ans: 2, topic: 'Mikroskop',
    feedback: 'Pembesaran total = lensa okuler × lensa objektif = 10 × 40 = 400×.'
  },
  {
    q: 'Bagian bakteri yang berfungsi sebagai alat gerak adalah...',
    opts: ['A. Pili', 'B. Kapsul', 'C. Flagel', 'D. Plasmid'],
    ans: 2, topic: 'Struktur Bakteri',
    feedback: 'Flagel adalah rambut-rambut panjang yang berputar seperti baling-baling sehingga bakteri dapat bergerak. Pili berfungsi untuk menempel, bukan bergerak.'
  },
  {
    q: 'Bakteri berbentuk koma termasuk kelompok...',
    opts: ['A. Coccus', 'B. Bacillus', 'C. Spirillum', 'D. Vibrio'],
    ans: 3, topic: 'Bentuk Bakteri',
    feedback: 'Vibrio berasal dari kata Latin "vibro" (bergetar). Bentuknya seperti koma atau setengah spiral.'
  },
  {
    q: 'Bakteri manakah yang berperan dalam fiksasi nitrogen pada tanah?',
    opts: ['A. Salmonella typhi', 'B. Mycobacterium tuberculosis', 'C. Rhizobium leguminosarum', 'D. Vibrio cholerae'],
    ans: 2, topic: 'Manfaat Bakteri',
    feedback: 'Rhizobium hidup bersimbiosis dalam bintil akar tanaman kacang-kacangan dan memfiksasi N₂ dari udara menjadi senyawa nitrogen yang dapat digunakan tanaman.'
  },
  {
    q: 'Staphylococcus tersusun seperti...',
    opts: ['A. Rantai panjang (strep)', 'B. Berpasangan (diplo)', 'C. Tandan anggur (staphy)', 'D. Sendiri-sendiri (mono)'],
    ans: 2, topic: 'Bentuk Bakteri',
    feedback: 'Staphy- berarti "tandan anggur." Staphylococcus tersusun dalam gerombol tidak beraturan menyerupai tandan anggur, berbeda dengan Streptococcus yang membentuk rantai.'
  },
  {
    q: 'Struktur DNA pada bakteri berbentuk...',
    opts: ['A. Linear, terikat histon', 'B. Sirkuler, di nukleoid', 'C. Linear, di dalam nukleus', 'D. Sirkuler, di mitokondria'],
    ans: 1, topic: 'Struktur Bakteri',
    feedback: 'DNA bakteri berbentuk sirkuler (melingkar) dan berada di daerah nukleoid, bukan di dalam nukleus bermembran (karena bakteri adalah prokariotik).'
  },
  {
    q: 'Bakteri penyebab penyakit kolera adalah...',
    opts: ['A. Salmonella typhi', 'B. Vibrio cholerae', 'C. Clostridium tetani', 'D. Mycobacterium tuberculosis'],
    ans: 1, topic: 'Bakteri Merugikan',
    feedback: 'Vibrio cholerae menghasilkan toksin kolera yang menyebabkan diare parah dan dehidrasi ekstrem. Ditularkan melalui air atau makanan yang terkontaminasi.'
  },
  {
    q: 'Lensa okuler pada mikroskop berfungsi untuk...',
    opts: ['A. Memfokuskan cahaya pada preparat', 'B. Memperbesar bayangan yang dibentuk lensa objektif', 'C. Mengumpulkan cahaya dari sumber cahaya', 'D. Menjepit preparat pada meja objek'],
    ans: 1, topic: 'Mikroskop',
    feedback: 'Lensa okuler (yang dekat mata) berfungsi untuk memperbesar bayangan yang sudah dibentuk oleh lensa objektif. Standar lensa okuler pada mikroskop sekolah adalah 10×.'
  },
  {
    q: 'Plasmid pada bakteri adalah...',
    opts: ['A. Membran plasma yang berlipat', 'B. Protein kecil di sitoplasma', 'C. DNA sirkuler kecil di luar kromosom utama', 'D. Organel penghasil energi'],
    ans: 2, topic: 'Struktur Bakteri',
    feedback: 'Plasmid adalah DNA sirkuler kecil yang terpisah dari kromosom utama bakteri. Sering membawa gen resistensi antibiotik dan dapat dipindahkan antar bakteri melalui konjugasi.'
  }
];

const QUIZ_TF = [
  { q: 'Bakteri adalah organisme bersel banyak (multiseluler).', ans: false, feedback: 'SALAH. Bakteri adalah organisme bersel SATU (uniseluler), meskipun beberapa hidup berkoloni.' },
  { q: 'Flagel pada bakteri berfungsi sebagai alat gerak.', ans: true, feedback: 'BENAR. Flagel berputar seperti baling-baling untuk menggerakkan bakteri melalui medium cair.' },
  { q: 'Bakteri memiliki membran inti sel yang nyata.', ans: false, feedback: 'SALAH. Bakteri adalah organisme prokariotik yang TIDAK memiliki membran inti. DNA berada bebas di nukleoid.' },
  { q: 'Lactobacillus digunakan dalam pembuatan yogurt.', ans: true, feedback: 'BENAR. Lactobacillus memfermentasi laktosa dalam susu menjadi asam laktat, membuat susu mengental menjadi yogurt.' },
  { q: 'Semua bakteri bersifat patogen (merugikan manusia).', ans: false, feedback: 'SALAH. Sebagian besar bakteri tidak berbahaya, bahkan banyak yang menguntungkan seperti bakteri usus, bakteri tanah, dan bakteri industri.' },
  { q: 'Pembesaran total mikroskop = lensa okuler × lensa objektif.', ans: true, feedback: 'BENAR. Contoh: okuler 10× × objektif 40× = 400× total pembesaran.' },
  { q: 'Mycobacterium tuberculosis menyebabkan penyakit TBC.', ans: true, feedback: 'BENAR. M. tuberculosis menginfeksi paru-paru dan menyebabkan Tuberkulosis (TBC), salah satu penyakit infeksi paling mematikan di dunia.' },
  { q: 'Ribosom bakteri berukuran 80S, sama seperti ribosom manusia.', ans: false, feedback: 'SALAH. Ribosom bakteri berukuran 70S (subunit 30S dan 50S), sedangkan ribosom eukariot (manusia) berukuran 80S. Perbedaan ini dimanfaatkan dalam desain antibiotik.' }
];

const QUIZ_IMG = [
  {
    q: 'Bakteri terlihat tersusun dalam rantai panjang seperti mutiara. Berdasarkan susunannya, bakteri ini termasuk...?',
    visualImg: 'asset/images/kuis/Streptococcus.png',
    visualCaption: 'Susunan rantai',
    opts: ['A. Staphylococcus', 'B. Streptococcus', 'C. Diplococcus', 'D. Bacillus'],
    ans: 1, topic: 'Bentuk Bakteri',
    feedback: '"Strepto" berarti rantai. Streptococcus tersusun dalam rantai panjang karena sel membelah dalam satu bidang dan tidak terpisah sempurna.'
  },
  {
    q: 'Bakteri berbentuk batang pendek yang lurus diamati pada lensa 40×. Bakteri ini kemungkinan adalah...',
    visualImg: 'asset/images/kuis/E. Coli.png',
    visualCaption: 'Bentuk batang',
    opts: ['A. Vibrio cholerae', 'B. Spirillum volutans', 'C. Escherichia coli', 'D. Staphylococcus aureus'],
    ans: 2, topic: 'Bentuk Bakteri',
    feedback: 'E. coli adalah bakteri bacillus (batang) gram-negatif berbentuk batang pendek lurus. Vibrio berbentuk koma, Spirillum berbentuk spiral, Staphylococcus berbentuk bulat.'
  },
  {
    q: 'Seorang siswa mengamati bakteri dan melihat bentuk spiral kaku dengan flagel di kedua ujungnya. Bakteri apakah itu?',
    visualImg: 'asset/images/kuis/Spirillum.png',
    visualCaption: 'Bentuk spiral',
    opts: ['A. Vibrio cholerae', 'B. Streptococcus', 'C. Spirillum volutans', 'D. Lactobacillus'],
    ans: 2, topic: 'Bentuk Bakteri',
    feedback: 'Spirillum adalah bakteri berbentuk spiral kaku (helix) yang bergerak dengan flagel amfitrik (di kedua ujung). Berbeda dengan Vibrio yang hanya setengah spiral.'
  },
  {
    q: 'Jika kamu melihat bakteri berbentuk tandan anggur pada mikroskop, itu adalah...',
    visualImg: 'asset/images/kuis/Staphylococcus aureus.png',
    visualCaption: 'Gerombol seperti anggur',
    opts: ['A. Streptococcus', 'B. Staphylococcus', 'C. Bacillus', 'D. Vibrio'],
    ans: 1, topic: 'Bentuk Bakteri',
    feedback: '"Staphylo" berarti tandan anggur. Staphylococcus tersusun dalam gerombol tidak beraturan karena membelah dalam berbagai bidang.'
  },
  {
    q: 'Pengamatan dengan lensa 100× oil immersion memungkinkan melihat detail bakteri dengan pembesaran total...',
    visualImg: 'asset/images/kuis/microscope.png',
    visualCaption: '100× + 10× = ?',
    opts: ['A. 100×', 'B. 400×', 'C. 1000×', 'D. 10×'],
    ans: 2, topic: 'Mikroskop',
    feedback: '10 × 100 = 1000×. Oil immersion lens memerlukan minyak imersi di antara preparat dan lensa untuk meningkatkan indeks bias dan resolusi pada pembesaran sangat tinggi.'
  }
];

const BACTERIA_GALLERY_DATA = [
  {
    name: 'Lactobacillus', latin: 'Lactobacillus acidophilus', icon: '🥛',
    image: 'asset/icon-Lactobacillus.png',
    desc: 'Bakteri menguntungkan dalam fermentasi produk susu. Probiotik untuk kesehatan pencernaan.',
    tags: ['Gram+', 'Bacillus', 'Menguntungkan', 'Probiotik']
  },
  {
    name: 'E. coli', latin: 'Escherichia coli', icon: '🔬',
    image: 'asset/Icon-E. coli.png',
    desc: 'Penghuni normal usus besar. Beberapa strain patogen menyebabkan diare dan infeksi.',
    tags: ['Gram-', 'Bacillus', 'Patogen/Normal', 'Usus']
  },
  {
    name: 'Salmonella', latin: 'Salmonella typhi', icon: '⚠️',
    image: 'asset/Icon-Salmonella.png',
    desc: 'Penyebab demam tifoid. Ditularkan melalui makanan dan air yang terkontaminasi.',
    tags: ['Gram-', 'Bacillus', 'Merugikan', 'Tifus']
  },
  {
    name: 'Rhizobium', latin: 'Rhizobium leguminosarum', icon: '🌱',
    image: 'asset/Icon-Rhizobium.png',
    desc: 'Hidup di bintil akar kacang-kacangan. Memfiksasi N₂ dari udara untuk tanaman.',
    tags: ['Gram-', 'Bacillus', 'Menguntungkan', 'N₂-fixasi']
  }
];

// ==========================================
//  NAVIGATION
// ==========================================
function navigateTo(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const page = document.getElementById(`page-${pageId}`);
  if (page) {
    page.classList.add('active');
    AppState.currentPage = pageId;
    markPageComplete(pageId);
  }

  // Top nav visibility & highlight
  const topNav = document.getElementById('topNav');
  if (pageId === 'home') {
    topNav.classList.add('hidden');
  } else {
    topNav.classList.remove('hidden');
  }

  // Highlight top nav links
  document.querySelectorAll('.tn-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === pageId);
  });

  // Close drawer
  closeDrawer();

  // Scroll to top
  window.scrollTo(0, 0);

  // Page-specific init
  if (pageId === 'evaluation') updateEvaluationPage();
  if (pageId === 'types') initTypesPage();
}

function goHome() {
  navigateTo('home');
  // Scroll to menu section if coming from another page
  setTimeout(() => {
    const fc = document.getElementById('flowchartSection');
    if (fc) fc.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function scrollToMenus() {
  const fc = document.getElementById('flowchartSection');
  if (fc) fc.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function markPageComplete(pageId) {
  AppState.completedPages.add(pageId);
  updateProgress();
  updateMenuCardStatus();
}

function updateProgress() {
  const visited = MENU_PAGES.filter(p => AppState.completedPages.has(p)).length;
  const pct = Math.round((visited / MENU_PAGES.length) * 100);
  AppState.progress = pct;

  // Top nav progress bar
  const tnBar = document.getElementById('tnProgressBar');
  if (tnBar) tnBar.style.width = pct + '%';
  const tnLabel = document.getElementById('tnProgressLabel');
  if (tnLabel) tnLabel.textContent = pct + '%';

  // Drawer progress
  const dBar = document.getElementById('drawerProgressBar');
  if (dBar) dBar.style.width = pct + '%';
  const dPct = document.getElementById('drawerProgress');
  if (dPct) dPct.textContent = pct + '%';

  // Landing progress bar
  const lpFill = document.getElementById('landingProgressFill');
  if (lpFill) lpFill.style.width = pct + '%';
  const lpPct = document.getElementById('landingProgressPct');
  if (lpPct) lpPct.textContent = `${visited} / ${MENU_PAGES.length} menu dikunjungi`;

  checkBadges(pct, visited);
  renderLandingBadges();
}

function updateMenuCardStatus() {
  MENU_PAGES.forEach(pageId => {
    const card = document.querySelector(`.menu-card[data-page="${pageId}"]`);
    const statusEl = document.getElementById(`status-${pageId}`);
    if (AppState.completedPages.has(pageId)) {
      if (card) card.classList.add('completed');
      if (statusEl) statusEl.textContent = '✅';
    }
  });
}

function renderLandingBadges() {
  const el = document.getElementById('landingBadges');
  if (!el) return;
  el.innerHTML = '';
  Object.entries(BADGE_DATA).forEach(([key, b]) => {
    const earned = AppState.badges[key];
    const div = document.createElement('div');
    div.className = `lpb-badge-item${earned ? ' earned' : ''}`;
    div.innerHTML = `<span class="be" style="opacity:${earned ? 1 : 0.28};filter:${earned ? 'none' : 'grayscale(100%)'}"><img class="badge-icon-img" src="${b.icon}" alt="${b.name}" loading="lazy" decoding="async" /></span><span>${b.name}</span>`;
    el.appendChild(div);
  });
}

function checkBadges(pct, count) {
  if (count >= 1 && !AppState.badges.explorer) {
    AppState.badges.explorer = true; showBadge('explorer');
  }
  if (AppState.completedPages.has('microscope') && !AppState.badges.microscopist) {
    AppState.badges.microscopist = true; showBadge('microscopist');
  }
  if (AppState.identificationDone && !AppState.badges.identifier) {
    AppState.badges.identifier = true; showBadge('identifier');
  }
  if (pct >= 100 || AppState.lastQuizScore >= 90) {
    if (!AppState.badges.master) {
      AppState.badges.master = true; showBadge('master');
    }
  }
  renderBadges();
}

const BADGE_DATA = {
  explorer: { emoji: '🏆', icon: 'asset/images/landing/Icon-Bakteri Explorer.png', name: 'Bakteri Explorer' },
  microscopist: { emoji: '🔬', icon: 'asset/images/landing/Icon-Junior Microscopist.png', name: 'Junior Microscopist' },
  identifier: { emoji: '🧫', icon: 'asset/images/landing/Icon-Bacteria Identifier.png', name: 'Bacteria Identifier' },
  master: { emoji: '🧠', icon: 'asset/images/landing/Icon-Biology Master.png', name: 'Biology Master' }
};

function renderBadges() {
  const row = document.getElementById('badgesRow');
  if (row) {
    row.innerHTML = '';
    Object.entries(BADGE_DATA).forEach(([key, b]) => {
      if (AppState.badges[key]) {
        const el = document.createElement('span');
        el.className = 'badge-item';
        el.title = b.name;
        el.innerHTML = `<img class="badge-icon-img badge-icon-sm" src="${b.icon}" alt="${b.name}" />`;
        row.appendChild(el);
      }
    });
  }

  // Update drawer badges
  const drawerB = document.getElementById('drawerBadges');
  if (drawerB) {
    drawerB.innerHTML = '';
    Object.entries(BADGE_DATA).forEach(([key, b]) => {
      if (AppState.badges[key]) {
        const el = document.createElement('span');
        el.className = 'badge-item';
        el.title = b.name;
        el.innerHTML = `<img class="badge-icon-img badge-icon-sm" src="${b.icon}" alt="${b.name}" />`;
        drawerB.appendChild(el);
      }
    });
  }

  // Update landing badges
  if (typeof renderLandingBadges === 'function') {
    renderLandingBadges();
  }
}

function showBadge(key) {
  const b = BADGE_DATA[key];
  const toast = document.createElement('div');
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:var(--secondary);color:white;padding:14px 20px;border-radius:12px;z-index:9999;box-shadow:0 4px 24px rgba(0,0,0,0.3);display:flex;gap:10px;align-items:center;animation:slideInRight 0.4s ease;font-family:inherit;`;
  toast.innerHTML = `<img class="badge-icon-img" src="${b.icon}" alt="${b.name}" style="width:36px;height:36px;" /><div><div style="font-weight:700;font-size:0.9rem">Badge Baru!</div><div style="font-size:0.8rem;opacity:0.85">${b.name}</div></div>`;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.4s'; setTimeout(() => toast.remove(), 400); }, 3000);
}

// ==========================================
//  BACKGROUND BACTERIA ANIMATION
// ==========================================
function initBgBacteria() {
  const container = document.getElementById('bgBacteria');
  const icons = ['🦠', '🧬', '🔬', '🧫', '⚗️'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'bg-bact';
    el.textContent = icons[i % icons.length];
    el.style.left = Math.random() * 100 + '%';
    el.style.top = Math.random() * 100 + '%';
    el.style.animationDuration = (12 + Math.random() * 18) + 's';
    el.style.animationDelay = -(Math.random() * 20) + 's';
    el.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    container.appendChild(el);
  }
}

// ==========================================
//  OBJECTIVES PAGE
// ==========================================
function initObjectivesPage() {
  const list = document.getElementById('objectivesList');
  list.innerHTML = '';
  OBJECTIVES.forEach((obj) => {
    const div = document.createElement('div');
    div.className = 'objective-item';
    div.innerHTML = `<div class="obj-text">${obj}</div>`;
    list.appendChild(div);
  });
}

function toggleObjective(i, el) {
  if (AppState.objectivesChecked.has(i)) {
    AppState.objectivesChecked.delete(i);
    el.classList.remove('checked');
  } else {
    AppState.objectivesChecked.add(i);
    el.classList.add('checked');
  }
  updateObjectivesProgress();
}

function updateObjectivesProgress() {
  const countEl = document.getElementById('objCount');
  const barEl = document.getElementById('objProgressBar');
  if (!countEl || !barEl) return;
  const count = AppState.objectivesChecked.size;
  const total = OBJECTIVES.length;
  countEl.textContent = `${count}/${total}`;
  const pct = (count / total) * 100;
  barEl.style.width = pct + '%';
}

// ==========================================
//  MATERIAL PAGE
// ==========================================
function switchTab(tabId) {
  document.querySelectorAll('.mat-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.mat-content').forEach(c => c.classList.remove('active'));
  const tab = document.querySelector(`.mat-tab[data-tab="${tabId}"]`);
  const content = document.getElementById(`mat-${tabId}`);
  if (tab) tab.classList.add('active');
  if (content) content.classList.add('active');

  // Mark material progress
  AppState.completedPages.add(`mat-${tabId}`);
  if (['intro','features','structure','shapes','benefits','videos'].every(t => AppState.completedPages.has(`mat-${t}`))) {
    markPageComplete('material');
  }
}

function playVideoCard(wrapEl, embedUrl, watchUrl) {
  if (!wrapEl) return;
  // Jika dibuka lewat file://, YouTube menolak iframe embed (Error 153) karena tidak ada HTTP Referer; buka di tab baru
  if (window.location && window.location.protocol === 'file:') {
    window.open(watchUrl, '_blank', 'noopener,noreferrer');
    return;
  }
  wrapEl.removeAttribute('onclick');
  wrapEl.style.cursor = 'default';
  wrapEl.innerHTML = `<iframe src="${embedUrl}" title="Video Pembelajaran Bakteri" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
}

function initFeatureCards() {
  const data = [
    { icon: 'asset/images/materi/icon-uniseluler.png', title: 'Uniseluler', desc: 'Bakteri hanya terdiri dari satu sel', expand: 'Satu sel bakteri mampu melakukan semua fungsi kehidupan: metabolisme, reproduksi, respons terhadap lingkungan. Walau sederhana, bakteri sangat efisien.' },
    { icon: 'asset/images/materi/icon-Prokariotik.png', title: 'Prokariotik', desc: 'Tidak memiliki membran inti sel', expand: 'DNA bakteri tidak dibungkus membran nukleus. Materi genetiknya tersimpan di nukleoid (daerah sitoplasma). Inilah perbedaan utama dengan sel eukariotik seperti sel manusia.' },
    { icon: 'asset/images/materi/icon-Dinding Sel.png', title: 'Dinding Sel', desc: 'Memiliki dinding sel dari peptidoglikan', expand: 'Dinding sel bakteri tersusun dari peptidoglikan, memberikan bentuk dan perlindungan. Perbedaan ketebalan lapisan peptidoglikan digunakan dalam pewarnaan Gram untuk mengklasifikasikan bakteri.' },
    { icon: 'asset/images/materi/icon-Tanpa Membran Inti.png', title: 'Tanpa Membran Inti', desc: 'Materi genetik bebas di sitoplasma', expand: 'Tidak seperti sel eukariotik, bakteri tidak memiliki membran yang memisahkan DNA dari sitoplasma. Ini membuat proses transkripsi dan translasi protein terjadi hampir bersamaan.' },
    { icon: 'asset/images/materi/icon-Pembelahan Biner.png', title: 'Pembelahan Biner', desc: 'Berkembang biak dengan pembelahan biner', expand: 'Bakteri berkembang biak aseksual dengan cara membelah diri menjadi dua sel anak yang identik. Dalam kondisi ideal, E. coli membelah setiap 20 menit! Dalam 7 jam, satu bakteri bisa menghasilkan jutaan keturunan.' },
    { icon: 'asset/images/materi/icon-Bentuk Beragam.png', title: 'Bentuk Beragam', desc: 'Bola, batang, spiral, dan koma', expand: 'Bakteri memiliki bentuk yang sangat beragam: bulat (coccus), batang (bacillus), spiral (spirillum), dan koma (vibrio). Bentuk ini digunakan sebagai salah satu dasar klasifikasi bakteri.' }
  ];
  const grid = document.getElementById('featureCardsGrid');
  grid.innerHTML = '';
  data.forEach(item => {
    const card = document.createElement('div');
    card.className = 'feature-card';
    card.innerHTML = `
      <div class="fc-icon"><img src="${item.icon}" alt="${item.title}" loading="lazy" decoding="async" /></div>
      <div class="fc-title">${item.title}</div>
      <div class="fc-desc">${item.desc}</div>
      <div class="fc-expand">${item.expand}</div>
    `;
    card.addEventListener('click', () => card.classList.toggle('open'));
    grid.appendChild(card);
  });
}

function initStructureDiagram() {
  const panel = document.getElementById('structInfoPanel');
  document.querySelectorAll('.struct-hot').forEach(el => {
    el.addEventListener('click', () => {
      const part = el.dataset.part;
      const data = STRUCTURE_DATA[part];
      if (!data) return;
      panel.innerHTML = `
        <div class="struct-detail">
          <h3>${data.name}</h3>
          <span class="struct-badge">${data.badge}</span>
          <p>${data.desc}</p>
        </div>
      `;
      document.querySelectorAll('.struct-hot').forEach(h => h.style.filter = '');
      document.querySelectorAll(`[data-part="${part}"]`).forEach(h => h.style.filter = 'brightness(1.4) drop-shadow(0 0 6px rgba(233,196,106,0.8))');
    });
  });
}

function initShapesGrid() {
  const grid = document.getElementById('shapesGrid');
  grid.innerHTML = '';
  SHAPES_DATA.forEach(shape => {
    const card = document.createElement('div');
    card.className = 'shape-card';
    card.innerHTML = `
      <div class="shape-visual">
        <img class="shape-visual-img" src="${shape.image}" alt="${shape.name}" loading="lazy" decoding="async" />
      </div>
      <div class="shape-info">
        <h3>${shape.name}</h3>
        <div class="shape-latin">Bentuk: ${shape.latin}</div>
        <p>${shape.desc}</p>
        <div class="shape-examples">
          ${shape.examples.map(e => `<span class="example-tag">${e}</span>`).join('')}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function initDragDrop() {
  const pool = document.getElementById('dndItems');
  pool.innerHTML = '';
  AppState.dndCorrect = 0;
  AppState.dndTotal = DND_DATA.length;

  // Shuffle
  const shuffled = [...DND_DATA].sort(() => Math.random() - 0.5);
  shuffled.forEach(item => {
    const el = document.createElement('div');
    el.className = 'dnd-item';
    el.draggable = true;
    el.textContent = item.name;
    el.dataset.id = item.id;
    el.dataset.category = item.category;
    el.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', item.id);
      e.dataTransfer.setData('category', item.category);
    });
    // Touch support
    el.addEventListener('touchstart', touchStart, { passive: true });
    el.addEventListener('touchmove', touchMove, { passive: false });
    el.addEventListener('touchend', touchEnd);
    pool.appendChild(el);
  });
  document.getElementById('beneficialItems').innerHTML = '';
  document.getElementById('harmfulItems').innerHTML = '';
  document.getElementById('dndFeedback').className = 'dnd-feedback';
}

// Touch DnD support
let touchDragEl = null, touchClone = null;
function touchStart(e) {
  touchDragEl = e.currentTarget;
  touchClone = touchDragEl.cloneNode(true);
  touchClone.style.cssText = 'position:fixed;opacity:0.8;pointer-events:none;z-index:9999;transform:scale(1.1);';
  document.body.appendChild(touchClone);
}
function touchMove(e) {
  e.preventDefault();
  const touch = e.touches[0];
  if (touchClone) {
    touchClone.style.left = (touch.clientX - 40) + 'px';
    touchClone.style.top  = (touch.clientY - 20) + 'px';
  }
}
function touchEnd(e) {
  if (touchClone) { touchClone.remove(); touchClone = null; }
  if (!touchDragEl) return;
  const touch = e.changedTouches[0];
  const el = document.elementFromPoint(touch.clientX, touch.clientY);
  if (!el) return;
  const zone = el.closest('.dnd-zone');
  if (zone) {
    const zoneType = zone.id === 'zoneBeneficial' ? 'beneficial' : 'harmful';
    dropBacteriaItem(touchDragEl.dataset.id, touchDragEl.dataset.category, zoneType);
  }
  touchDragEl = null;
}

function allowDrop(e) { e.preventDefault(); e.currentTarget.classList.add('dragover'); }
function dropBacteria(e, zone) {
  e.preventDefault();
  e.currentTarget.classList.remove('dragover');
  const id = e.dataTransfer.getData('text/plain');
  const category = e.dataTransfer.getData('category');
  dropBacteriaItem(id, category, zone);
}
function dropBacteriaItem(id, category, zone) {
  const item = DND_DATA.find(d => d.id === id);
  if (!item) return;
  const sourceEl = document.querySelector(`[data-id="${id}"]`);
  if (sourceEl && sourceEl.classList.contains('placed')) return;
  if (sourceEl) sourceEl.classList.add('placed');

  const isCorrect = (category === zone) || (item.category === zone) || (item.category === 'both');
  const zoneItems = document.getElementById(zone === 'beneficial' ? 'beneficialItems' : 'harmfulItems');

  const badge = document.createElement('span');
  badge.className = `zone-badge ${isCorrect ? 'correct' : 'wrong'}`;
  badge.textContent = item.name;
  zoneItems.appendChild(badge);

  const fb = document.getElementById('dndFeedback');
  fb.className = 'dnd-feedback show ' + (isCorrect ? 'correct-fb' : 'wrong-fb');

  if (isCorrect) {
    if (typeof window.playAppSfx === 'function') window.playAppSfx('correct');
    AppState.dndCorrect++;
    const detail = item.benefit || item.harm || '';
    fb.textContent = `✅ Benar! ${item.name} termasuk bakteri ${zone === 'beneficial' ? 'menguntungkan' : 'merugikan'}. ${detail}`;
  } else {
    if (typeof window.playAppSfx === 'function') window.playAppSfx('error');
    fb.textContent = `❌ Coba lagi. Perhatikan karakteristik ${item.name}. Bakteri ini termasuk ${item.category === 'beneficial' ? 'menguntungkan' : item.category === 'harmful' ? 'merugikan' : 'keduanya'}.`;
  }
  setTimeout(() => fb.className = 'dnd-feedback', 4000);
}

// ==========================================
//  TYPES PAGE
// ==========================================
function initTypesPage() {
  document.querySelectorAll('.type-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.type-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderTypeContent(tab.dataset.type);
    });
  });
  renderTypeContent('coccus');
  renderBacteriaGallery();
}

function renderTypeContent(typeId) {
  const data = SHAPES_DATA.find(s => s.id === typeId);
  if (!data) return;
  const container = document.getElementById('typeContent');

  const examplesHtml = data.examples.map(e => `
    <li>🦠 <em>${e}</em></li>
  `).join('');

  const imgPath = data.image || `asset/images/bakteri/${typeId}.svg`;

  container.innerHTML = `
    <div class="type-main">
      <div class="type-visual">
        <img src="${imgPath}" alt="${data.name}" class="type-img-preview" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
        <div style="display:none">
          <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" width="180" height="180">
            ${getTypeSVG(typeId)}
          </svg>
        </div>
      </div>
      <div class="type-info">
        <h2>${data.name}</h2>
        <div class="type-latin">Bentuk: ${data.latin}</div>
        <p>${data.desc}</p>
        <h4 style="margin-bottom:8px;font-size:0.9rem;color:var(--text-muted)">Contoh Bakteri:</h4>
        <ul class="type-examples-list">${examplesHtml}</ul>
      </div>
    </div>
  `;
}

function getTypeSVG(type) {
  const svgs = {
    coccus: `
      <circle cx="40" cy="40" r="28" fill="#2a9d8f" opacity="0.85"/>
      <circle cx="80" cy="40" r="28" fill="#2a9d8f" opacity="0.75"/>
      <circle cx="40" cy="80" r="28" fill="#2a9d8f" opacity="0.65"/>
      <circle cx="80" cy="80" r="28" fill="#2a9d8f" opacity="0.55"/>
      <circle cx="40" cy="40" r="18" fill="#a8e6cf" opacity="0.5"/>
      <circle cx="80" cy="40" r="18" fill="#a8e6cf" opacity="0.5"/>
      <circle cx="40" cy="80" r="18" fill="#a8e6cf" opacity="0.5"/>
      <circle cx="80" cy="80" r="18" fill="#a8e6cf" opacity="0.5"/>
    `,
    bacillus: `
      <rect x="10" y="40" width="100" height="40" rx="20" fill="#e76f51" opacity="0.85"/>
      <rect x="20" y="47" width="80" height="26" rx="13" fill="#f4a261" opacity="0.5"/>
      <rect x="10" y="10" width="100" height="20" rx="10" fill="#e76f51" opacity="0.5"/>
      <rect x="10" y="90" width="100" height="18" rx="9" fill="#e76f51" opacity="0.4"/>
      <line x1="60" y1="5" x2="55" y2="35" stroke="#264653" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="5" x2="60" y2="35" stroke="#264653" stroke-width="2.5" stroke-linecap="round"/>
    `,
    spirillum: `
      <path d="M10,80 Q25,30 45,60 Q65,90 85,40 Q100,10 115,50" fill="none" stroke="#9b59b6" stroke-width="8" stroke-linecap="round"/>
      <path d="M10,80 Q25,30 45,60 Q65,90 85,40 Q100,10 115,50" fill="none" stroke="#d7bfff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
      <line x1="10" y1="80" x2="2" y2="95" stroke="#264653" stroke-width="3" stroke-linecap="round"/>
      <line x1="115" y1="50" x2="118" y2="35" stroke="#264653" stroke-width="3" stroke-linecap="round"/>
    `,
    vibrio: `
      <path d="M15,90 Q30,50 60,45 Q90,40 105,65" fill="none" stroke="#e9c46a" stroke-width="10" stroke-linecap="round"/>
      <path d="M15,90 Q30,50 60,45 Q90,40 105,65" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.4"/>
      <line x1="105" y1="65" x2="115" y2="80" stroke="#264653" stroke-width="3" stroke-linecap="round"/>
    `
  };
  return svgs[type] || '';
}

function renderBacteriaGallery() {
  const gallery = document.getElementById('bacteriaGallery');
  gallery.innerHTML = '';
  BACTERIA_GALLERY_DATA.forEach(item => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.innerHTML = `
      <div class="gc-top">
        <img src="${item.image}" alt="${item.name}" class="gc-thumb-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="gc-mini-visual" style="display:none">${item.icon}</div>
        <div>
          <div class="gc-name">${item.name}</div>
          <div class="gc-latin">${item.latin}</div>
        </div>
      </div>
      <div class="gc-desc">${item.desc}</div>
      <div class="gc-tags">${item.tags.map(t => `<span class="gc-tag">${t}</span>`).join('')}</div>
    `;
    gallery.appendChild(card);
  });
}

// ==========================================
//  MICROSCOPE LAB
// ==========================================
let microscopyAnimId = null;
let microscopyParticles = [];

const LAB_SPECIMEN_ICON_PATHS = {
  ecoli: 'asset/images/lab/E. Coli.png',
  staph: 'asset/images/lab/S. aureus.png',
  strep: 'asset/images/lab/Streptococcus.png',
  bacillus: 'asset/images/lab/B. subtilis.png',
  vibrio: 'asset/images/lab/V. cholerae.png',
  spirillum: 'asset/images/lab/Spirillum.png'
};

const LAB_SPECIMEN_IMAGES = {};
Object.entries(LAB_SPECIMEN_ICON_PATHS).forEach(([key, src]) => {
  const img = new Image();
  img.onload = () => {
    if (AppState.microscope.specimen === key) drawMicroscopy();
    if (document.getElementById('expSpecimen')?.value === key) updateExpLab();
  };
  img.src = src;
  LAB_SPECIMEN_IMAGES[key] = img;
});

function drawSpecimenLensIcon(ctx, specimen, bSize, quality, db, magnification, seed) {
  const img = LAB_SPECIMEN_IMAGES[specimen];
  if (img && img.complete && img.naturalWidth > 0) {
    const baseDim = bSize * 3.4;
    const aspect = img.naturalWidth / img.naturalHeight;
    const drawW = aspect >= 1 ? baseDim : baseDim * aspect;
    const drawH = aspect >= 1 ? baseDim / aspect : baseDim;
    const blurAmt = (quality * 0.18).toFixed(1);
    if ('filter' in ctx && quality > 2) {
      ctx.filter = `blur(${blurAmt}px)`;
    }
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    if ('filter' in ctx) ctx.filter = 'none';
    return;
  }
  drawBacteriaShape(ctx, db.shape, bSize, db.color1, db.color2, magnification, seed);
}

function initMicroscopePage() {
  // Specimen buttons
  const grid = document.getElementById('specimenGrid');
  grid.innerHTML = '';
  Object.entries(BACTERIA_DB).forEach(([key, data]) => {
    const btn = document.createElement('button');
    btn.className = 'specimen-btn';
    btn.textContent = data.short;
    btn.title = data.name;
    btn.dataset.specimen = key;
    btn.addEventListener('click', () => selectSpecimen(key));
    grid.appendChild(btn);
  });

  // Lens buttons
  document.querySelectorAll('.lens-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lens-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.microscope.magnification = parseInt(btn.dataset.mag);
      updateMicroscopeView();
    });
  });

  // Sliders
  const zoomSlider = document.getElementById('zoomSlider');
  const focusSlider = document.getElementById('focusSlider');
  const lightSlider = document.getElementById('lightSlider');
  zoomSlider.addEventListener('input', () => {
    AppState.microscope.zoom = parseInt(zoomSlider.value);
    document.getElementById('zoomValue').textContent = zoomSlider.value;
    updateMicroscopeView();
  });
  focusSlider.addEventListener('input', () => {
    AppState.microscope.focus = parseInt(focusSlider.value);
    updateFocusIndicator();
    updateMicroscopeView();
  });
  lightSlider.addEventListener('input', () => {
    AppState.microscope.light = parseInt(lightSlider.value);
    updateMicroscopeView();
  });

  // Microscope part info
  document.querySelectorAll('.micro-hot').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.micro-hot').forEach(h => h.classList.remove('active'));
      el.classList.add('active');
      const part = el.dataset.part;
      const infoEl = document.getElementById('microPartInfo');
      const partInfo = {
        eyepiece: { name: 'Lensa Okuler', desc: 'Lensa yang dekat dengan mata pengamat. Umumnya memiliki pembesaran 10×. Berfungsi memperbesar bayangan yang dibentuk lensa objektif.' },
        revolving: { name: 'Revolver (Nosepiece)', desc: 'Pelat putar yang memegang beberapa lensa objektif. Diputar untuk mengganti pembesaran objektif yang digunakan.' },
        objective: { name: 'Lensa Objektif', desc: 'Lensa yang dekat dengan preparat. Tersedia dalam berbagai pembesaran (4×, 10×, 40×, 100×). Membentuk bayangan real dari objek.' },
        stage: { name: 'Meja Preparat', desc: 'Permukaan datar tempat preparat diletakkan. Dapat digeser horizontal untuk memindahkan area pengamatan.' },
        clip: { name: 'Penjepit Preparat', desc: 'Klip logam yang memegang kaca preparat agar tidak bergeser saat pengamatan.' },
        condenser: { name: 'Kondensor', desc: 'Lensa yang mengumpulkan dan memfokuskan cahaya ke preparat. Mengontrol kualitas pencahayaan. Posisinya dapat diatur naik-turun.' },
        diaphragm: { name: 'Diafragma', desc: 'Mengatur jumlah cahaya yang masuk ke kondensor. Membuka lebih lebar = lebih banyak cahaya; menutup = kontras lebih tinggi.' },
        focus: { name: 'Sekrup Fokus', desc: 'Makrometer (kasar): untuk pemfokusan awal, menggerakkan meja preparat jauh. Mikrometer (halus): untuk pemfokusan akhir yang presisi.' }
      };
      const info = partInfo[part];
      if (info) {
        infoEl.innerHTML = `<div style="font-weight:700;color:var(--primary);margin-bottom:4px">${info.name}</div><div style="font-size:0.8rem;color:var(--text-muted);line-height:1.5">${info.desc}</div>`;
      }
    });
  });

  // Start canvas animation
  startMicroscopyCanvas();
}

function selectSpecimen(key) {
  AppState.microscope.specimen = key;
  document.querySelectorAll('.specimen-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.specimen === key);
  });
  document.getElementById('identifyBtn').style.display = 'block';
  document.getElementById('identificationQuiz').style.display = 'none';
  updateMicroscopeView();
  markPageComplete('microscope');
}

function updateMicroscopeView() {
  const { specimen, magnification, zoom, focus, light } = AppState.microscope;
  const totalMag = magnification * 10;

  document.getElementById('totalMag').textContent = totalMag + '×';
  document.getElementById('magnificationInfo').textContent = `Total Pembesaran: ${totalMag}× (Okuler 10× × Objektif ${magnification}×)`;
  document.getElementById('obsLens').textContent = magnification + '×';
  document.getElementById('obsMag').textContent = totalMag + '×';

  if (specimen) {
    const db = BACTERIA_DB[specimen];
    document.getElementById('obsSpecimen').textContent = db.short;
    const desc = db.magnViews[magnification] || 'Amati objek dengan cermat.';
    const sampleImg = `asset/images/lab/preparat-${specimen}.svg`;
    document.getElementById('obsDescription').innerHTML = `
      <p><strong>${db.name}</strong> – ${desc}</p>
      <div style="margin-top:10px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-outline" style="font-size:0.75rem;padding:5px 12px;border-radius:20px;" onclick="toggleRealSample('${specimen}')">Lihat Foto Preparat</button>
        <span style="font-size:0.75rem;color:var(--text-muted)">File: <code>${sampleImg}</code></span>
      </div>
      <div id="realSampleBox" style="display:none;margin-top:12px;text-align:center;">
        <img id="realSampleImg" src="${sampleImg}" alt="${db.name}" style="max-width:200px;border-radius:12px;border:2px solid var(--primary);box-shadow:0 4px 12px rgba(0,0,0,0.15);" onerror="this.parentElement.innerHTML='<span style=\\'font-size:0.8rem;color:var(--text-muted)\\'>Belum ada file gambar di: ${sampleImg}</span>'">
      </div>
    `;
  }

  // Redraw canvas
  drawMicroscopy();
}

function toggleRealSample(specimen) {
  const box = document.getElementById('realSampleBox');
  if (box) {
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
  }
}

function updateFocusIndicator() {
  const focus = AppState.microscope.focus;
  const quality = Math.abs(focus - 50); // 0 = perfect, 50 = worst
  const iconEl = document.getElementById('focusIcon');
  const textEl = document.getElementById('focusText');

  if (quality <= 10) {
    iconEl.textContent = ''; textEl.textContent = 'Fokus Optimal!';
    AppState.identificationDone = true;
    checkBadges(AppState.progress, AppState.completedPages.size);
  } else if (quality <= 25) {
    iconEl.textContent = ''; textEl.textContent = 'Hampir Fokus...';
  } else {
    iconEl.textContent = ''; textEl.textContent = 'Tidak fokus – atur slider fokus.';
  }
}

function startMicroscopyCanvas() {
  const canvas = document.getElementById('microscopyCanvas');
  if (!canvas) return;
  microscopyParticles = [];
  drawMicroscopy();
}

function drawMicroscopy() {
  const canvas = document.getElementById('microscopyCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const { specimen, magnification, zoom, focus, light } = AppState.microscope;

  ctx.clearRect(0, 0, W, H);

  // Background
  const lightNorm = light / 100;
  const bgLum = Math.floor(8 + lightNorm * 22);
  const gradient = ctx.createRadialGradient(W/2, H/2, 10, W/2, H/2, W/2);
  gradient.addColorStop(0, `hsl(160, 50%, ${bgLum}%)`);
  gradient.addColorStop(1, `hsl(160, 40%, ${Math.max(bgLum-10, 2)}%)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);

  if (!specimen) {
    // Empty state
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.font = '16px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('Pilih preparat untuk mulai', W/2, H/2);
    return;
  }

  const db = BACTERIA_DB[specimen];

  // Focus blur simulation
  const quality = Math.abs(focus - 50);
  const blurPx = quality * 0.5;

  // Zoom/field of view
  const fovScale = 1 + (zoom / 100) * (magnification / 5);
  const bacteriaScale = (magnification / 4) * (1 + zoom / 150);

  // Draw bacteria based on type
  const count = Math.max(2, Math.floor(20 / bacteriaScale));
  ctx.save();

  for (let i = 0; i < count; i++) {
    const seed = i * 137.5;
    const bx = W/2 + (Math.sin(seed * 0.01) * W * 0.38);
    const by = H/2 + (Math.cos(seed * 0.013) * H * 0.38);

    // Keep within canvas
    const cx = Math.max(20, Math.min(W - 20, bx));
    const cy = Math.max(20, Math.min(H - 20, by));

    const angle = seed * 0.3;
    const bSize = 8 * bacteriaScale * (0.8 + Math.sin(seed) * 0.2);
    const alpha = lightNorm * (0.7 + Math.sin(seed * 0.1) * 0.2) * Math.max(0.1, 1 - quality / 70);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;

    drawSpecimenLensIcon(ctx, specimen, bSize, quality, db, magnification, seed);

    ctx.restore();
  }
  ctx.restore();

  // Focus blur overlay
  if (blurPx > 3) {
    const blurRadius = Math.min(blurPx * 2, 60);
    for (let i = 0; i < 3; i++) {
      const grad = ctx.createRadialGradient(W/2, H/2, W/3 - i*10, W/2, H/2, W/2);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(1, `rgba(0,20,10,${blurPx / 120})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }
    // Frosted glass effect
    ctx.fillStyle = `rgba(0,30,15,${Math.min(blurPx / 200, 0.6)})`;
    ctx.fillRect(0, 0, W, H);
  }

  // Crosshair
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(W/2, 0); ctx.lineTo(W/2, H); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, H/2); ctx.lineTo(W, H/2); ctx.stroke();

  // Vignette
  const vign = ctx.createRadialGradient(W/2, H/2, W*0.3, W/2, H/2, W*0.7);
  vign.addColorStop(0, 'transparent');
  vign.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = vign;
  ctx.fillRect(0, 0, W, H);

  // Magnification info overlay
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '11px Inter';
  ctx.textAlign = 'left';
  ctx.fillText(`${magnification * 10}× | ${db.short}`, 10, H - 10);
}

function drawBacteriaShape(ctx, shape, size, color1, color2, mag, seed) {
  const grd = ctx.createLinearGradient(-size, -size, size, size);
  grd.addColorStop(0, color1 + 'cc');
  grd.addColorStop(1, color2 + '99');

  switch (shape) {
    case 'coccus':
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
      // Membrane highlight
      if (mag >= 40) {
        ctx.beginPath();
        ctx.arc(-size * 0.3, -size * 0.3, size * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.fill();
      }
      break;

    case 'bacillus':
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 2.5, size, 0, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
      if (mag >= 40) {
        // Cell wall
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 2.5, size, 0, 0, Math.PI * 2);
        ctx.strokeStyle = color1 + 'aa';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Flagel
        ctx.beginPath();
        ctx.moveTo(-size * 2.5, 0);
        ctx.bezierCurveTo(-size * 4, -size * 2, -size * 5, size * 2, -size * 6.5, 0);
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      break;

    case 'spirillum':
      ctx.beginPath();
      for (let t = 0; t <= Math.PI * 4; t += 0.1) {
        const x = t * size * 0.4;
        const y = Math.sin(t) * size * 0.8;
        if (t === 0) ctx.moveTo(-size * 2.5 + x, y);
        else ctx.lineTo(-size * 2.5 + x, y);
      }
      ctx.strokeStyle = color1 + 'cc';
      ctx.lineWidth = size * 0.8;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.strokeStyle = color2 + '88';
      ctx.lineWidth = size * 0.35;
      ctx.stroke();
      break;

    case 'vibrio':
      ctx.beginPath();
      ctx.moveTo(-size * 2, size);
      ctx.quadraticCurveTo(0, -size * 1.5, size * 2.2, size * 0.5);
      ctx.strokeStyle = color1 + 'cc';
      ctx.lineWidth = size * 1.2;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.strokeStyle = color2 + '66';
      ctx.lineWidth = size * 0.5;
      ctx.stroke();
      if (mag >= 40) {
        // Flagel
        ctx.beginPath();
        ctx.moveTo(size * 2.2, size * 0.5);
        ctx.lineTo(size * 3.5, -size * 0.5);
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      break;
  }
}

function resetMicroscope() {
  AppState.microscope = { specimen: null, magnification: 4, zoom: 50, focus: 50, light: 70 };
  document.querySelectorAll('.specimen-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.lens-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.lens-btn[data-mag="4"]').classList.add('active');
  document.getElementById('zoomSlider').value = 50;
  document.getElementById('focusSlider').value = 50;
  document.getElementById('lightSlider').value = 70;
  document.getElementById('zoomValue').textContent = '50';
  document.getElementById('obsSpecimen').textContent = '-';
  document.getElementById('obsLens').textContent = '4×';
  document.getElementById('obsMag').textContent = '40×';
  document.getElementById('obsDescription').innerHTML = '<p>Pilih preparat dan atur parameter untuk mulai pengamatan.</p>';
  document.getElementById('identifyBtn').style.display = 'none';
  document.getElementById('identificationQuiz').style.display = 'none';
  document.getElementById('focusIcon').textContent = '';
  document.getElementById('focusText').textContent = 'Atur fokus menggunakan slider';
  document.getElementById('totalMag').textContent = '40×';
  drawMicroscopy();
}

function showIdentification() {
  const specimen = AppState.microscope.specimen;
  if (!specimen) return;
  const db = BACTERIA_DB[specimen];
  const quiz = document.getElementById('identificationQuiz');
  quiz.style.display = 'block';

  // Get 4 options including correct one
  const allKeys = Object.keys(BACTERIA_DB);
  const wrongKeys = allKeys.filter(k => k !== specimen).sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [specimen, ...wrongKeys].sort(() => Math.random() - 0.5);

  const optionsEl = document.getElementById('idOptions');
  optionsEl.innerHTML = '';
  const fb = document.getElementById('idFeedback');
  fb.innerHTML = '';

  options.forEach((key, i) => {
    const btn = document.createElement('button');
    btn.className = 'id-option';
    btn.textContent = `${String.fromCharCode(65 + i)}. ${BACTERIA_DB[key].name}`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.id-option').forEach(b => b.disabled = true);
      if (key === specimen) {
        if (typeof window.playAppSfx === 'function') window.playAppSfx('correct');
        btn.classList.add('correct');
        fb.innerHTML = `<div style="background:#d4f1e4;color:var(--primary-dark);padding:10px 14px;border-radius:8px;font-size:0.85rem"><strong>Benar!</strong> Itu memang <em>${db.name}</em>. ${db.desc}</div>`;
        AppState.identificationDone = true;
        checkBadges(AppState.progress, AppState.completedPages.size);
      } else {
        if (typeof window.playAppSfx === 'function') window.playAppSfx('error');
        btn.classList.add('wrong');
        document.querySelectorAll('.id-option').forEach(b => { if (b.textContent.includes(db.name)) b.classList.add('correct'); });
        fb.innerHTML = `<div style="background:#ffe0d9;color:#c0392b;padding:10px 14px;border-radius:8px;font-size:0.85rem"><strong>Belum tepat.</strong> Perhatikan bentuk dan susunannya. Jawaban yang benar adalah <em>${db.name}</em>. Bentuk: ${db.shape}.</div>`;
      }
    });
    optionsEl.appendChild(btn);
  });
}

// ==========================================
//  EXPERIMENT PAGE
// ==========================================
function initExperimentPage() {
  document.getElementById('expSpecimen').value = '';
  document.getElementById('expLens').value = '40';
  const ctx = document.getElementById('expCanvas').getContext('2d');
  ctx.fillStyle = '#001208';
  ctx.fillRect(0, 0, 200, 200);
  if (typeof syncExperimentStepper === 'function') syncExperimentStepper();
}

function updateExpLab() {
  const specimenKey = document.getElementById('expSpecimen').value;
  const lensVal = parseInt(document.getElementById('expLens').value);
  const canvas = document.getElementById('expCanvas');
  const ctx = canvas.getContext('2d');

  // Save to form fields
  if (specimenKey) {
    const db = BACTERIA_DB[specimenKey];
    document.getElementById('recSpecimen').value = db.name;
    document.getElementById('recMag').value = lensVal * 10 + '×';
    document.getElementById('recLens').value = lensVal + '×';
  }
  document.getElementById('recLens').value = lensVal + '×';
  document.getElementById('recMag').value = lensVal * 10 + '×';

  // Mini canvas
  ctx.clearRect(0, 0, 200, 200);
  ctx.fillStyle = '#001208';
  ctx.fillRect(0, 0, 200, 200);

  if (typeof syncExperimentStepper === 'function') syncExperimentStepper();
  if (!specimenKey) return;

  const db = BACTERIA_DB[specimenKey];
  const scale = lensVal / 20;

  ctx.save();
  for (let i = 0; i < 10; i++) {
    const seed = i * 141.4;
    const bx = 30 + (Math.sin(seed * 0.01) * 70) + 70;
    const by = 30 + (Math.cos(seed * 0.013) * 70) + 70;
    const bSize = 5 * scale * (0.8 + Math.sin(seed) * 0.2);
    ctx.save();
    ctx.translate(Math.max(15, Math.min(185, bx)), Math.max(15, Math.min(185, by)));
    ctx.rotate(seed * 0.3);
    ctx.globalAlpha = 0.8;
    drawSpecimenLensIcon(ctx, specimenKey, bSize, 0, db, lensVal, seed);
    ctx.restore();
  }
  ctx.restore();

  // Vignette
  const vign = ctx.createRadialGradient(100, 100, 70, 100, 100, 110);
  vign.addColorStop(0, 'transparent');
  vign.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = vign;
  ctx.fillRect(0, 0, 200, 200);
}

function addObservation() {
  const specimen = document.getElementById('recSpecimen').value.trim();
  const lens = document.getElementById('recLens').value.trim();
  const mag = document.getElementById('recMag').value.trim();
  const shape = document.getElementById('recShape').value;
  const notes = document.getElementById('recNotes').value.trim();

  if (!specimen) { alert('Isi nama preparat terlebih dahulu!'); return; }

  const obs = { id: Date.now(), specimen, lens, mag, shape, notes };
  AppState.observations.push(obs);
  renderObsTable();
  markPageComplete('experiment');

  // Clear form
  document.getElementById('recNotes').value = '';
  if (typeof syncExperimentStepper === 'function') syncExperimentStepper(6);
}

function renderObsTable() {
  const tbody = document.getElementById('obsTableBody');
  if (AppState.observations.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="7">Belum ada data. Tambahkan hasil pengamatan di atas.</td></tr>';
    return;
  }
  tbody.innerHTML = '';
  AppState.observations.forEach((obs, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${obs.specimen}</td>
      <td>${obs.lens}</td>
      <td>${obs.mag}</td>
      <td>${obs.shape}</td>
      <td>${obs.notes || '-'}</td>
      <td><button class="btn-remove" onclick="removeObs(${obs.id})">🗑️</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function removeObs(id) {
  AppState.observations = AppState.observations.filter(o => o.id !== id);
  renderObsTable();
  syncExperimentStepper();
}

function syncExperimentStepper(activeStepOverride) {
  const steps = document.querySelectorAll('#page-experiment .exp-step');
  if (!steps.length) return;
  const specEl = document.getElementById('expSpecimen');
  const shapeEl = document.getElementById('recShape');
  const notesEl = document.getElementById('recNotes');
  const hasSpec = !!(specEl && specEl.value);
  const hasId = !!((shapeEl && shapeEl.value) || (notesEl && notesEl.value.trim()));
  const hasObs = Array.isArray(AppState.observations) && AppState.observations.length > 0;

  // Tentukan tahap yang sudah selesai & tahap aktif saat ini
  let activeStep = activeStepOverride || 1;
  if (!activeStepOverride) {
    if (hasObs) activeStep = 6;
    else if (hasId) activeStep = 6;
    else if (hasSpec) activeStep = 5;
    else activeStep = 1;
  }

  steps.forEach(el => {
    const n = parseInt(el.dataset.step, 10);
    const isDone = (n === 1 && hasSpec) ||
                   ((n === 2 || n === 3 || n === 4) && hasSpec) ||
                   (n === 5 && (hasId || hasObs)) ||
                   (n === 6 && hasObs);
    el.classList.toggle('active', n === activeStep);
    el.classList.toggle('done', isDone && n !== activeStep);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const specEl = document.getElementById('expSpecimen');
  const lensEl = document.getElementById('expLens');
  const shapeEl = document.getElementById('recShape');
  const notesEl = document.getElementById('recNotes');
  if (specEl) specEl.addEventListener('change', () => syncExperimentStepper());
  if (lensEl) lensEl.addEventListener('change', () => syncExperimentStepper(4));
  if (shapeEl) shapeEl.addEventListener('change', () => syncExperimentStepper());
  if (notesEl) notesEl.addEventListener('input', () => syncExperimentStepper());

  const stepTargets = {
    1: 'expSpecimen',
    2: 'expLens',
    3: 'expLens',
    4: 'expCanvas',
    5: 'recShape',
    6: 'recNotes'
  };
  document.querySelectorAll('#page-experiment .exp-step').forEach(stepEl => {
    stepEl.addEventListener('click', () => {
      const n = parseInt(stepEl.dataset.step, 10);
      syncExperimentStepper(n);
      const targetId = stepTargets[n];
      const target = targetId ? document.getElementById(targetId) : null;
      if (target && typeof target.focus === 'function') target.focus();
    });
  });
});

// ==========================================
//  QUIZ
// ==========================================
let currentQuizType = null;
let currentQuestions = [];
let currentQIndex = 0;
let currentScore = 0;
let answeredWrong = [];

function startQuiz(type) {
  currentQuizType = type;
  currentQIndex = 0;
  currentScore = 0;
  answeredWrong = [];

  let questions;
  switch (type) {
    case 'pg':  questions = QUIZ_PG; break;
    case 'tf':  questions = QUIZ_TF.map(q => ({ ...q, opts: ['A. Benar', 'B. Salah'], ans: q.ans ? 0 : 1 })); break;
    case 'img': questions = QUIZ_IMG; break;
    default: questions = QUIZ_PG;
  }
  currentQuestions = [...questions].sort(() => Math.random() - 0.5);

  document.getElementById('quizIntro').style.display = 'none';
  document.getElementById('quizArea').style.display = 'block';
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('qTotal').textContent = currentQuestions.length;

  renderQuestion();
}

function renderQuestion() {
  const q = currentQuestions[currentQIndex];
  const qNum = document.getElementById('qNum');
  const qText = document.getElementById('questionText');
  const qOpts = document.getElementById('questionOptions');
  const qFb = document.getElementById('questionFeedback');
  const nextBtn = document.getElementById('nextQBtn');
  const pBar = document.getElementById('qProgressBar');

  qNum.textContent = currentQIndex + 1;
  pBar.style.width = ((currentQIndex / currentQuestions.length) * 100) + '%';
  document.getElementById('liveScore').textContent = currentScore;

  if (q.visualImg) {
    qText.innerHTML = `<span class="q-label">Soal ${currentQIndex + 1}</span><div class="quiz-question-with-visual"><div class="quiz-visual-box"><img src="${q.visualImg}" alt="${q.visualCaption || 'Visual soal'}" class="quiz-visual-img" />${q.visualCaption ? `<span class="quiz-visual-caption">${q.visualCaption}</span>` : ''}</div><div class="quiz-question-copy">${q.q}</div></div>`;
  } else {
    qText.innerHTML = `<span class="q-label">Soal ${currentQIndex + 1}</span><br>${q.q}${q.visual ? `<div style="margin-top:10px;font-size:1.2rem;letter-spacing:4px;color:var(--primary)">${q.visual}</div>` : ''}`;
  }

  qFb.style.display = 'none';
  nextBtn.style.display = 'none';
  qOpts.innerHTML = '';

  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'q-option';
    btn.innerHTML = `<span class="q-opt-label">${String.fromCharCode(65 + i)}.</span><span>${opt.replace(/^[A-D]\.\s*/,'')}</span>`;
    btn.addEventListener('click', () => answerQuestion(i, q, btn));
    qOpts.appendChild(btn);
  });
}

function answerQuestion(selectedIdx, q, selectedBtn) {
  document.querySelectorAll('.q-option').forEach(b => { b.classList.add('disabled'); b.disabled = true; });
  const isCorrect = selectedIdx === q.ans;
  const fb = document.getElementById('questionFeedback');
  const nextBtn = document.getElementById('nextQBtn');

  if (isCorrect) {
    if (typeof window.playAppSfx === 'function') window.playAppSfx('correct');
    selectedBtn.classList.add('selected-correct');
    currentScore += 10;
    document.getElementById('liveScore').textContent = currentScore;
    fb.className = 'question-feedback correct-fb';
    fb.innerHTML = `✅ <strong>Benar!</strong> ${q.feedback}`;
  } else {
    if (typeof window.playAppSfx === 'function') window.playAppSfx('error');
    selectedBtn.classList.add('selected-wrong');
    document.querySelectorAll('.q-option')[q.ans].classList.add('show-correct');
    fb.className = 'question-feedback wrong-fb';
    fb.innerHTML = `❌ <strong>Belum tepat.</strong> ${q.feedback}`;
    answeredWrong.push(q.topic || 'Umum');
  }

  fb.style.display = 'block';
  nextBtn.style.display = 'inline-flex';

  const isLast = currentQIndex >= currentQuestions.length - 1;
  nextBtn.textContent = isLast ? '📊 Lihat Hasil' : 'Lanjut →';
}

function nextQuestion() {
  currentQIndex++;
  if (currentQIndex >= currentQuestions.length) {
    showQuizResult();
  } else {
    renderQuestion();
  }
}

function showQuizResult() {
  document.getElementById('quizArea').style.display = 'none';
  document.getElementById('quizResult').style.display = 'block';

  const totalPossible = currentQuestions.length * 10;
  const scorePercent = Math.round((currentScore / totalPossible) * 100);
  AppState.lastQuizScore = scorePercent;
  AppState.quizScores.push(scorePercent);
  markPageComplete('quiz');
  checkBadges(AppState.progress, AppState.completedPages.size);

  let category, catClass, icon;
  if (scorePercent >= 90) { category = 'Sangat Baik 🌟'; catClass = 'sangat-baik'; icon = '🏆'; }
  else if (scorePercent >= 80) { category = 'Baik 👍'; catClass = 'baik'; icon = '🥈'; }
  else if (scorePercent >= 70) { category = 'Cukup 📚'; catClass = 'cukup'; icon = '📝'; }
  else { category = 'Perlu Belajar Lagi 💪'; catClass = 'perlu'; icon = '📖'; }

  document.getElementById('resultIcon').textContent = icon;
  document.getElementById('resultTitle').textContent = 'Hasil Belajar';
  document.getElementById('resultScore').textContent = `${scorePercent}/100`;
  document.getElementById('resultCategory').textContent = category;
  document.getElementById('resultCategory').className = `result-category ${catClass}`;

  const wrongTopics = [...new Set(answeredWrong)];
  const recEl = document.getElementById('resultRecommendations');
  if (wrongTopics.length > 0) {
    recEl.innerHTML = `<h4>💡 Disarankan mempelajari kembali:</h4><ul>${wrongTopics.map(t => `<li>✓ ${t}</li>`).join('')}</ul>`;
  } else {
    recEl.innerHTML = '<h4>🎉 Luar biasa! Kamu menguasai semua materi!</h4>';
  }
}

function retryQuiz() {
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizIntro').style.display = 'block';
}

// ==========================================
//  EVALUATION PAGE
// ==========================================
function updateEvaluationPage() {
  // Score
  const scoreEl = document.getElementById('evalScore');
  const catEl = document.getElementById('evalCategory');
  if (AppState.lastQuizScore !== null) {
    scoreEl.textContent = AppState.lastQuizScore + '/100';
    let cat;
    if (AppState.lastQuizScore >= 90) cat = 'Sangat Baik';
    else if (AppState.lastQuizScore >= 80) cat = 'Baik';
    else if (AppState.lastQuizScore >= 70) cat = 'Cukup';
    else cat = 'Perlu Belajar Lagi';
    catEl.textContent = cat;
  } else {
    scoreEl.textContent = '–';
    catEl.textContent = 'Belum mengerjakan kuis';
  }

  // Progress circle
  const pct = AppState.progress;
  const circle = document.getElementById('progressCircle');
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (pct / 100) * circumference;
  circle.style.strokeDashoffset = offset;
  document.getElementById('cpText').textContent = pct + '%';

  // Badges
  const badgesEl = document.getElementById('evalBadges');
  badgesEl.innerHTML = '';
  Object.entries(BADGE_DATA).forEach(([key, b]) => {
    const earned = AppState.badges[key];
    const div = document.createElement('div');
    div.className = 'eval-badge-item';
    div.innerHTML = `<span class="badge-emoji" style="opacity:${earned ? 1 : 0.28};filter:${earned ? 'none' : 'grayscale(100%)'}"><img class="badge-icon-img" src="${b.icon}" alt="${b.name}" loading="lazy" decoding="async" /></span><span class="badge-name">${b.name}</span>`;
    badgesEl.appendChild(div);
  });

  // Objectives
  const objEl = document.getElementById('evalObjectives');
  objEl.innerHTML = '';
  OBJECTIVES.forEach((obj, i) => {
    const div = document.createElement('div');
    div.className = 'eval-obj-item';
    const checked = AppState.objectivesChecked.has(i);
    div.innerHTML = `<span class="eval-obj-icon">${checked ? '✅' : '⭕'}</span><span>${obj}</span>`;
    objEl.appendChild(div);
  });

  // Recommendations
  if (AppState.lastQuizScore !== null && AppState.lastQuizScore < 80) {
    document.getElementById('evalRecommendations').style.display = 'block';
    const recList = document.getElementById('evalRecList');
    recList.innerHTML = '';
    const recs = [
      { text: 'Pelajari ulang materi Struktur Bakteri', page: 'material' },
      { text: 'Coba lagi simulasi Laboratorium Mikroskop', page: 'microscope' },
      { text: 'Kerjakan kuis dengan jenis soal berbeda', page: 'quiz' }
    ];
    recs.forEach(r => {
      const div = document.createElement('div');
      div.className = 'eval-rec-item';
      div.innerHTML = `${r.text} <button class="btn btn-sm btn-primary" onclick="navigateTo('${r.page}')" style="margin-left:auto">Pelajari</button>`;
      recList.appendChild(div);
    });
  }
  markPageComplete('evaluation');
}

// ==========================================
//  MATERIAL TAB LISTENERS
// ==========================================
function initMaterialPage() {
  document.querySelectorAll('.mat-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });
  initFeatureCards();
  initStructureDiagram();
  initShapesGrid();
  initDragDrop();
}

// ==========================================
//  MOBILE DRAWER
// ==========================================
function openDrawer() {
  document.getElementById('mobileDrawer').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}
function closeDrawer() {
  const d = document.getElementById('mobileDrawer');
  const o = document.getElementById('overlay');
  if (d) d.classList.remove('open');
  if (o) o.classList.remove('show');
}
function initMobileDrawer() {
  const hamburger = document.getElementById('hamburgerTop');
  if (hamburger) hamburger.addEventListener('click', openDrawer);

  // Drawer links
  document.querySelectorAll('#drawerLinks a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });

  // Top nav links
  document.querySelectorAll('.tn-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });
}

// ==========================================
//  DRAG OVER ZONE CLEANUP
// ==========================================
document.addEventListener('dragleave', e => {
  document.querySelectorAll('.dnd-zone').forEach(z => z.classList.remove('dragover'));
});

// ==========================================
//  CANVAS ANIMATION LOOP (bacteria movement)
// ==========================================
let canvasTime = 0;
function animateCanvas() {
  canvasTime += 0.02;
  if (AppState.currentPage === 'microscope' && AppState.microscope.specimen) {
    drawMicroscopyAnimated();
  } else if (AppState.currentPage === 'experiment' && document.getElementById('expSpecimen')?.value) {
    drawExpLabAnimated();
  }
  requestAnimationFrame(animateCanvas);
}

function drawExpLabAnimated() {
  const canvas = document.getElementById('expCanvas');
  if (!canvas || !canvas.getContext) return;
  const specimenKey = document.getElementById('expSpecimen')?.value;
  if (!specimenKey) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const lensVal = parseInt(document.getElementById('expLens')?.value || '40', 10);
  const db = BACTERIA_DB[specimenKey];
  if (!db) return;

  ctx.clearRect(0, 0, W, H);
  const gradient = ctx.createRadialGradient(W / 2, H / 2, 8, W / 2, H / 2, W / 2);
  gradient.addColorStop(0, 'hsl(160, 50%, 16%)');
  gradient.addColorStop(1, 'hsl(160, 40%, 6%)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);

  const scale = lensVal / 20;
  const speed = 0.4 / Math.max(0.5, scale);

  ctx.save();
  for (let i = 0; i < 10; i++) {
    const seed = i * 141.4;
    const bx = W / 2 + Math.sin(seed * 0.01 + canvasTime * speed) * W * 0.35;
    const by = H / 2 + Math.cos(seed * 0.013 + canvasTime * speed * 0.7) * H * 0.35;
    const cx = Math.max(15, Math.min(W - 15, bx));
    const cy = Math.max(15, Math.min(H - 15, by));
    const angle = seed * 0.3 + canvasTime * 0.3;
    const bSize = 5 * scale * (0.8 + Math.sin(seed) * 0.2);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.globalAlpha = 0.85;
    drawSpecimenLensIcon(ctx, specimenKey, bSize, 0, db, lensVal, seed);
    ctx.restore();
  }
  ctx.restore();

  const vign = ctx.createRadialGradient(100, 100, 70, 100, 100, 110);
  vign.addColorStop(0, 'transparent');
  vign.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = vign;
  ctx.fillRect(0, 0, W, H);
}

// Keyboard shortcuts for Quiz: A/B/C/D for options, Enter for Lanjut / Lihat Hasil
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = e.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (AppState.currentPage !== 'quiz') return;
  const quizArea = document.getElementById('quizArea');
  if (!quizArea || quizArea.style.display === 'none') return;

  if (e.key === 'Enter') {
    const nextBtn = document.getElementById('nextQBtn');
    if (nextBtn && nextBtn.style.display !== 'none') {
      e.preventDefault();
      nextBtn.click();
    }
    return;
  }

  if (currentQuizType !== 'pg' && currentQuizType !== 'img') return;

  const keyMap = { a: 0, b: 1, c: 2, d: 3 };
  const idx = keyMap[e.key.toLowerCase()];
  if (idx === undefined) return;

  const opts = document.querySelectorAll('#questionOptions .q-option');
  const targetBtn = opts[idx];
  if (targetBtn && !targetBtn.disabled && !targetBtn.classList.contains('disabled')) {
    e.preventDefault();
    targetBtn.click();
  }
});

function drawMicroscopyAnimated() {
  const canvas = document.getElementById('microscopyCanvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const { specimen, magnification, zoom, focus, light } = AppState.microscope;
  if (!specimen) return;

  const db = BACTERIA_DB[specimen];
  const lightNorm = light / 100;
  const bgLum = Math.floor(8 + lightNorm * 22);

  // Background
  const gradient = ctx.createRadialGradient(W/2, H/2, 10, W/2, H/2, W/2);
  gradient.addColorStop(0, `hsl(160, 50%, ${bgLum}%)`);
  gradient.addColorStop(1, `hsl(160, 40%, ${Math.max(bgLum-10, 2)}%)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);

  const quality = Math.abs(focus - 50);
  const bacteriaScale = (magnification / 4) * (1 + zoom / 150);
  const count = Math.max(2, Math.floor(20 / bacteriaScale));

  for (let i = 0; i < count; i++) {
    const seed = i * 137.5;
    const speed = 0.4 / bacteriaScale;
    const bx = W/2 + (Math.sin(seed * 0.01 + canvasTime * speed) * W * 0.35);
    const by = H/2 + (Math.cos(seed * 0.013 + canvasTime * speed * 0.7) * H * 0.35);
    const cx = Math.max(20, Math.min(W-20, bx));
    const cy = Math.max(20, Math.min(H-20, by));
    const angle = seed * 0.3 + canvasTime * 0.3;
    const bSize = 8 * bacteriaScale * (0.8 + Math.sin(seed) * 0.2);
    const alpha = lightNorm * 0.8 * Math.max(0.05, 1 - quality / 70);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.globalAlpha = Math.min(alpha, 1);
    drawSpecimenLensIcon(ctx, specimen, bSize, quality, db, magnification, seed);
    ctx.restore();
  }

  // Focus blur
  const blurPx = quality * 0.5;
  if (blurPx > 3) {
    ctx.fillStyle = `rgba(0,20,10,${Math.min(blurPx / 120, 0.65)})`;
    ctx.fillRect(0, 0, W, H);
  }

  // Crosshair
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(W/2, 0); ctx.lineTo(W/2, H); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, H/2); ctx.lineTo(W, H/2); ctx.stroke();

  // Vignette
  const vign = ctx.createRadialGradient(W/2, H/2, W*0.3, W/2, H/2, W*0.72);
  vign.addColorStop(0, 'transparent');
  vign.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vign;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.font = '11px Inter';
  ctx.textAlign = 'left';
  ctx.fillText(`${magnification * 10}× | ${db.short}`, 10, H - 10);
}

// ==========================================
//  MAIN INIT
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initBgBacteria();
  initMobileDrawer();
  initObjectivesPage();
  initMaterialPage();
  initMicroscopePage();
  initExperimentPage();

  // Start canvas animation
  animateCanvas();

  // Sync exp canvas initial state
  const expCtx = document.getElementById('expCanvas').getContext('2d');
  expCtx.fillStyle = '#001208';
  expCtx.fillRect(0, 0, 200, 200);

  // Hide top nav on landing page (start)
  const topNav = document.getElementById('topNav');
  if (topNav) topNav.classList.add('hidden');

  // Render initial landing badges (all locked)
  renderLandingBadges();
  updateMenuCardStatus();

  // CSS animation for badge toast
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(120%); opacity: 0; }
      to   { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);

  console.log('🔬 Dunia Bakteri – Hub Landing Structure loaded!');
});


// ==========================================
//  REDESIGN 3.0 - ENHANCEMENTS (aksesibilitas & pencarian cepat)
//  Tidak mengubah logika aplikasi yang sudah ada.
// ==========================================
const HERO_SEARCH_INDEX = {
  objectives: ['tujuan', 'kompetensi', 'capaian', 'objective'],
  material: ['materi', 'pengertian', 'ciri', 'struktur', 'dinding sel', 'kapsul', 'flagel', 'plasmid', 'ribosom', 'nukleoid', 'manfaat', 'merugikan', 'menguntungkan', 'patogen', 'prokariotik', 'video'],
  types: ['jenis', 'bentuk', 'coccus', 'kokus', 'bacillus', 'basil', 'spirillum', 'vibrio', 'lactobacillus', 'rhizobium', 'salmonella', 'escherichia', 'e. coli', 'staphylococcus', 'streptococcus'],
  microscope: ['mikroskop', 'lab', 'laboratorium', 'lensa', 'zoom', 'fokus', 'preparat', 'pembesaran'],
  experiment: ['eksperimen', 'praktikum', 'pengamatan', 'tabel', 'catatan'],
  quiz: ['kuis', 'soal', 'latihan', 'quiz', 'tes'],
  evaluation: ['evaluasi', 'skor', 'nilai', 'badge', 'progress', 'hasil'],
  references: ['referensi', 'sumber', 'pustaka', 'buku', 'profil', 'tentang']
};

function heroSearch() {
  const input = document.getElementById('heroSearchInput');
  const msg = document.getElementById('heroSearchMsg');
  const q = (input ? input.value : '').trim().toLowerCase();
  if (!q) { if (msg) msg.textContent = 'Ketik kata kunci, misalnya "mikroskop" atau "coccus".'; return; }
  const hit = Object.keys(HERO_SEARCH_INDEX).find(page =>
    HERO_SEARCH_INDEX[page].some(k => k.includes(q) || q.includes(k)));
  if (hit) {
    if (msg) msg.textContent = '';
    navigateTo(hit);
  } else if (msg) {
    msg.textContent = 'Topik "' + input.value.trim() + '" belum ditemukan. Coba kata kunci lain atau pilih dari daftar topik.';
  }
}

(function initRedesignEnhancements() {
  const FILTER_MAP = {
    teori: ['objectives', 'material', 'types', 'references'],
    praktik: ['microscope', 'experiment'],
    evaluasi: ['quiz', 'evaluation']
  };

  function setup() {
    // Kartu modul: dapat diakses keyboard
    document.querySelectorAll('.menu-card').forEach(card => {
      const title = card.querySelector('.mc-body h3');
      card.setAttribute('role', 'link');
      card.setAttribute('tabindex', '0');
      if (title) card.setAttribute('aria-label', 'Buka modul ' + title.textContent.trim());
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
      });
    });

    // Filter modul
    document.querySelectorAll('.ms-filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const f = tab.dataset.filter || 'all';
        document.querySelectorAll('.ms-filter-tab').forEach(t => {
          const on = t === tab;
          t.classList.toggle('active', on);
          t.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        document.querySelectorAll('.menu-card').forEach(card => {
          const show = f === 'all' || (FILTER_MAP[f] || []).includes(card.dataset.page);
          card.style.display = show ? '' : 'none';
        });
      });
    });

    // Jumlah soal kuis sesuai data sebenarnya
    const stat = document.getElementById('statQuizCount');
    if (stat) {
      const n = (typeof QUIZ_PG !== 'undefined' ? QUIZ_PG.length : 0)
              + (typeof QUIZ_TF !== 'undefined' ? QUIZ_TF.length : 0)
              + (typeof QUIZ_IMG !== 'undefined' ? QUIZ_IMG.length : 0);
      if (n > 0) stat.textContent = n;
    }

    // Tombol drawer: label & status
    const drawer = document.getElementById('mobileDrawer');
    if (drawer) { drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-label', 'Menu navigasi'); }
    const closeBtn = document.querySelector('.drawer-header button');
    if (closeBtn) { closeBtn.setAttribute('type', 'button'); closeBtn.setAttribute('aria-label', 'Tutup menu'); }
    const burger = document.getElementById('hamburgerTop');
    if (burger) { burger.setAttribute('type', 'button'); burger.setAttribute('aria-label', 'Buka menu navigasi'); }

    // Daftar tab: sampaikan status aktif ke pembaca layar
    document.querySelectorAll('.mat-tab, .type-tab').forEach(t => t.setAttribute('type', 'button'));

    // Pindahkan fokus ke judul halaman setelah navigasi
    const origNavigate = window.navigateTo;
    window.navigateTo = function (pageId) {
      origNavigate.apply(this, arguments);
      document.querySelectorAll('.tn-link').forEach(l => { if (l.dataset.page === pageId) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current'); });
      const h = document.querySelector('#page-' + pageId + ' h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    };
    // Judul dokumen mengikuti halaman
    // (tidak diubah agar perilaku lama tetap sama)
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();


// ==========================================
//  TEMA: Light Glass / Dark Glass
//  Kunci localStorage: dunia-bakteri-theme ("light" | "dark")
// ==========================================
(function initThemeSwitcher() {
  const KEY = 'dunia-bakteri-theme';
  const root = document.documentElement;
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() { try { const t = localStorage.getItem(KEY); return (t === 'light' || t === 'dark') ? t : null; } catch (e) { return null; } }
  function current() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function syncControls(theme) {
    const toDark = theme === 'light';                       // aksi tombol = pindah ke tema sebaliknya
    const label = toDark ? 'Ganti ke mode gelap' : 'Ganti ke mode terang';
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#111514' : '#F5EBDD');
  }

  function apply(theme, persist, animate) {
    if (animate && root.getAttribute('data-motion') !== 'reduce') {
      root.classList.add('theme-switching');
      clearTimeout(apply._t);
      apply._t = setTimeout(() => root.classList.remove('theme-switching'), 450);
    }
    root.setAttribute('data-theme', theme);
    if (persist) { try { localStorage.setItem(KEY, theme); } catch (e) { /* mode privat: abaikan */ } }
    syncControls(theme);
  }

  function setup() {
    syncControls(current());
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => apply(current() === 'dark' ? 'light' : 'dark', true, true));
    });
    // Ikuti perubahan tema sistem selama pengguna belum memilih manual
    if (mq && mq.addEventListener) mq.addEventListener('change', e => { if (!stored()) apply(e.matches ? 'dark' : 'light', false, true); });
    // Sinkron antar tab
    window.addEventListener('storage', e => { if (e.key === KEY && (e.newValue === 'light' || e.newValue === 'dark')) apply(e.newValue, false, true); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();


// ==========================================
//  AUDIO SYSTEM: BGM & SOUND EFFECTS (SFX)
//  - BGM: asset/bgm/Science _ Background Music.mp3
//  - Button Click: asset/bgm/button.mp3
//  - Quiz Correct: asset/bgm/correct.mp3
//  - Quiz Wrong: asset/bgm/error.mp3
// ==========================================
(function initAudioSystem() {
  if (typeof window.Audio !== 'function') return;

  const BGM_SRC = encodeURI('asset/bgm/Science _ Background Music.mp3');
  const SFX_SRCS = {
    button: 'asset/bgm/button.mp3',
    correct: 'asset/bgm/correct.mp3',
    error: 'asset/bgm/error.mp3'
  };

  let bgm = null;
  let bgmMuted = false;
  let bgmStarted = false;
  const sfxPool = {};

  function createAudio(src, vol, loop) {
    try {
      const a = new Audio(src);
      a.preload = 'auto';
      a.volume = vol;
      a.loop = !!loop;
      return a;
    } catch (e) {
      return null;
    }
  }

  function playSfx(name) {
    const src = SFX_SRCS[name];
    if (!src) return;
    try {
      let a = sfxPool[name];
      if (!a) {
        a = createAudio(src, name === 'button' ? 0.55 : 0.75, false);
        sfxPool[name] = a;
      }
      if (!a) return;
      a.currentTime = 0;
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {}
  }

  window.playAppSfx = playSfx;

  function updateBgmBtn(btn) {
    if (!btn) return;
    const playing = bgm && !bgm.paused && !bgmMuted;
    btn.innerHTML = playing ? '<span aria-hidden="true">🔊</span><span class="bgm-fab-text">Musik</span>' : '<span aria-hidden="true">🔇</span><span class="bgm-fab-text">Musik</span>';
    btn.setAttribute('aria-label', playing ? 'Matikan musik latar (BGM)' : 'Nyalakan musik latar (BGM)');
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.classList.toggle('is-muted', !playing);
  }

  function tryStartBgm(fab) {
    if (bgmMuted) return;
    if (!bgm) {
      bgm = createAudio(BGM_SRC, 0.32, true);
    }
    if (!bgm) return;
    try {
      const p = bgm.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          bgmStarted = true;
          updateBgmBtn(fab);
        }).catch(() => {
          updateBgmBtn(fab);
        });
      } else {
        bgmStarted = true;
        updateBgmBtn(fab);
      }
    } catch (e) {}
  }

  function setupAudio() {
    // Preload SFX
    Object.keys(SFX_SRCS).forEach(k => {
      sfxPool[k] = createAudio(SFX_SRCS[k], k === 'button' ? 0.55 : 0.75, false);
    });

    // Buat tombol kontrol BGM melayang (Liquid Glass Pill)
    let fab = document.getElementById('bgmToggleFab');
    if (!fab && document.body) {
      fab = document.createElement('button');
      fab.type = 'button';
      fab.id = 'bgmToggleFab';
      fab.className = 'bgm-toggle-fab';
      document.body.appendChild(fab);
    }
    updateBgmBtn(fab);

    if (fab) {
      fab.addEventListener('click', () => {
        if (!bgm) bgm = createAudio(BGM_SRC, 0.32, true);
        if (!bgm) return;
        if (bgm.paused || bgmMuted) {
          bgmMuted = false;
          tryStartBgm(fab);
        } else {
          bgmMuted = true;
          try { bgm.pause(); } catch (e) {}
          updateBgmBtn(fab);
        }
      });
    }

    // Coba putar BGM saat halaman siap; jika diblokir kebijakan autoplay browser, putar pada interaksi pertama
    tryStartBgm(fab);
    const unlockBgm = () => {
      if (!bgmStarted && !bgmMuted) {
        tryStartBgm(fab);
      }
      if (bgmStarted) {
        document.removeEventListener('pointerdown', unlockBgm, true);
        document.removeEventListener('keydown', unlockBgm, true);
      }
    };
    document.addEventListener('pointerdown', unlockBgm, true);
    document.addEventListener('keydown', unlockBgm, true);

    // Efek suara klik tombol untuk seluruh tombol & elemen interaktif (kecuali opsi jawaban kuis yang punya suara benar/salah sendiri)
    const BTN_SELECTOR = 'button, .btn, .menu-card, .tn-link, .drawer-links a, .site-footer a, .mat-tab, .type-tab, .ms-filter-tab, .specimen-btn, .lens-btn, .objective-item, .feature-card, .shape-card, .quiz-type-card, .legend-item, .struct-hot, .micro-hot';
    document.addEventListener('click', e => {
      if (!e.target || typeof e.target.closest !== 'function') return;
      // Jangan tumpuk button.mp3 saat memilih opsi jawaban kuis/identifikasi (agar correct.mp3 / error.mp3 terdengar jelas)
      if (e.target.closest('.q-option, .id-option')) return;
      if (e.target.closest(BTN_SELECTOR)) {
        playSfx('button');
      }
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupAudio);
  else setupAudio();
})();
