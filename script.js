
const questions = [
    {
        question: "Which language is used for web page structure?",
        answers: [
            { text: "CSS", correct: false },
            { text: "HTML", correct: true },
            { text: "JavaScript", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "PHP", correct: false },
            { text: "CSS", correct: true },
            { text: "C++", correct: false }
        ]
    },
    {
        question: "What does DOM stand for?",
        answers: [
            { text: "Document Object Model", correct: true },
            { text: "Data Object Method", correct: false },
            { text: "Digital Output Mode", correct: false },
            { text: "Document Online Model", correct: false }
        ]
    },
    {
        question: "Which method converts JSON into a JavaScript object?",
        answers: [
            { text: "JSON.stringify()", correct: false },
            { text: "JSON.parse()", correct: true },
            { text: "JSON.convert()", correct: false },
            { text: "JSON.object()", correct: false }
        ]
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: [
            { text: "int", correct: false },
            { text: "string", correct: false },
            { text: "let", correct: true },
            { text: "define", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answerButtons");
const nextBtn = document.getElementById("nextBtn");
const scoreElement = document.getElementById("score");
const questionNumber = document.getElementById("questionNumber");
const progress = document.getElementById("progress");
const result = document.getElementById("result");

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    result.textContent = "";
    showQuestion();
}

function showQuestion() {

    resetState();

    let current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    scoreElement.textContent = "Score: " + score;

    progress.style.width =
        (currentQuestion / questions.length * 100) + "%";

    questionElement.textContent = current.question;

    current.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            selectAnswer(button, answer.correct);
        });

        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextBtn.disabled = true;
    answerButtons.innerHTML = "";
}

function selectAnswer(selectedButton, correct) {

    const buttons = answerButtons.children;

    Array.from(buttons).forEach(button => {
        button.disabled = true;

        const answer = questions[currentQuestion]
            .answers.find(a => a.text === button.textContent);

        if (answer.correct) {
            button.classList.add("correct");
        }
    });

    if (correct) {
        score++;
    } else {
        selectedButton.classList.add("wrong");
    }

    scoreElement.textContent = "Score: " + score;

    nextBtn.disabled = false;
}

function showResult() {

    resetState();

    questionElement.textContent = "Quiz Completed! 🎉";

    progress.style.width = "100%";

    questionNumber.textContent = "Finished";

    answerButtons.innerHTML = "";

    result.textContent =
        `Your Score: ${score}/${questions.length}`;

    nextBtn.textContent = "Restart Quiz";
    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        startQuiz();
    }

    if (currentQuestion === 0 && score === 0) {
        // Quiz restarted
    }
});

// Handle last question separately
nextBtn.addEventListener("click", () => {
    if (currentQuestion === questions.length - 1 &&
        nextBtn.textContent === "Next Question") {
        showResult();
    }
});

startQuiz();
