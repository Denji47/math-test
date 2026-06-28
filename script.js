// Quiz Data
const quizData = {
    easy: [
        { problem: "2 + 3 = ?", answer: 5 },
        { problem: "10 - 4 = ?", answer: 6 },
        { problem: "3 × 4 = ?", answer: 12 },
        { problem: "20 ÷ 5 = ?", answer: 4 },
        { problem: "7 + 8 = ?", answer: 15 },
        { problem: "15 - 9 = ?", answer: 6 },
        { problem: "6 × 6 = ?", answer: 36 },
        { problem: "30 ÷ 6 = ?", answer: 5 },
        { problem: "12 + 8 = ?", answer: 20 },
        { problem: "25 - 10 = ?", answer: 15 },
        { problem: "5 + 5 = ?", answer: 10 },
        { problem: "18 - 8 = ?", answer: 10 },
        { problem: "9 × 2 = ?", answer: 18 },
        { problem: "40 ÷ 8 = ?", answer: 5 },
        { problem: "11 + 9 = ?", answer: 20 },
        { problem: "20 - 7 = ?", answer: 13 },
        { problem: "8 × 3 = ?", answer: 24 },
        { problem: "35 ÷ 7 = ?", answer: 5 },
        { problem: "14 + 6 = ?", answer: 20 },
        { problem: "30 - 12 = ?", answer: 18 }
    ],
    normal: [
        { problem: "45 + 37 = ?", answer: 82 },
        { problem: "100 - 48 = ?", answer: 52 },
        { problem: "12 × 7 = ?", answer: 84 },
        { problem: "144 ÷ 12 = ?", answer: 12 },
        { problem: "25 × 4 = ?", answer: 100 },
        { problem: "15² = ?", answer: 225 },
        { problem: "√64 = ?", answer: 8 },
        { problem: "2³ = ?", answer: 8 },
        { problem: "(20 + 10) × 2 = ?", answer: 60 },
        { problem: "50% of 200 = ?", answer: 100 },
        { problem: "3/4 + 1/4 = ?", answer: 1 },
        { problem: "9 + 6 × 2 = ?", answer: 21 },
        { problem: "√100 + √25 = ?", answer: 15 },
        { problem: "5⁴ ÷ 5² = ?", answer: 25 },
        { problem: "20% of 150 = ?", answer: 30 },
        { problem: "88 + 12 = ?", answer: 100 },
        { problem: "200 - 75 = ?", answer: 125 },
        { problem: "18 × 5 = ?", answer: 90 },
        { problem: "360 ÷ 12 = ?", answer: 30 },
        { problem: "3⁴ = ?", answer: 81 },
        { problem: "√144 = ?", answer: 12 },
        { problem: "7² + 3² = ?", answer: 58 },
        { problem: "30% of 200 = ?", answer: 60 },
        { problem: "(100 - 20) ÷ 4 = ?", answer: 20 },
        { problem: "1/2 + 1/4 = ?", answer: 0.75 },
        { problem: "5 × 5 + 10 = ?", answer: 35 },
        { problem: "100 ÷ 4 = ?", answer: 25 },
        { problem: "6² - 2² = ?", answer: 32 },
        { problem: "15% of 300 = ?", answer: 45 },
        { problem: "√169 = ?", answer: 13 }
    ],
    hard: [
        { problem: "2³ + 3² × 2 = ?", answer: 26 },
        { problem: "√144 + √81 = ?", answer: 21 },
        { problem: "15% of 320 = ?", answer: 48 },
        { problem: "(5 + 3)² = ?", answer: 64 },
        { problem: "7² - 4² = ?", answer: 33 },
        { problem: "3⁴ - 3³ = ?", answer: 54 },
        { problem: "50% of 480 = ?", answer: 240 },
        { problem: "1/2 + 1/3 = ?", answer: 0.83 },
        { problem: "√(16 × 9) = ?", answer: 12 },
        { problem: "25% of 400 = ?", answer: 100 },
        { problem: "(10 - 2)² ÷ 8 = ?", answer: 8 },
        { problem: "2⁵ + 3² = ?", answer: 41 },
        { problem: "√225 - √144 = ?", answer: 3 },
        { problem: "30% of 250 = ?", answer: 75 },
        { problem: "(6 × 5) - (4 × 3) = ?", answer: 18 },
        { problem: "100 ÷ 2.5 = ?", answer: 40 },
        { problem: "12² ÷ 4 = ?", answer: 36 },
        { problem: "4³ ÷ 2³ = ?", answer: 8 },
        { problem: "7 × 8 + 4 × 3 = ?", answer: 68 },
        { problem: "√625 - √400 = ?", answer: 5 },
        { problem: "9³ ÷ 9² = ?", answer: 9 },
        { problem: "5⁵ ÷ 5⁴ = ?", answer: 5 },
        { problem: "45% of 500 = ?", answer: 225 },
        { problem: "(8 + 2)² ÷ 4 = ?", answer: 25 },
        { problem: "2⁶ + 2⁴ = ?", answer: 80 },
        { problem: "√(25 × 16) = ?", answer: 20 },
        { problem: "3/4 + 1/8 = ?", answer: 0.875 },
        { problem: "35% of 600 = ?", answer: 210 },
        { problem: "6⁴ ÷ 6³ = ?", answer: 6 },
        { problem: "(15 - 5)³ ÷ 100 = ?", answer: 10 },
        { problem: "8² + 6² = ?", answer: 100 },
        { problem: "√(100 + 44) = ?", answer: 12 },
        { problem: "72% of 250 = ?", answer: 180 },
        { problem: "(2 + 3)⁴ ÷ 5 = ?", answer: 125 },
        { problem: "4⁴ ÷ 2⁴ = ?", answer: 16 },
        { problem: "99 + 101 = ?", answer: 200 },
        { problem: "1000 - 250 = ?", answer: 750 },
        { problem: "88% of 100 = ?", answer: 88 },
        { problem: "2⁷ = ?", answer: 128 },
        { problem: "√(400 - 144) = ?", answer: 16 }
    ],
    impossible: [
        { problem: "2⁸ + 3⁵ - 4³ = ?", answer: 433 },
        { problem: "(7² + 4³) × (2⁵ ÷ 8) = ?", answer: 645 },
        { problem: "√(15² + 20²) = ?", answer: 25 },
        { problem: "5⁶ ÷ (5⁴ × 5) = ?", answer: 5 },
        { problem: "(12 + 8)³ ÷ 1000 = ?", answer: 8 },
        { problem: "88% of 750 + 12% of 250 = ?", answer: 690 },
        { problem: "3⁷ ÷ 3⁵ + 2⁶ = ?", answer: 73 },
        { problem: "(√144 + √196) × 3 = ?", answer: 84 },
        { problem: "2/3 + 3/5 + 1/4 = ?", answer: 1.77 },
        { problem: "99² - 98² = ?", answer: 197 },
        { problem: "(18 - 3)² ÷ (5 + 10) = ?", answer: 15 },
        { problem: "7⁴ - 6⁴ = ?", answer: 1855 },
        { problem: "√(√256 + √81) = ?", answer: 5 },
        { problem: "64% of 450 + 36% of 150 = ?", answer: 342 },
        { problem: "(5³ + 4³) × 2 = ?", answer: 378 },
        { problem: "10⁵ ÷ (10³ × 10) = ?", answer: 10 },
        { problem: "125% of 280 = ?", answer: 350 },
        { problem: "(15² - 10²) ÷ 5 = ?", answer: 25 },
        { problem: "2⁹ + 2⁸ + 2⁷ = ?", answer: 896 },
        { problem: "√(121 + 144 + 64) = ?", answer: 18.79 },
        { problem: "9⁴ ÷ 9² - 9 = ?", answer: 72 },
        { problem: "(25 + 25)² ÷ 100 = ?", answer: 25 },
        { problem: "150% of 300 - 50% of 300 = ?", answer: 300 },
        { problem: "3⁸ ÷ 3⁶ × 3 = ?", answer: 27 },
        { problem: "1/2 + 2/3 + 3/4 = ?", answer: 2.08 },
        { problem: "(8³ + 7³) ÷ (8 + 7) = ?", answer: 95 },
        { problem: "5⁷ ÷ 5⁵ - 5 = ?", answer: 20 },
        { problem: "√(10000 - 9999) = ?", answer: 1 },
        { problem: "(6⁴ - 5⁴) ÷ 7 = ?", answer: 403 },
        { problem: "4⁵ ÷ 2⁵ = ?", answer: 32 },
        { problem: "99² = ?", answer: 9801 },
        { problem: "(100 - 1)² - (100 - 1) = ?", answer: 9702 },
        { problem: "7⁵ ÷ 7³ - 7² = ?", answer: 0 },
        { problem: "200% of 75 - 100% of 50 = ?", answer: 100 },
        { problem: "√(36 + 64) × 2 = ?", answer: 20 },
        { problem: "(11² + 12²) - (10²) = ?", answer: 165 },
        { problem: "2¹⁰ ÷ 2⁸ = ?", answer: 4 },
        { problem: "5/6 + 7/9 = ?", answer: 1.37 },
        { problem: "(3⁵ + 2⁵) ÷ (3² + 2²) = ?", answer: 19.4 },
        { problem: "6⁶ ÷ 6⁴ ÷ 6 = ?", answer: 6 },
        { problem: "121% of 500 - 21% of 500 = ?", answer: 500 },
        { problem: "√(14² + 48²) = ?", answer: 50 },
        { problem: "(8 + 2)⁴ ÷ 10000 = ?", answer: 1 },
        { problem: "4⁶ ÷ 2⁶ = ?", answer: 64 },
        { problem: "9⁵ ÷ 9³ = ?", answer: 81 },
        { problem: "88% of 1000 - 12% of 1000 = ?", answer: 760 },
        { problem: "(13² - 12²) × 5 = ?", answer: 125 },
        { problem: "3/7 + 4/9 + 2/5 = ?", answer: 1.15 },
        { problem: "2¹⁵ ÷ 2¹³ = ?", answer: 4 },
        { problem: "√(20² + 21²) = ?", answer: 29 }
    ]
};

// Global Variables
let currentDifficulty = '';
let currentQuestionIndex = 0;
let currentProblems = [];
let score = 0;
let skipped = 0;
let totalSolved = 0;
let correctAnswers = 0;
let answered = false;

// Statistics
let stats = {
    totalSolved: localStorage.getItem('totalSolved') ? parseInt(localStorage.getItem('totalSolved')) : 0,
    correctAnswers: localStorage.getItem('correctAnswers') ? parseInt(localStorage.getItem('correctAnswers')) : 0
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateHomeStats();
});

// Update home statistics
function updateHomeStats() {
    document.getElementById('totalSolved').textContent = stats.totalSolved;
    document.getElementById('correctAnswers').textContent = stats.correctAnswers;
    const percentage = stats.totalSolved > 0 
        ? Math.round((stats.correctAnswers / stats.totalSolved) * 100)
        : 0;
    document.getElementById('successRate').textContent = percentage + '%';
}

// Start Quiz
function startQuiz(difficulty) {
    currentDifficulty = difficulty;
    currentQuestionIndex = 0;
    score = 0;
    skipped = 0;
    answered = false;

    // Clone and shuffle problems
    currentProblems = JSON.parse(JSON.stringify(quizData[difficulty]));
    
    // Remove duplicate problems
    const seenProblems = new Set();
    currentProblems = currentProblems.filter(problem => {
        const problemKey = problem.problem + '-' + problem.answer;
        if (seenProblems.has(problemKey)) {
            return false;
        }
        seenProblems.add(problemKey);
        return true;
    });
    
    shuffleArray(currentProblems);

    // Update UI
    updateDifficultyBadge(difficulty);
    document.getElementById('totalQuestions').textContent = currentProblems.length;

    // Switch screens
    switchScreen('quizScreen');

    // Load first question
    loadQuestion();
}

// Shuffle array (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Update difficulty badge
function updateDifficultyBadge(difficulty) {
    const badge = document.getElementById('difficultyBadge');
    const names = {
        'easy': 'Easy 🟢',
        'normal': 'Medium 🟡',
        'hard': 'Hard 🔴',
        'impossible': 'Impossible ⚫'
    };
    badge.textContent = names[difficulty];
}

// Load Question
function loadQuestion() {
    if (currentQuestionIndex >= currentProblems.length) {
        endQuiz();
        return;
    }

    const problem = currentProblems[currentQuestionIndex];
    document.getElementById('problemText').textContent = problem.problem;
    document.getElementById('answerInput').value = '';
    document.getElementById('answerInput').focus();
    document.getElementById('feedback').className = 'feedback';
    document.getElementById('feedback').textContent = '';

    // Update progress
    updateProgress();
    answered = false;
}

// Update progress
function updateProgress() {
    const progress = ((currentQuestionIndex) / currentProblems.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('quizScore').textContent = score;
}

// Handle Enter key
function handleEnter(event) {
    if (event.key === 'Enter' && !answered) {
        submitAnswer();
    }
}

// Submit Answer
function submitAnswer() {
    if (answered) return;

    const answerInput = document.getElementById('answerInput');
    const userAnswer = parseFloat(answerInput.value.trim());
    const correctAnswer = currentProblems[currentQuestionIndex].answer;
    const feedback = document.getElementById('feedback');

    // Validate input
    if (isNaN(userAnswer) || answerInput.value.trim() === '') {
        feedback.textContent = '⚠️ Please enter a valid answer';
        feedback.className = 'feedback show';
        return;
    }

    answered = true;
    answerInput.disabled = true;

    // Check answer with tolerance for decimals
    const isCorrect = Math.abs(userAnswer - correctAnswer) < 0.01;

    if (isCorrect) {
        score++;
        correctAnswers++;
        feedback.textContent = '✓ Correct! Excellent work 🎉';
        feedback.className = 'feedback show correct';
    } else {
        feedback.textContent = `✗ Incorrect. The correct answer is: ${correctAnswer}`;
        feedback.className = 'feedback show incorrect';
    }

    // Auto move to next question
    setTimeout(() => {
        currentQuestionIndex++;
        answerInput.disabled = false;
        totalSolved++;
        loadQuestion();
    }, 2000);
}

// Skip Problem
function skipProblem() {
    if (answered) return;

    skipped++;
    currentQuestionIndex++;
    totalSolved++;
    
    const feedback = document.getElementById('feedback');
    feedback.textContent = '⊘ Problem skipped';
    feedback.className = 'feedback show skipped';

    setTimeout(() => {
        loadQuestion();
    }, 1500);
}

// End Quiz
function endQuiz() {
    // Update statistics
    stats.totalSolved += totalSolved;
    stats.correctAnswers += correctAnswers;
    localStorage.setItem('totalSolved', stats.totalSolved);
    localStorage.setItem('correctAnswers', stats.correctAnswers);

    // Calculate results
    const percentage = Math.round((score / currentProblems.length) * 100);
    const wrong = totalSolved - score - skipped;

    // Display results
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalTotal').textContent = currentProblems.length;
    document.getElementById('resultPercentage').textContent = percentage + '%';
    document.getElementById('resultCorrect').textContent = score;
    document.getElementById('resultWrong').textContent = wrong;
    document.getElementById('resultSkipped').textContent = skipped;

    // Performance feedback
    const feedbackElement = document.getElementById('performanceFeedback');
    let feedbackText = '';

    if (percentage >= 90) {
        feedbackText = '🌟 Outstanding! You are a math genius!';
    } else if (percentage >= 80) {
        feedbackText = '⭐ Excellent! Your performance is amazing!';
    } else if (percentage >= 70) {
        feedbackText = '👍 Great! Keep practicing to improve!';
    } else if (percentage >= 60) {
        feedbackText = '📚 Good! More practice will help you!';
    } else if (percentage >= 50) {
        feedbackText = '💪 Good effort! Don\'t give up and try again!';
    } else {
        feedbackText = '🎯 Don\'t give up! Practice makes perfect!';
    }

    feedbackElement.textContent = feedbackText;

    // Switch screens
    switchScreen('resultsScreen');
}

// Switch Screen
function switchScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Go Home
function goHome() {
    totalSolved = 0;
    correctAnswers = 0;
    score = 0;
    skipped = 0;
    currentQuestionIndex = 0;
    switchScreen('homeScreen');
    updateHomeStats();
}
