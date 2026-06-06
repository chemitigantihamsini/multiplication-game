// Game variables tracking state
let score = 0;
let num1 = 0;
let num2 = 0;
let correctAnswer = 0;

// DOM Elements
const scoreDisplay = document.getElementById('score');
const questionDisplay = document.getElementById('question');
const answerInput = document.getElementById('answer');
const submitBtn = document.getElementById('submit-btn');
const feedbackDisplay = document.getElementById('feedback');

// Generate a random multiplication question (tables 1 to 10)
function generateQuestion() {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    correctAnswer = num1 * num2;
    questionDisplay.textContent = `${num1} × ${num2}`;
    answerInput.value = '';
    answerInput.focus();
}

// Evaluate user input against correct answer
function checkAnswer() {
    const userAnswer = parseInt(answerInput.value);

    // Stop execution if input is empty
    if (isNaN(userAnswer)) {
        showFeedback('Please enter a number!', 'incorrect');
        return;
    }

    if (userAnswer === correctAnswer) {
        score++;
        showFeedback('🎉 Correct! +1 Point', 'correct');
    } else {
        score--;
        showFeedback(`❌ Wrong! Correct answer was ${correctAnswer}. -1 Point`, 'incorrect');
    }

    // Refresh display values
    scoreDisplay.textContent = score;
    generateQuestion();
}

// Render dynamic feedback message
function showFeedback(text, className) {
    feedbackDisplay.textContent = text;
    feedbackDisplay.className = `feedback ${className}`;
}

// Event Listeners for submission triggers
submitBtn.addEventListener('click', checkAnswer);

answerInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

// Initialize game on script loading
generateQuestion();
