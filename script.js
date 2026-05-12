// Data pertanyaan (Menggunakan array of objects)
const questions = [
    {
        image : "Kota Jakarta.jpg", //menyimpan gambar yang akan ditampilkan
        question: "Ibukota Indonesia adalah?",//Pertanyaan
        answers: ["Bandung", "Jakarta", "Surabaya", "Medan"],//Pilihan jawaban
        correct: 1//Jawaban yg benar (berdasarkan index)
    },
    {
        image : "Math.png",
        question: "Luas persegi panjang dengan panjang 10 cm dan lebar 5 cm adalah …",
        answers: ["50", "25", "15", "10"],
        correct: 0
    },
    {
        image : "Tidur.avif",
        question: "Durasi tidur yang disarankan untuk orang dewasa adalah?",
        answers: ["4-6 jam", "6-8 jam", "8-10 jam", "10-12 jam"],
        correct: 1
    },
    {
        image : "Jupiter.jpg",
        question: "Planet terbesar yang ada di tata surya?",
        answers: ["Bumi", "Mars", "Jupiter", "Venus"],
        correct: 2
    },
    {
        image : "Hewan.jpg",
        question: "Cheetah adalah hewan tercepat di darat, kecepatannya bisa mencapai maksimal?",
        answers: ["100 km/jam", "120 km/jam", "140 km/jam", "160 km/jam"],
        correct: 1
    },
    {
        image : "Mendidih.jpg",
        question: "Air mendidih pada suhu?",
        answers: ["90°C", "100°C", "120°C", "80°C"],
        correct: 1
    },
    {
        image : "HTML.png",
        question: "Bahasa HTML digunakan untuk?",
        answers: ["Database", "Struktur Web", "Server", "AI"],
        correct: 1
    },
    {
        image : "CSS.png",
        question: "CSS digunakan untuk?",
        answers: ["Logic", "Styling", "Database", "Server"],
        correct: 1
    },
    {
        image : "JS.png",
        question: "JavaScript digunakan untuk?",
        answers: ["Styling", "Interaksi", "Database", "Hosting"],
        correct: 1
    },
    {
        image : "Buku.png",
        question: "Jika harga 1 buku Rp2.000, maka 15 buku harganya …",
        answers: ["Rp30.000", "Rp20.000", "Rp15.000", "Rp25.000"],
        correct: 0
    }
];

// const questions = [
//     {
//         question: "Ibukota Indonesia adalah?",
//         answers: ["Bandung", "Jakarta", "Surabaya", "Medan"],
//         correct: 1
//     },
//     {
//         question: "2 + 5 = ?",
//         answers: ["5", "6", "7", "8"],
//         correct: 2
//     },
//     {
//         question: "Warna langit?",
//         answers: ["Merah", "Hijau", "Biru", "Kuning"],
//         correct: 2
//     }
// ];

let currentQuestion = 0; // Menyimpan indeks pertanyaan saat ini
let score = 0;// Menyimpan skor pengguna
let timer;// Menyimpan interval timer
let timeLeft = 10;// Menyimpan waktu yang tersisa untuk menjawab

const startBtn = document.getElementById("start-btn");// Mengambil elemen tombol mulai dari DOM
const quizBox = document.getElementById("quiz-box");// Mengambil elemen kotak kuis dari DOM
const startScreen = document.getElementById("start-screen");// Mengambil elemen layar awal dari DOM
const questionEl = document.getElementById("question");// Mengambil elemen pertanyaan dari DOM
const answersEl = document.getElementById("answers");// Mengambil elemen jawaban dari DOM
const nextBtn = document.getElementById("next-btn");// Mengambil elemen tombol berikutnya dari DOM
const resultBox = document.getElementById("result-box");// Mengambil elemen kotak hasil dari DOM
const scoreEl = document.getElementById("score");// Mengambil elemen skor dari DOM
const timerEl = document.getElementById("timer");// Mengambil elemen timer dari DOM
const questionNumber = document.getElementById("question-number");// Mengambil elemen nomor pertanyaan dari DOM
const questionImage = document.getElementById("question-image");// Mengambil elemen gambar pertanyaan dari DOM

startBtn.onclick = startQuiz;//menambahkan event listener tombol mulai
nextBtn.onclick = nextQuestion;//menambahkan event listener tombol berikutnya

//-- Fungsi untuk mengacak urutan pertanyaan dan jawaban
/*
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        
        // Tukar posisi
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startQuiz() {
    startScreen.classList.add("hidden");
    quizBox.classList.remove("hidden");

    shuffleArray(questions); // ✅ acak pertanyaan

    currentQuestion = 0;
    score = 0;

    loadQuestion();
}
*/

function startQuiz() {// Fungsi untuk memulai kuis
    startScreen.classList.add("hidden");//Menyembunykan layar awal
    quizBox.classList.remove("hidden");//Menampilkan kotak kuis
    currentQuestion = 0;// Mengatur ulang indeks pertanyaan
    score = 0;// Mengatur ulang skor
    loadQuestion();// Memuat pertanyaan pertama
}

function loadQuestion() {// Fungsi ketika memuat pertanyaan
    resetState();//Mereset tampilan pertanyaan dan jawaban
    let q = questions[currentQuestion];//mengambil pertanyaan dari array

    if (q.image) {// Jika pertanyaan memiliki gambar
        questionImage.src = q.image;//menampilkan gambar dari array penyimpanan
        questionImage.style.display = "block";//menampilkan gambar
    } else {//jika pertanyaan tidak memiliki gambar
        questionImage.style.display = "none";//menyembunyikan gambar
    }

    questionEl.innerText = q.question;//Menampilkan pertanyaan
    questionNumber.innerText = `Soal ${currentQuestion + 1}/${questions.length}`;//Menampilkan nomor pertanyaan berdasarkan index + 1
    
    q.answers.forEach((answer, index) => {//looping untuk memuat tombol jawaban
        const btn = document.createElement("button");//Membuat elemen tombol untuk setiap jawaban
        btn.innerText = answer;//Menampilkan teks jawaban pada tombol
        btn.classList.add("answer-btn");//Menambahkan kelas untuk styling tombol
        btn.onclick = () => selectAnswer(index, btn);//event listener untuk memilih jawaban
        answersEl.appendChild(btn);//Menambahkan tombol jawaban ke dalam elemen jawaban
    });
    /*
    // -- Fungsi untuk mengacak urutan jawaban
    let shuffledAnswers = q.answers.map((answer, index) => ({
    text: answer,
    isCorrect: index === q.correct
    }));

    // Shuffle
    shuffledAnswers.sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach((item) => {
        const btn = document.createElement("button");
        btn.innerText = item.text;
        btn.classList.add("answer-btn");

        // Simpan info benar/salah langsung di tombol
        btn.dataset.correct = item.isCorrect;

        btn.onclick = () => selectAnswer(btn);

        answersEl.appendChild(btn);
    });*/
    
    startTimer();//memulai timer dalam setiap pertanyaan
}

function resetState() {//fungsi mereset tampilan pertanyaan & jawaban
    nextBtn.classList.add("hidden");//Menyembunyikan tombol berikutnya
    answersEl.innerHTML = "";//Menghapus tombol jawaban sebelumnya
    questionImage.style.display = "none";//Menyembunyikan gambar pertanyaan
    clearInterval(timer);//Menghentikan timer jika masih berjalan
    timeLeft = 10;//mereset ulang waktu yang tersisa menjadi 10 karena pertanyaan baru
    timerEl.innerText = "⏱️ 10";//tampilan timer diatur ulang ke 10 detik untuk setiap pertanyaan baru
}

function startTimer() { //fungsi timer 
    timer = setInterval(() => {//Menjalankan fungsi setiap 1000ms (1 detik)
        timeLeft--;//timer berkurang (countdown)
        timerEl.innerText = `⏱️ ${timeLeft}`; //tampilan timer berkurang setiap detik

        if (timeLeft <= 0) {//kondisi jika waktu habis
            clearInterval(timer);//Menghentikan timer
            showCorrectAnswer();//menampilkan jawaban benar
        }
    }, 1000);//Interval timer diatur ke 1000ms (1 detik)
}

function selectAnswer(index, btn) {//fungsi ketika memilih jawaban
    clearInterval(timer);//Menghentikan timer saat jawaban dipilih
    const correctIndex = questions[currentQuestion].correct;//Memilih jawaban berdasarkan index yang benar dari array

    if (index === correctIndex) {//kondisi jika jawaban benar
        btn.classList.add("correct");//Menambahkan kelas untuk styling jawaban benar
        score++;//Menambahkan skor jika jawaban benar
    } else {//kondisi jika jawaban salah
        btn.classList.add("wrong");//Menambahkan kelas untuk styling jawaban salah
    }

    showCorrectAnswer();//Menampilkan jawaban yang benar setelah memilih jawaban atau waktu habis
}
/*function selectAnswer(btn) {
    clearInterval(timer);

    const isCorrect = btn.dataset.correct === "true";

    if (isCorrect) {
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");
    }

    showCorrectAnswer();
}
*/
function showCorrectAnswer() {//fungsi untuk menampilkan jawaban yang benar
    const correctIndex = questions[currentQuestion].correct;//Mengambil index jawaban yang benar dari array
    const buttons = answersEl.children;//Mengambil semua tombol jawaban yang ada di DOM

    for (let i = 0; i < buttons.length; i++) {//Looping untuk menandai jawaban yang benar dan menonaktifkan semua tombol jawaban
        if (i === correctIndex) {//kondisi jika index tombol sama dengan index jawaban yang benar
            buttons[i].classList.add("correct");//Menambahkan kelas untuk styling jawaban benar
        }
        buttons[i].disabled = true;//Menonaktifkan semua tombol jawaban setelah memilih jawaban atau waktu habis
    }

    nextBtn.classList.remove("hidden");//Menampilkan tombol berikutnya setelah memilih jawaban atau waktu habis
}
/*function showCorrectAnswer() {
    const buttons = answersEl.children;

    for (let btn of buttons) {
        if (btn.dataset.correct === "true") {
            btn.classList.add("correct");
        }
        btn.disabled = true;
    }

    nextBtn.classList.remove("hidden");
}
*/
function nextQuestion() {//fungsi untuk melanjutkan ke pertanyaan berikutnya
    currentQuestion++;//Meningkatkan indeks pertanyaan untuk memuat pertanyaan berikutnya

    if (currentQuestion < questions.length) {//kondisi jika masih ada pertanyaan yang tersisa
        loadQuestion();//Memuat pertanyaan berikutnya
    } else {//kondisi jika semua pertanyaan sudah dijawab
        showResult();//Menampilkan hasil akhir setelah semua pertanyaan dijawab
    }
}

function showResult() {//fungsi untuk menampilkan hasil akhir
    quizBox.classList.add("hidden");//Menyembunyikan kotak kuis
    resultBox.classList.remove("hidden");//Menampilkan kotak hasil
    resultBox.style.borderRadius = "10px";//Menambahkan styling border radius pada kotak hasil
    resultBox.style.padding = "20px";//Menambahkan styling padding pada kotak hasil
    scoreEl.innerText = `Skor: ${score} / ${questions.length}`;//Menampilkan skor akhir berdasarkan jumlah pertanyaan yang benar dan total pertanyaan
    if (score >= questions.length *0.7){
        resultBox.style.backgroundColor = "#4CAF50";//Warna hijau untuk skor 70% ke atas
        scoreEl.innerText = `Skor: ${score} / ${questions.length} 😎`;//Menampilkan skor akhir berdasarkan jumlah pertanyaan yang benar dan total pertanyaan
    } else if (score >= questions.length *0.5){
        resultBox.style.backgroundColor = "#FF9800";//Warna oranye untuk skor 50% ke atas
        scoreEl.innerText = `Skor: ${score} / ${questions.length} 😐`;//Menampilkan skor akhir berdasarkan jumlah pertanyaan yang benar dan total pertanyaan
    } else {
        resultBox.style.backgroundColor = "#F44336";//Warna merah untuk skor di bawah 50%
        scoreEl.innerText = `Skor: ${score} / ${questions.length} 😞`;//Menampilkan skor akhir berdasarkan jumlah pertanyaan yang benar dan total pertanyaan
    }
}

function restartQuiz() {//fungsi untuk memulai ulang kuis
    resultBox.classList.add("hidden");//Menyembunyikan kotak hasil
    startScreen.classList.remove("hidden");//Menampilkan layar awal untuk memulai kuis lagi
}