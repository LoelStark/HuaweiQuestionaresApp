const questions = [
    {
        question: "What does ICT stand for?",
        options: [
            "Interactive Computer Technology",
            "Information and Communications Technology",
            "Integrated Circuit Technology",
            "Internet Connection Tool"
        ],
        answer: 1 // Index of correct answer
    },
    {
        question: "Which of these is a key benefit of 5G technology?",
        options: [
            "Higher Latency",
            "Slower Speeds",
            "Ultra-Low Latency",
            "Increased Battery Drain"
        ],
        answer: 2
    },
    {
        question: "What is the primary function of a Router in a network?",
        options: [
            "To store all internet usage data",
            "To generate Wi-Fi signals only",
            "To direct data traffic between networks",
            "To protect against viruses"
        ],
        answer: 2
    },
    {
        question: "In Object-Oriented Programming (OOP), what is a 'Class'?",
        options: [
            "A specific object instance",
            "A blueprint for creating objects",
            "A variable type",
            "A function loop"
        ],
        answer: 1
    },
    {
        question: "Huawei is a global leader in which specific infrastructure?",
        options: [
            "Telecommunications",
            "Water Processing",
            "Food Delivery",
            "Textile Manufacturing"
        ],
        answer: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const introScreen = document.getElementById('intro-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const feedbackDiv = document.getElementById('feedback');
const progressBar = document.getElementById('progress');

const scoreText = document.getElementById('score-text');
const resultMessage = document.getElementById('result-message');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});
restartBtn.addEventListener('click', startQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    introScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';
    feedbackDiv.classList.add('hidden');
    nextBtn.classList.add('hidden');
    
    // Update Progress Bar
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(index, currentQuestion.answer));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex, correctIndex) {
    // Disable all buttons
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        score++;
        buttons[selectedIndex].classList.add('correct');
        feedbackDiv.textContent = "Correct! Great job.";
        feedbackDiv.style.color = "#28a745";
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        feedbackDiv.textContent = "Incorrect. The correct answer is highlighted.";
        feedbackDiv.style.color = "#dc3545";
    }

    feedbackDiv.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
    
    // Update progress bar to show completion of this question
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
}

function showResults() {
    questionScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    scoreText.textContent = `You scored ${score} out of ${questions.length}`;
    
    if (score === questions.length) {
        resultMessage.textContent = "Perfect Score! You are a tech genius!";
    } else if (score >= 3) {
        resultMessage.textContent = "Good job! You know your stuff.";
    } else {
        resultMessage.textContent = "Keep learning! The world of ICT is waiting for you.";
    }
}
