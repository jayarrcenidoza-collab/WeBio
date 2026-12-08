
const WEBIO_QUESTIONS = [
    {
        q: "Which cell is a thick and rigid layer that surrounds the plant cell and provides support and structure?",
        options: ["Cell Wall", "Chloroplast", "Nucleus", "Lysosome"],
        answer: "A"
    },
    {
        q: "Which of the following is the jelly-like substance contained inside the cell membrane?",
        options: ["Cytoplasm", "DNA", "Nucleus", "Organelle"],
        answer: "A"
    },
    {
        q: "What feature of the cell membrane’s structure helps perform its functions?",
        options: [
            "Series of fibers within it",
            "Viscous fluid flowing around it",
            "Paired genetic materials within it",
            "Semi-permeable phospholipid bilayer"
        ],
        answer: "D"
    },
    {
        q: "If the cell membrane is NOT a semi-permeable membrane, how would it affect the whole cell?",
        options: [
            "The cell will increase its size",
            "The cell will lose its receptors",
            "The cell will be so much healthy for the entry of nutrients",
            "The cell will be damaged by the entry of harmful substances"
        ],
        answer: "D"
    },
    {
        q: "Which organelle packages molecules to send to different parts of the cell?",
        options: ["Cytoskeleton", "Golgi body", "Mitochondrion", "Vacuole"],
        answer: "B"
    },
    {
        q: "Which phase can a cell enter when it stops dividing?",
        options: ["G0 phase", "G1 phase", "G2 phase", "S phase"],
        answer: "A"
    },
    {
        q: "During which stage does a cell spend most of its time growing, doing its normal jobs, and preparing to divide?",
        options: ["Cytokinesis", "G0 phase", "Interphase", "Mitotic phase"],
        answer: "C"
    },
    {
        q: "If the M checkpoint is not passed, which stage will the cell be unable to enter?",
        options: ["Anaphase", "Metaphase", "Prophase", "Telophase"],
        answer: "A"
    },
    {
        q: "Which checkpoint checks that sister chromatids are ready to separate correctly?",
        options: ["G1 checkpoint", "G2 checkpoint", "M checkpoint", "S checkpoint"],
        answer: "C"
    },
    {
        q: "Which checkpoint checks cell size, growth signals, and DNA damage before the cell continues dividing?",
        options: ["G1 checkpoint", "G2 checkpoint", "M checkpoint", "S checkpoint"],
        answer: "A"
    },
    {
        q: "Which organelle makes proteins for cell growth and repair?",
        options: ["Chloroplast", "Lysosome", "Ribosome", "Vacuole"],
        answer: "C"
    },
    {
        q: "Which organelle needs light to carry out photosynthesis?",
        options: ["Chloroplast", "Golgi body", "Mitochondrion", "Ribosome"],
        answer: "A"
    },
    {
        q: "During which phase does a cell copy its DNA?",
        options: ["G1 phase", "G2 phase", "M phase", "S phase"],
        answer: "D"
    },
    {
        q: "Which checkpoint stops a cell with damaged DNA from starting DNA replication?",
        options: ["Cytokinesis", "G1 checkpoint", "G2 checkpoint", "M checkpoint"],
        answer: "B"
    },
    {
        q: "After copying its DNA, during which phase does a cell prepare for mitosis?",
        options: ["G0 phase", "G1 phase", "G2 phase", "S phase"],
        answer: "C"
    }
];

const WEBIO_ANSWER_KEY = "webioQuizAnswers";

// Get saved answers
function getSavedQuizAnswers() {
    try {
        return JSON.parse(
            sessionStorage.getItem(WEBIO_ANSWER_KEY) || "{}"
        );
    } catch (error) {
        return {};
    }
}

// Save the selected answer
function saveQuizAnswer(questionNumber, answer) {
    const answers = getSavedQuizAnswers();

    answers[String(questionNumber)] = answer;

    sessionStorage.setItem(
        WEBIO_ANSWER_KEY,
        JSON.stringify(answers)
    );
}

// Display the question and answer choices
function renderQuizQuestion() {
    const page = document.querySelector("[data-question]");

    if (!page) return;

    const questionNumber = Number(page.dataset.question);
    const question = WEBIO_QUESTIONS[questionNumber - 1];

    if (!question || !Number.isInteger(questionNumber)) {
        window.location.href = "quiz1.html";
        return;
    }

    // Update question title
    document.title =
        `Question ${questionNumber} of 15 | WEBIO Quiz`;

    // Update progress
    document.getElementById("quiz-progress-text").textContent =
        `Question ${questionNumber} of 15`;

    document.getElementById("quiz-progress-fill").style.width =
        `${(questionNumber / WEBIO_QUESTIONS.length) * 100}%`;

    // Display question
    document.getElementById("quiz-question").textContent =
        question.q;

    const optionsContainer =
        document.getElementById("quiz-options");

    optionsContainer.innerHTML = "";

    // Hide the old Next Question button, if present
    const nextButton = document.getElementById("quiz-next");

    if (nextButton) {
        nextButton.style.display = "none";
    }

    // Display A, B, C, and D
    question.options.forEach((optionText, index) => {
        const letter = String.fromCharCode(65 + index);

        const optionButton = document.createElement("button");

        optionButton.type = "button";
        optionButton.className = "quiz-choice";

        optionButton.setAttribute(
            "aria-label",
            `Answer ${letter}: ${optionText}`
        );

        const letterSpan = document.createElement("span");

        letterSpan.className = "quiz-choice-letter";
        letterSpan.textContent = `${letter}.`;

        const answerSpan = document.createElement("span");

        answerSpan.className = "quiz-choice-text";
        answerSpan.textContent = optionText;

        optionButton.append(letterSpan, answerSpan);

        // Automatically proceed when an answer is clicked
        optionButton.addEventListener("click", () => {

            // Save answer
            saveQuizAnswer(questionNumber, letter);

            // Prevent multiple clicks
            optionButton.disabled = true;

            // Determine next page
            const nextPage =
                questionNumber === WEBIO_QUESTIONS.length
                    ? "quiz-result.html"
                    : `quiz${questionNumber + 1}.html`;

            // Proceed automatically
            window.location.href = nextPage;
        });

        optionsContainer.appendChild(optionButton);
    });
}

// Calculate and display final score
function renderQuizResult() {
    const resultContainer =
        document.getElementById("quiz-result-content");

    if (!resultContainer) return;

    const answers = getSavedQuizAnswers();

    let score = 0;

    WEBIO_QUESTIONS.forEach((question, index) => {

        if (
            answers[String(index + 1)] === question.answer
        ) {
            score++;
        }

    });

    // Display score
    document.getElementById("quiz-score").textContent =
        `${score} / ${WEBIO_QUESTIONS.length}`;

    // Display result message
    let message =
        "Keep reviewing the lessons and try the quiz again.";

    if (score === 15) {
        message =
            "Excellent work! You answered all 15 questions correctly.";
    } else if (score >= 12) {
        message =
            "Great job! You have a strong understanding of these topics.";
    } else if (score >= 9) {
        message =
            "Good effort! Review the lessons and keep practicing.";
    } else if (score >= 6) {
        message =
            "You are making progress. Keep studying and try again.";
    }

    document.getElementById("quiz-result-message").textContent =
        message;
}

// Restart the quiz
function retryWebioQuiz() {

    sessionStorage.removeItem(WEBIO_ANSWER_KEY);

    window.location.href = "quiz1.html";
}

// Run the quiz functions when the page loads
document.addEventListener("DOMContentLoaded", () => {

    renderQuizQuestion();

    renderQuizResult();

});
