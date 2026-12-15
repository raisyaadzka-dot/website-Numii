/* ==========================================
   NUMI - JAVASCRIPT UTAMA
   Free | Easy | Medium | Hard
========================================== */


/* ==========================================
   1. PENGATURAN DASAR
========================================== */

let currentMode = "free";
let previousPage = "home";

const modeNames = {
    free: "Free",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard"
};

const modePoints = {
    free: 10,
    easy: 10,
    medium: 15,
    hard: 20
};

let totalStars = Number(localStorage.getItem("numiStars")) || 0;


/* ==========================================
   2. FUNGSI BANTUAN
========================================== */

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function formatNumber(number) {
    if (Number.isInteger(number)) {
        return String(number);
    }

    return String(Number(number.toFixed(2)));
}

function showPage(pageId) {
    const pages = [
        "home",
        "materi",
        "tantangan",
        "mode-selection",
        "latihan",
        "hasil",
        "playground",
        "game-page",
        "hunt-page"
    ];

    pages.forEach(id => {
        const element = document.getElementById(id);

        if (element) {
            element.hidden = true;
        }
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.hidden = false;
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showHome(scrollTarget = "home") {
    [
        "home",
        "materi",
        "tantangan"
    ].forEach(id => {
        document.getElementById(id).hidden = false;
    });

    [
        "mode-selection",
        "latihan",
        "hasil",
        "playground",
        "game-page",
        "hunt-page"
    ].forEach(id => {
        document.getElementById(id).hidden = true;
    });

    setTimeout(() => {
        document.getElementById(scrollTarget)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 50);
}

function updateModeDisplay() {
    const modeText = modeNames[currentMode];

    document.getElementById("active-mode-info").textContent =
        "Mode: " + modeText;

    document.getElementById("playground-mode-label").textContent =
        "Mode: " + modeText;
}

function updateStars() {
    document.getElementById("total-stars").textContent =
        totalStars + " Bintang";

    localStorage.setItem("numiStars", totalStars);
}

function addStars(amount) {
    totalStars += amount;
    updateStars();
}

updateStars();
updateModeDisplay();


/* ==========================================
   3. NAVIGASI BERANDA DAN MODE
========================================== */

// Tombol Ayo Belajar
document.getElementById("open-mode").addEventListener("click", function(event) {
    event.preventDefault();

    previousPage = "home";
    showPage("mode-selection");
});

// Tombol Mulai Petualangan = FREE
document.getElementById("start-free").addEventListener("click", function(event) {
    event.preventDefault();

    currentMode = "free";
    updateModeDisplay();
    showHome("materi");
});

// Memilih mode
document.querySelectorAll(".mode-card").forEach(button => {

    button.addEventListener("click", function() {

        currentMode = this.dataset.mode;

        updateModeDisplay();

        if (previousPage === "playground") {
            showPlayground();
        } else {
            showHome("materi");
        }

    });

});

// Kembali dari pilihan mode
document.getElementById("back-from-mode").addEventListener("click", function() {

    if (previousPage === "playground") {
        showPlayground();
    } else {
        showHome();
    }

});

// Ganti mode dari Playground
document.getElementById("change-mode").addEventListener("click", function() {

    previousPage = "playground";
    showPage("mode-selection");

});


/* ==========================================
   4. GENERATOR SOAL
========================================== */

function createOptions(answer) {

    let options = [answer];

    while (options.length < 4) {

        let difference = randomNumber(1, 10);
        let direction = Math.random() < 0.5 ? -1 : 1;

        let wrongAnswer = answer + (difference * direction);

        wrongAnswer = Number(wrongAnswer.toFixed(2));

        if (
            wrongAnswer !== answer &&
            !options.includes(wrongAnswer)
        ) {
            options.push(wrongAnswer);
        }

    }

    return shuffle(options).map(formatNumber);
}


function generateQuestion(topic, mode = currentMode) {

    let a, b, answer, question;

    /* FREE DAN EASY */

    if (mode === "free" || mode === "easy") {

        if (topic === "addition") {

            a = randomNumber(1, 20);
            b = randomNumber(1, 20);

            answer = a + b;
            question = `${a} + ${b} = ?`;

        } else if (topic === "subtraction") {

            a = randomNumber(5, 30);
            b = randomNumber(1, a);

            answer = a - b;
            question = `${a} - ${b} = ?`;

        } else if (topic === "multiplication") {

            a = randomNumber(1, 10);
            b = randomNumber(1, 10);

            answer = a * b;
            question = `${a} × ${b} = ?`;

        } else if (topic === "division") {

            b = randomNumber(1, 10);
            answer = randomNumber(1, 10);
            a = b * answer;

            question = `${a} ÷ ${b} = ?`;

        }

    }

    /* MEDIUM */

    else if (mode === "medium") {

        if (topic === "addition") {

            a = randomNumber(20, 150);
            b = randomNumber(20, 150);

            answer = a + b;
            question = `${a} + ${b} = ?`;

        } else if (topic === "subtraction") {

            a = randomNumber(50, 250);
            b = randomNumber(10, a);

            answer = a - b;
            question = `${a} - ${b} = ?`;

        } else if (topic === "multiplication") {

            a = randomNumber(5, 20);
            b = randomNumber(3, 12);

            answer = a * b;
            question = `${a} × ${b} = ?`;

        } else if (topic === "division") {

            b = randomNumber(2, 15);
            answer = randomNumber(5, 20);
            a = b * answer;

            question = `${a} ÷ ${b} = ?`;

        }

    }

    /* HARD */

    else if (mode === "hard") {

        if (topic === "addition") {

            a = randomNumber(10, 40);
            b = randomNumber(10, 40);

            answer = a / 2 + b / 2;

            question = `Berapakah hasil ${formatNumber(a / 2)} + ${formatNumber(b / 2)}?`;

        } else if (topic === "subtraction") {

            a = randomNumber(20, 80);
            b = randomNumber(5, 19);

            answer = a / 4 - b / 4;

            question = `Berapakah hasil ${formatNumber(a / 4)} - ${formatNumber(b / 4)}?`;

        } else if (topic === "multiplication") {

            a = randomNumber(2, 10) * 10;
            b = randomNumber(10, 50);

            answer = (a / 100) * b;

            question = `${a}% dari ${b} adalah...?`;

        } else if (topic === "division") {

            a = randomNumber(2, 9);
            b = randomNumber(2, 9);

            answer = (a / 2) / (b / 2);

            question = `Berapakah hasil ${formatNumber(a / 2)} ÷ ${formatNumber(b / 2)}?`;

        }

    }

    answer = Number(answer.toFixed(2));

    return {
        question: question,
        answer: answer,
        options: createOptions(answer)
    };

}


/* ==========================================
   5. SOAL CAMPURAN
========================================== */

function calculateGCD(a, b) {

    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}

function calculateLCM(a, b) {
    return (a * b) / calculateGCD(a, b);
}


function generateMixedQuestion() {

    if (currentMode === "hard") {

        const type = randomNumber(1, 4);

        if (type === 1) {

            let a = randomNumber(2, 8);
            let b = randomNumber(2, 8);

            return {
                question: `KPK dari ${a} dan ${b} adalah...?`,
                answer: calculateLCM(a, b)
            };

        }

        if (type === 2) {

            let a = randomNumber(12, 36);
            let b = randomNumber(12, 36);

            return {
                question: `FPB dari ${a} dan ${b} adalah...?`,
                answer: calculateGCD(a, b)
            };

        }

        if (type === 3) {

            let a = randomNumber(2, 9) * 10;

            return {
                question: `25% dari ${a} adalah...?`,
                answer: a * 0.25
            };

        }

    }

    const topics = [
        "addition",
        "subtraction",
        "multiplication",
        "division"
    ];

    const selectedTopic = topics[randomNumber(0, 3)];

    return generateQuestion(selectedTopic, currentMode);

}


/* ==========================================
   6. SISTEM QUIZ MATERI
========================================== */

let currentQuiz = null;

function startQuiz(topic, isMixed = false) {

    currentQuiz = {
        topic: topic,
        mixed: isMixed,
        questions: [],
        index: 0,
        score: 0,
        correct: 0
    };

    for (let i = 0; i < (isMixed ? 8 : 5); i++) {

        let newQuestion = isMixed
            ? generateMixedQuestion()
            : generateQuestion(topic);

        newQuestion.options = createOptions(newQuestion.answer);

        currentQuiz.questions.push(newQuestion);

    }

    showPage("latihan");
    renderQuizQuestion();

}


function renderQuizQuestion() {

    const container = document.getElementById("quiz-content");

    const question = currentQuiz.questions[currentQuiz.index];

    const total = currentQuiz.questions.length;

    container.innerHTML = `

        <div class="quiz-progress">
            <p>Soal ${currentQuiz.index + 1} dari ${total}</p>
        </div>

        <h2>${currentQuiz.mixed ? "🌟 Tantangan Campuran" : "📚 Ayo Belajar!"}</h2>

        <p>Mode: <strong>${modeNames[currentMode]}</strong></p>

        <h3>${question.question}</h3>

        <div class="answer-options">

            ${question.options.map(option => `
                <button class="answer-btn" data-answer="${option}">
                    ${option}
                </button>
            `).join("")}

        </div>

        <p id="quiz-feedback"></p>

    `;

    container.querySelectorAll(".answer-btn").forEach(button => {

        button.addEventListener("click", function() {

            checkQuizAnswer(Number(this.dataset.answer));

        });

    });

}


function checkQuizAnswer(selectedAnswer) {

    const question = currentQuiz.questions[currentQuiz.index];

    const buttons = document.querySelectorAll(".answer-btn");
    const feedback = document.getElementById("quiz-feedback");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === question.answer) {

        currentQuiz.correct++;

        currentQuiz.score += modePoints[currentMode];

        feedback.textContent = "🎉 Hebat! Jawabanmu benar!";

        feedback.style.color = "#36A879";

    } else {

        feedback.textContent =
            "Belum tepat! Jawaban yang benar adalah " +
            formatNumber(question.answer);

        feedback.style.color = "#E46F65";

    }

    const container = document.getElementById("quiz-content");

    const nextButton = document.createElement("button");

    nextButton.textContent =
        currentQuiz.index === currentQuiz.questions.length - 1
            ? "Lihat Hasil →"
            : "Soal Berikutnya →";

    nextButton.className = "main-btn";

    nextButton.style.marginTop = "20px";

    nextButton.addEventListener("click", function() {

        currentQuiz.index++;

        if (currentQuiz.index < currentQuiz.questions.length) {
            renderQuizQuestion();
        } else {
            finishQuiz();
        }

    });

    container.appendChild(nextButton);

}


function finishQuiz() {

    showPage("hasil");

    const percentage = Math.round(
        (currentQuiz.correct / currentQuiz.questions.length) * 100
    );

    document.getElementById("score-content").innerHTML = `

        <div style="font-size:65px;">🏆</div>

        <h2>Selamat! Kamu Sudah Menyelesaikan Latihan!</h2>

        <h1 style="font-size:45px;color:#E7A52D;">
            ${currentQuiz.score}
        </h1>

        <p>Total Skor</p>

        <p>Jawaban benar: ${currentQuiz.correct} dari ${currentQuiz.questions.length}</p>

        <p>Ketepatan: ${percentage}%</p>

        <p>Mode: ${modeNames[currentMode]}</p>

        <button class="main-btn" id="retry-quiz">
            Coba Lagi 🔄
        </button>

        <button class="game-btn" id="result-home">
            Kembali ke Materi
        </button>

    `;

    document.getElementById("retry-quiz").addEventListener("click", function() {
        startQuiz(currentQuiz.topic, currentQuiz.mixed);
    });

    document.getElementById("result-home").addEventListener("click", function() {
        showHome("materi");
    });

}


// Klik kartu materi
document.querySelectorAll("[data-topic]").forEach(card => {

    card.addEventListener("click", function(event) {

        event.preventDefault();

        startQuiz(this.dataset.topic);

    });

});


// Tantangan campuran
document.getElementById("mixed-challenge").addEventListener("click", function(event) {

    event.preventDefault();

    startQuiz("mixed", true);

});


// Kembali dari quiz
document.getElementById("back-button").addEventListener("click", function() {

    showHome("materi");

});


/* ==========================================
   7. PLAYGROUND
========================================== */

function showPlayground() {

    updateModeDisplay();
    updateStars();

    showPage("playground");

}


// Tombol permainan dari beranda
document.getElementById("open-playground").addEventListener("click", function(event) {

    event.preventDefault();

    showPlayground();

});


// Kembali ke beranda
document.getElementById("back-home").addEventListener("click", function() {

    showHome();

});


// Memilih permainan
document.querySelectorAll(".game-card").forEach(card => {

    card.addEventListener("click", function() {

        const game = this.dataset.game;

        if (game === "guess") {
            startHuntGame();
        }

        if (game === "truefalse") {
            startTrueFalseGame();
        }

        if (game === "matching") {
            startMatchingGame();
        }

        if (game === "adventure") {
            startAdventureGame();
        }

    });

});


/* ==========================================
   8. GAME 1 - BERBURU ANGKA
========================================== */

let huntRound = 1;
let huntScore = 0;
let huntTarget = 0;
let huntChoices = [];

function getHuntRange() {

    if (currentMode === "easy" || currentMode === "free") {
        return [1, 20];
    }

    if (currentMode === "medium") {
        return [10, 99];
    }

    return [20, 500];

}


function startHuntGame() {

    huntRound = 1;
    huntScore = 0;

    showPage("hunt-page");

    renderHuntRound();

}


function renderHuntRound() {

    const range = getHuntRange();

    huntTarget = randomNumber(range[0], range[1]);

    huntChoices = [huntTarget];

    while (huntChoices.length < 12) {

        let number = randomNumber(range[0], range[1]);

        if (!huntChoices.includes(number)) {
            huntChoices.push(number);
        }

    }

    huntChoices = shuffle(huntChoices);

    document.getElementById("hunt-progress").textContent =
        `Misi ${huntRound} dari 5`;

    document.getElementById("target-number").textContent =
        huntTarget;

    document.getElementById("hunt-instruction").textContent =
        "Ayo cari angka yang diminta NUMI!";

    document.getElementById("hunt-feedback").textContent = "";

    document.getElementById("hunt-score").textContent =
        "⭐ " + huntScore + " Bintang";

    document.getElementById("hunt-next").hidden = true;

    const grid = document.getElementById("number-grid");

    grid.innerHTML = "";

    huntChoices.forEach(number => {

        const button = document.createElement("button");

        button.textContent = number;

        button.addEventListener("click", function() {

            checkHuntAnswer(number);

        });

        grid.appendChild(button);

    });

}


function checkHuntAnswer(number) {

    const buttons = document.querySelectorAll("#number-grid button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (number === huntTarget) {

        const reward = modePoints[currentMode];

        huntScore += reward;

        addStars(reward);

        document.getElementById("hunt-feedback").textContent =
            "🎉 Benar! Kamu berhasil menemukan angkanya!";

        document.getElementById("hunt-feedback").style.color =
            "#36A879";

    } else {

        document.getElementById("hunt-feedback").textContent =
            "Yah, belum tepat! Angka yang dicari adalah " + huntTarget;

        document.getElementById("hunt-feedback").style.color =
            "#E46F65";

    }

    document.getElementById("hunt-score").textContent =
        "⭐ " + huntScore + " Bintang";

    const nextButton = document.getElementById("hunt-next");

    nextButton.hidden = false;

    if (huntRound === 5) {
        nextButton.textContent = "Selesai 🎉";
    } else {
        nextButton.textContent = "Misi Berikutnya →";
    }

}


// Misi berikutnya
document.getElementById("hunt-next").addEventListener("click", function() {

    if (huntRound < 5) {

        huntRound++;

        renderHuntRound();

    } else {

        document.querySelector(".hunt-container").innerHTML = `

            <div style="font-size:65px;">🏆</div>

            <h2>Petualangan Selesai!</h2>

            <p>Kamu sudah menyelesaikan 5 misi NUMI!</p>

            <h2>⭐ ${huntScore} Bintang</h2>

            <button id="hunt-finish">
                Kembali ke Playground
            </button>

        `;

        document.getElementById("hunt-finish").addEventListener("click", function() {
            showPlayground();
        });

    }

});


// Kembali dari berburu angka
document.getElementById("back-hunt").addEventListener("click", function() {

    showPlayground();

});


/* ==========================================
   9. GAME 2 - BENAR ATAU SALAH
========================================== */

let trueFalseRound = 1;
let trueFalseScore = 0;
let trueFalseCorrect = false;

function startTrueFalseGame() {

    trueFalseRound = 1;
    trueFalseScore = 0;

    showPage("game-page");

    document.getElementById("game-page-title").textContent =
        "⚡ Benar atau Salah";

    document.getElementById("game-page-description").textContent =
        "Perhatikan soal dan tentukan jawabannya!";

    renderTrueFalseRound();

}


function renderTrueFalseRound() {

    const question = generateMixedQuestion();

    const showCorrectAnswer = Math.random() < 0.5;

    let displayedAnswer = question.answer;

    if (!showCorrectAnswer) {

        displayedAnswer += randomNumber(1, 5) *
            (Math.random() < 0.5 ? 1 : -1);

    }

    displayedAnswer = Number(displayedAnswer.toFixed(2));

    trueFalseCorrect = showCorrectAnswer;

    const container = document.getElementById("game-play-content");

    container.innerHTML = `

        <h3>Soal ${trueFalseRound} dari 5</h3>

        <h2 style="margin:25px 0;">
            ${question.question}
        </h2>

        <div style="font-size:35px;font-weight:900;margin:20px;">
            ${formatNumber(displayedAnswer)}
        </div>

        <p>Apakah jawaban di atas benar?</p>

        <div style="margin-top:25px;">

            <button id="answer-true">
                ✅ BENAR
            </button>

            <button id="answer-false">
                ❌ SALAH
            </button>

        </div>

        <p id="truefalse-feedback"></p>

    `;

    document.getElementById("answer-true").addEventListener("click", function() {
        checkTrueFalse(true, showCorrectAnswer);
    });

    document.getElementById("answer-false").addEventListener("click", function() {
        checkTrueFalse(false, showCorrectAnswer);
    });

}


function checkTrueFalse(selected, actual) {

    const buttons = document.querySelectorAll("#game-play-content button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    const feedback = document.getElementById("truefalse-feedback");

    if (selected === actual) {

        const reward = modePoints[currentMode];

        trueFalseScore += reward;

        addStars(reward);

        feedback.textContent = "🎉 Tepat sekali!";

        feedback.style.color = "#36A879";

    } else {

        feedback.textContent = "Belum tepat, ayo coba lagi di soal berikutnya!";

        feedback.style.color = "#E46F65";

    }

    const next = document.createElement("button");

    next.textContent = trueFalseRound === 5
        ? "Lihat Hasil →"
        : "Soal Berikutnya →";

    next.style.marginTop = "20px";

    next.addEventListener("click", function() {

        if (trueFalseRound < 5) {

            trueFalseRound++;

            renderTrueFalseRound();

        } else {

            finishMiniGame(
                "Benar atau Salah",
                trueFalseScore
            );

        }

    });

    document.getElementById("game-play-content").appendChild(next);

}


/* ==========================================
   10. GAME 3 - PASANGKAN HASIL
========================================== */

let matchingSelected = null;
let matchingScore = 0;
let matchingMatched = 0;
let matchingPairs = [];

function startMatchingGame() {

    matchingSelected = null;
    matchingScore = 0;
    matchingMatched = 0;

    const topics = [
        "addition",
        "subtraction",
        "multiplication",
        "division"
    ];

    matchingPairs = topics.map((topic, index) => {

        const question = generateQuestion(topic);

        return {
            id: index,
            question: question.question.replace(" = ?", ""),
            answer: question.answer
        };

    });

    showPage("game-page");

    document.getElementById("game-page-title").textContent =
        "🧩 Pasangkan Hasil";

    document.getElementById("game-page-description").textContent =
        "Cocokkan setiap soal dengan hasil yang tepat!";

    renderMatchingGame();

}


function renderMatchingGame() {

    const container = document.getElementById("game-play-content");

    const answers = shuffle(matchingPairs);

    container.innerHTML = `

        <h3>Cocokkan 4 Pasangan Soal!</h3>

        <p style="margin:10px 0 20px;">
            Pilih satu soal, lalu pilih jawabannya.
        </p>

        <div class="matching-grid"
            style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">

            <div id="matching-questions">

                ${matchingPairs.map(pair => `
                    <button class="matching-question"
                        data-id="${pair.id}"
                        style="display:block;width:100%;margin:8px 0;">
                        ${pair.question} = ?
                    </button>
                `).join("")}

            </div>

            <div id="matching-answers">

                ${answers.map(pair => `
                    <button class="matching-answer"
                        data-id="${pair.id}"
                        style="display:block;width:100%;margin:8px 0;">
                        ${formatNumber(pair.answer)}
                    </button>
                `).join("")}

            </div>

        </div>

        <p id="matching-feedback" style="margin-top:20px;"></p>

    `;

    document.querySelectorAll(".matching-question").forEach(button => {

        button.addEventListener("click", function() {

            matchingSelected = Number(this.dataset.id);

            document.querySelectorAll(".matching-question").forEach(item => {
                item.style.borderColor = "#E6E9F0";
            });

            this.style.borderColor = "#6C8FF5";

        });

    });

    document.querySelectorAll(".matching-answer").forEach(button => {

        button.addEventListener("click", function() {

            checkMatchingAnswer(Number(this.dataset.id), this);

        });

    });

}


function checkMatchingAnswer(answerId, answerButton) {

    if (matchingSelected === null) {

        document.getElementById("matching-feedback").textContent =
            "Pilih soal terlebih dahulu, ya!";

        return;

    }

    const selectedPair = matchingPairs.find(
        pair => pair.id === matchingSelected
    );

    if (selectedPair.id === answerId) {

        const questionButton = document.querySelector(
            `.matching-question[data-id="${matchingSelected}"]`
        );

        questionButton.disabled = true;
        answerButton.disabled = true;

        questionButton.style.background = "#D9F4E9";
        answerButton.style.background = "#D9F4E9";

        matchingMatched++;

        const reward = modePoints[currentMode];

        matchingScore += reward;

        addStars(reward);

        document.getElementById("matching-feedback").textContent =
            "🎉 Pasangan yang benar!";

        document.getElementById("matching-feedback").style.color =
            "#36A879";

        matchingSelected = null;

        if (matchingMatched === 4) {

            setTimeout(() => {
                finishMiniGame("Pasangkan Hasil", matchingScore);
            }, 600);

        }

    } else {

        document.getElementById("matching-feedback").textContent =
            "Belum cocok! Coba periksa lagi.";

        document.getElementById("matching-feedback").style.color =
            "#E46F65";

    }

}


/* ==========================================
   11. GAME 4 - MISI NUMI
========================================== */

let adventureRound = 1;
let adventureScore = 0;
let adventureQuestion = null;

function startAdventureGame() {

    adventureRound = 1;
    adventureScore = 0;

    showPage("game-page");

    document.getElementById("game-page-title").textContent =
        "🏆 Misi NUMI";

    document.getElementById("game-page-description").textContent =
        "Selesaikan semua misi untuk membantu NUMI!";

    renderAdventureRound();

}


function renderAdventureRound() {

    adventureQuestion = generateMixedQuestion();

    adventureQuestion.options = createOptions(
        adventureQuestion.answer
    );

    const container = document.getElementById("game-play-content");

    container.innerHTML = `

        <div style="font-size:45px;">🧸</div>

        <h3>Misi ${adventureRound} dari 5</h3>

        <h2 style="margin:25px 0;">
            ${adventureQuestion.question}
        </h2>

        <div class="adventure-options">

            ${adventureQuestion.options.map(option => `
                <button class="adventure-answer"
                    data-answer="${option}">
                    ${option}
                </button>
            `).join("")}

        </div>

        <p id="adventure-feedback"></p>

    `;

    document.querySelectorAll(".adventure-answer").forEach(button => {

        button.addEventListener("click", function() {

            checkAdventureAnswer(Number(this.dataset.answer));

        });

    });

}


function checkAdventureAnswer(answer) {

    const buttons = document.querySelectorAll(".adventure-answer");

    buttons.forEach(button => {
        button.disabled = true;
    });

    const feedback = document.getElementById("adventure-feedback");

    if (answer === adventureQuestion.answer) {

        const reward = modePoints[currentMode];

        adventureScore += reward;

        addStars(reward);

        feedback.textContent = "🌟 Misi berhasil!";

        feedback.style.color = "#36A879";

    } else {

        feedback.textContent =
            "Belum berhasil! Jawaban yang benar adalah " +
            formatNumber(adventureQuestion.answer);

        feedback.style.color = "#E46F65";

    }

    const next = document.createElement("button");

    next.textContent = adventureRound === 5
        ? "Selesaikan Misi 🏆"
        : "Misi Berikutnya →";

    next.style.marginTop = "20px";

    next.addEventListener("click", function() {

        if (adventureRound < 5) {

            adventureRound++;

            renderAdventureRound();

        } else {

            finishMiniGame("Misi NUMI", adventureScore);

        }

    });

    document.getElementById("game-play-content").appendChild(next);

}


/* ==========================================
   12. HASIL PERMAINAN
========================================== */

function finishMiniGame(gameName, score) {

    const container = document.getElementById("game-play-content");

    container.innerHTML = `

        <div style="font-size:65px;">🏆</div>

        <h2>Permainan Selesai!</h2>

        <p>Kamu berhasil menyelesaikan ${gameName}!</p>

        <h2 style="color:#E7A52D;margin:20px;">
            ⭐ ${score} Bintang
        </h2>

        <button id="mini-game-back">
            Kembali ke Playground
        </button>

    `;

    document.getElementById("mini-game-back").addEventListener("click", function() {

        showPlayground();

    });

}


// Tombol kembali dari halaman game
document.getElementById("back-to-playground").addEventListener("click", function() {

    showPlayground();

});


/* ==========================================
   13. INISIALISASI NUMI
========================================== */

updateStars();
updateModeDisplay();

showHome();

console.log("🌈 NUMI berhasil dijalankan!");