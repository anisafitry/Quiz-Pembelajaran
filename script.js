// --------- UTIL ---------
const $ = sel => document.querySelector(sel);
const shuffle = arr => arr.map(x=>[Math.random(),x])
    .sort((a,b)=>a[0]-b[0])
    .map(x=>x[1]);

// Set background berdasarkan level
const setBg = () => {
  let pal;
  if (player.level === "easy") {
    pal = [
      ['#a1c4fd','#c2e9fb'],
      ['#fbc2eb','#a6c1ee'],
      ['#84fab0','#8fd3f4'],
      ['#ffecd2','#fcb69f'],
      ['#fad0c4','#ffd1ff'],
    ];
  } else if (player.level === "medium") {
    pal = [
      ['#ffffff','#f0f0f0'],
      ['#f7f7f7','#d9d9d9'],
      ['#eaeaea','#cccccc']
    ];
  } else {
    pal = [
      ['#0f2027','#203a43'],
      ['#232526','#414345'],
      ['#141e30','#243b55']
    ];
  }
  const [a,b] = pal[Math.floor(Math.random()*pal.length)];
  document.body.style.background = `linear-gradient(135deg, ${a}, ${b})`;
};

// --------- DATA 15 SOAL / LEVEL ---------
const BANK = {
  easy: [
    {q:"Ibu kota Indonesia adalah ...", a:["Bandung","Jakarta","Medan","Surabaya"], c:"Jakarta"},
    {q:"2 + 5 = ...", a:["6","7","8","9"], c:"7"},
    {q:"Bahasa Inggris dari 'buku' adalah ...", a:["book","back","bank","bake"], c:"book"},
    {q:"Planet terdekat dari Matahari adalah ...", a:["Bumi","Venus","Merkurius","Mars"], c:"Merkurius"},
    {q:"Hasil 9 − 3 = ...", a:["5","6","7","8"], c:"6"},
    {q:"Hewan yang bisa terbang adalah ...", a:["Ikan","Burung","Kucing","Sapi"], c:"Burung"},
    {q:"Simbol kimia air adalah ...", a:["O2","H2O","CO2","NaCl"], c:"H2O"},
    {q:"Gunung tertinggi di dunia ...", a:["Everest","Elbrus","Denali","Kilimanjaro"], c:"Everest"},
    {q:"Warna bendera Jepang ...", a:["Merah-Biru","Putih-Merah","Putih dengan lingkaran merah","Hitam-Putih"], c:"Putih dengan lingkaran merah"},
    {q:"Bahasa markah untuk struktur halaman web ...", a:["HTML","Python","C++","SQL"], c:"HTML"},
    {q:"Hari kemerdekaan RI diperingati tiap ...", a:["1 Juni","17 Agustus","20 Mei","1 Juli"], c:"17 Agustus"},
    {q:"20% dari 50 adalah ...", a:["5","10","15","20"], c:"10"},
    {q:"Perangkat untuk mengetik di komputer ...", a:["Monitor","Mouse","Keyboard","Speaker"], c:"Keyboard"},
    {q:"Hasil 3 × 4 = ...", a:["7","10","12","14"], c:"12"},
    {q:"Ibu kota Jepang adalah ...", a:["Osaka","Tokyo","Kyoto","Nagoya"], c:"Tokyo"},
  ],
  medium: [
    {q:"12 × 8 = ...", a:["86","88","94","96"], c:"96"},
    {q:"Semua A adalah B. Semua B adalah C. Maka semua A adalah ...", a:["C","B saja","Bukan C","Tidak dapat disimpulkan"], c:"C"},
    {q:"Bahasa resmi Brasil adalah ...", a:["Spanyol","Portugis","Prancis","Inggris"], c:"Portugis"},
    {q:"1/2 + 1/3 = ...", a:["5/6","2/5","3/5","4/6"], c:"5/6"},
    {q:"Bilangan prima terkecil adalah ...", a:["0","1","2","3"], c:"2"},
    {q:"Protokol web untuk transfer halaman ...", a:["FTP","SMTP","HTTP","SSH"], c:"HTTP"},
    {q:"Akar kuadrat dari 196 ...", a:["12","13","14","15"], c:"14"},
    {q:"Negara dengan populasi terbesar (2020-an) ...", a:["AS","India","Tiongkok","Indonesia"], c:"India"},
    {q:"Di komputer, 1 byte = ... bit", a:["4","8","16","32"], c:"8"},
    {q:"Rumus luas lingkaran ...", a:["πr²","2πr","πd","r²"], c:"πr²"},
    {q:"Bahasa pemrograman yang berjalan di browser ...", a:["JavaScript","Java","C","Go"], c:"JavaScript"},
    {q:"Hasil 15% dari 200 ...", a:["20","25","30","35"], c:"30"},
    {q:"GPU dipakai terutama untuk ...", a:["Jaringan","Grafis & paralel","Penyimpanan","Input"], c:"Grafis & paralel"},
    {q:"Satuan SI untuk kuat arus ...", a:["Volt","Ohm","Ampere","Watt"], c:"Ampere"},
    {q:"Logika: Jika hujan maka jalan basah. Jalan basah. Maka ...", a:["Pasti hujan","Mungkin faktor lain","Tidak mungkin hujan","Selalu panas"], c:"Mungkin faktor lain"},
  ],
  hard: [
    {q:"Log 2 dari 1024 (log₂ 1024) = ...", a:["8","9","10","11"], c:"10"},
    {q:"Kompleksitas waktu quicksort rata-rata ...", a:["O(n)","O(n log n)","O(n²)","O(log n)"], c:"O(n log n)"},
    {q:"Bilangan Fibonacci ke-10 dengan F1=1,F2=1 adalah ...", a:["34","55","89","21"], c:"55"},
    {q:"IPv6 memiliki panjang alamat ... bit", a:["32","64","96","128"], c:"128"},
    {q:"Limit: lim x→0 (sin x)/x = ...", a:["0","1","Tak hingga","Tidak ada"], c:"1"},
    {q:"Determinannya |1 2; 3 4| =", a:["-2","-1","2","1"], c:"-2"},
    {q:"Machine learning: overfitting ditandai ...", a:["Akurasi train tinggi, test rendah","Train & test sama","Keduanya rendah","Semua salah"], c:"Akurasi train tinggi, test rendah"},
    {q:"Bilangan prima terbesar di antara ini ...", a:["87","89","91","93"], c:"89"},
    {q:"Konversi biner 1101 ke desimal ...", a:["11","12","13","14"], c:"13"},
    {q:"Turunan d/dx (x³) =", a:["3x²","x²","2x","x³"], c:"3x²"},
    {q:"Algoritma Dijkstra digunakan untuk ...", a:["Sorting","Pencarian jalur terpendek","Pencarian string","Kompresi"], c:"Pencarian jalur terpendek"},
    {q:"π (pi) kira-kira ...", a:["2.71","3.14","1.41","1.61"], c:"3.14"},
    {q:"Matrix identitas berukuran n memiliki diagonal utama ...", a:["Semua 0","Semua 1","Campur 0 dan 1","Negatif"], c:"Semua 1"},
    {q:"Enkripsi simetris memakai ...", a:["Kunci publik & privat","Satu kunci yang sama","Tanpa kunci","Sidik jari"], c:"Satu kunci yang sama"},
    {q:"Notasi big-O untuk pencarian biner ...", a:["O(n)","O(n²)","O(log n)","O(1)"], c:"O(log n)"},
  ]
};

// --------- STATE ---------
let player = { name:"", gender:"", level:"easy" };
let score = 0;
let idx = 0;
let questions = [];

// --------- ELEMENTS ---------
const startSec = $('#start');
const quizSec  = $('#quiz');

const namaInp  = $('#nama');
const genderSel= $('#gender');
const levelSel = $('#level');
const btnStart = $('#btnStart');

const hudName  = $('#hudName');
const hudLevel = $('#hudLevel');
const hudCount = $('#hudCount');
const hudScore = $('#hudScore');
const bar      = $('#bar');

const qEl      = $('#question');
const ansEl    = $('#answers');
const btnNext  = $('#btnNext');
const btnRestart = $('#btnRestart');

// --------- FLOW ---------
btnStart.addEventListener('click', () => {
  const name = namaInp.value.trim();
  const gender = genderSel.value;
  const level = levelSel.value;

  if (!name || !gender || !level) {
    alert('Mohon isi Nama, Jenis Kelamin, dan Level terlebih dahulu.');
    return;
  }

  player = { name, gender, level };
  beginQuiz();
});

btnNext.addEventListener('click', () => {
  idx++;
  if (idx < questions.length) {
    renderQuestion(true);
  } else {
    finish();
  }
});

btnRestart.addEventListener('click', () => location.reload());

// --------- FUNCTIONS ---------
function beginQuiz(){
  questions = shuffle([...BANK[player.level]]).slice(0, 15).map(q => {
    const opts = shuffle([...q.a]);
    return { q: q.q, a: opts, key: q.c };
  });

  score = 0; idx = 0;
  startSec.classList.add('hidden');
  quizSec.classList.remove('hidden');

  hudName.textContent = player.name;
  hudLevel.textContent = player.level.toUpperCase();
  hudScore.textContent = '0';
  bar.style.width = '0%';

  renderQuestion();
}

function renderQuestion(animate=false){
  setBg();
  btnNext.disabled = true;
  qEl.textContent = questions[idx].q;
  if (animate) { qEl.style.animation = 'none'; void qEl.offsetWidth; qEl.style.animation='fadeUp .3s ease both'; }

  ansEl.innerHTML = '';
  questions[idx].a.forEach((opt,i) => {
    const b = document.createElement('button');
    b.className = 'btn';
    b.textContent = opt;
    b.onclick = () => pickAnswer(b);
    ansEl.appendChild(b);
  });

  hudCount.textContent = `${idx+1}/15`;
  bar.style.width = `${(idx/15)*100}%`;
}

function pickAnswer(btn){
  const key = questions[idx].key;
  const correctIndex = questions[idx].a.indexOf(key);

  [...ansEl.children].forEach((b,i)=>{
    b.disabled = true;
    if (i === correctIndex) b.classList.add('correct');
  });

  if (btn.textContent === key){
    score += 1;
    hudScore.textContent = String(score);
  } else {
    btn.classList.add('wrong');
  }

  btnNext.disabled = false;
}

function finish(){
  bar.style.width = '100%';
  const percent = Math.round((score/15)*100);
  alert(`Hai ${player.name}, skor kamu ${percent}/100`);
  btnNext.classList.add('hidden');
  btnRestart.classList.remove('hidden');
  qEl.textContent = 'Kuis selesai! Kamu bisa mulai ulang untuk set soal baru.';
  ansEl.innerHTML = '';
}

// --------- INIT ---------
setBg();
