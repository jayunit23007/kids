// Game State
let gameState = {
    teamName: '',
    selectedTeam: 'teamA',
    currentQuestionIndex: 0,
    score: 0,
    questions: [],
    answeredQuestions: [],
    hintUsed: false
};

// Initialize Game
function startHunt() {
    const teamNameInput = document.getElementById('teamNameInput').value.trim();
    if (!teamNameInput) {
        alert('Please enter your team name!');
        return;
    }

    gameState.teamName = teamNameInput;
    gameState.selectedTeam = document.querySelector('input[name="team"]:checked').value;
    gameState.questions = huntData.teamPaths[gameState.selectedTeam];
    gameState.currentQuestionIndex = 0;
    gameState.score = 0;
    gameState.answeredQuestions = [];

    // Switch screens
    document.getElementById('startScreen').classList.remove('active');
    document.getElementById('gameScreen').classList.add('active');

    // Update header
    document.getElementById('teamNameDisplay').textContent = gameState.teamName;

    // Load first question
    loadQuestion();
    updateMap();
    updateQuestionsList();
}

// Load Current Question
function loadQuestion() {
    if (gameState.currentQuestionIndex >= gameState.questions.length) {
        showCompletion();
        return;
    }

    const question = gameState.questions[gameState.currentQuestionIndex];
    
    // Update part label
    document.getElementById('partLabel').textContent = question.part;
    
    // Update location name
    document.getElementById('locationName').textContent = `${gameState.currentQuestionIndex + 1}. ${question.location}`;
    
    // Update clue
    document.getElementById('clueText').textContent = question.clue;
    
    // Clear previous states
    document.getElementById('answerInput').value = '';
    document.getElementById('hintBox').style.display = 'none';
    document.getElementById('feedbackBox').style.display = 'none';
    document.getElementById('answerInput').focus();
    
    gameState.hintUsed = false;
    document.getElementById('hintBtn').textContent = 'Get Hint';

    // Update progress
    updateProgress();
    updateMap();
}

// Submit Answer
function submitAnswer() {
    const userAnswer = document.getElementById('answerInput').value.trim().toLowerCase();
    const question = gameState.questions[gameState.currentQuestionIndex];
    
    if (!userAnswer) {
        showFeedback('Please enter an answer!', 'error');
        return;
    }

    const isCorrect = question.answers.some(answer => 
        userAnswer.includes(answer) || answer.includes(userAnswer)
    );

    if (isCorrect) {
        // Correct answer
        gameState.score += question.points;
        gameState.answeredQuestions.push(gameState.currentQuestionIndex);
        
        showFeedback(`✅ Correct! You earned ${question.points} points!`, 'success');
        
        // Trigger celebration animations
        celebrate();
        
        // Move to next question after a delay
        setTimeout(() => {
            gameState.currentQuestionIndex++;
            loadQuestion();
        }, 2000);
    } else {
        // Wrong answer
        showFeedback('❌ Not quite right. Try again or ask for a hint!', 'error');
    }
}

// Show Hint
function showHint() {
    if (gameState.hintUsed) {
        return;
    }

    gameState.hintUsed = true;
    const question = gameState.questions[gameState.currentQuestionIndex];
    
    document.getElementById('hintBtn').textContent = 'Hint Shown';
    document.getElementById('hintBtn').disabled = true;
    
    const hintBox = document.getElementById('hintBox');
    hintBox.textContent = `💡 Hint: ${question.hint}`;
    hintBox.style.display = 'block';
}

// Show Feedback
function showFeedback(message, type) {
    const feedbackBox = document.getElementById('feedbackBox');
    feedbackBox.textContent = message;
    feedbackBox.className = `feedback-box ${type}`;
    feedbackBox.style.display = 'block';
}

// Celebration animation for correct answers
function celebrate() {
    // Create celebration container
    const celebrationContainer = document.createElement('div');
    celebrationContainer.className = 'celebration-container';
    document.body.appendChild(celebrationContainer);

    // Show success popup with emoji
    const successPopup = document.createElement('div');
    successPopup.className = 'success-popup';
    successPopup.innerHTML = '🎉 AWESOME! 🎉';
    celebrationContainer.appendChild(successPopup);

    // Create confetti pieces
    const confettiEmojis = ['🎉', '⭐', '✨', '🌟', '💫', '🎊', '🏆', '👏'];
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = `confetti-piece ${['left', 'center', 'right'][Math.floor(Math.random() * 3)]}`;
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = window.innerHeight / 2 + 'px';
        confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
        confetti.style.fontSize = (20 + Math.random() * 30) + 'px';
        document.body.appendChild(confetti);

        // Remove after animation
        setTimeout(() => confetti.remove(), 1500);
    }

    // Create star burst
    const starBurst = document.createElement('div');
    starBurst.className = 'victory-burst';
    for (let i = 0; i < 12; i++) {
        const star = document.createElement('div');
        star.className = 'burst-star';
        star.textContent = '⭐';
        star.style.fontSize = '24px';
        star.style.left = (Math.cos((i / 12) * Math.PI * 2) * 60) + 'px';
        star.style.top = (Math.sin((i / 12) * Math.PI * 2) * 60) + 'px';
        starBurst.appendChild(star);
    }
    document.body.appendChild(starBurst);

    // Bounce the score display
    const scoreDisplay = document.getElementById('scoreDisplay');
    scoreDisplay.classList.add('score-bounce');
    setTimeout(() => scoreDisplay.classList.remove('score-bounce'), 800);

    // Flash background
    const gameContainer = document.querySelector('.game-container');
    if (gameContainer) {
        gameContainer.classList.add('flash-bg');
        setTimeout(() => gameContainer.classList.remove('flash-bg'), 600);
    }

    // Remove celebration container after animation
    setTimeout(() => celebrationContainer.remove(), 2000);
    setTimeout(() => starBurst.remove(), 1500);
}

// Update Progress Display
function updateProgress() {
    const totalQuestions = gameState.questions.length;
    const currentQuestion = gameState.currentQuestionIndex + 1;
    const totalPoints = totalQuestions * 10;
    
    const scoreDisplay = document.getElementById('scoreDisplay');
    scoreDisplay.textContent = `Score: ${gameState.score} / ${totalPoints}`;
    // Add animation class
    scoreDisplay.classList.add('update');
    setTimeout(() => scoreDisplay.classList.remove('update'), 600);
    
    document.getElementById('progressDisplay').textContent = `Progress: ${currentQuestion} / ${totalQuestions}`;
    
    // Update progress bar
    const progressPercent = (currentQuestion / totalQuestions) * 100;
    document.getElementById('progressFill').style.width = progressPercent + '%';
    
    // Update questions list
    updateQuestionsList();
}

// Update Map with Current Location
function updateMap() {
    const checkpointsGroup = document.getElementById('checkpoints');
    checkpointsGroup.innerHTML = '';

    gameState.questions.forEach((q, index) => {
        const isCompleted = gameState.answeredQuestions.includes(index);
        const isCurrent = index === gameState.currentQuestionIndex;
        
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        marker.setAttribute('cx', q.x);
        marker.setAttribute('cy', q.y);
        marker.setAttribute('r', isCurrent ? '4' : isCompleted ? '3' : '2.5');
        
        if (isCurrent) {
            marker.setAttribute('fill', '#ff6b6b');
            marker.setAttribute('stroke', '#fff');
            marker.setAttribute('stroke-width', '2');
        } else if (isCompleted) {
            marker.setAttribute('fill', '#51cf66');
            marker.setAttribute('stroke', '#2d5016');
            marker.setAttribute('stroke-width', '1');
        } else {
            marker.setAttribute('fill', '#ccc');
            marker.setAttribute('stroke', '#999');
            marker.setAttribute('stroke-width', '1');
        }
        
        // Add title for tooltip
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        title.textContent = `${index + 1}. ${q.location}`;
        marker.appendChild(title);
        
        checkpointsGroup.appendChild(marker);
    });
}

// Update Questions List Display
function updateQuestionsList() {
    const questionsList = document.getElementById('questionsList');
    const photosList = document.getElementById('photosList');
    const photosInputArea = document.getElementById('photosInputArea');
    questionsList.innerHTML = '';
    photosList.innerHTML = '';
    photosInputArea.innerHTML = '';
    
    gameState.questions.forEach((q, index) => {
        const isPhoto = q.part === "PHOTO CHALLENGES";
        const container = isPhoto ? photosList : questionsList;
        const itemClass = isPhoto ? 'photo-item' : 'question-item';
        
        const item = document.createElement('div');
        item.className = itemClass;
        
        if (index === gameState.currentQuestionIndex) {
            item.classList.add('current');
        } else if (gameState.answeredQuestions.includes(index)) {
            item.classList.add('completed');
        }
        
        const statusIcon = gameState.answeredQuestions.includes(index) ? '✓' : (index === gameState.currentQuestionIndex ? '→' : '○');
        item.textContent = `${statusIcon} ${index + 1}. ${q.location}`;
        
        container.appendChild(item);
    });
    
    // Add input fields for photo challenges
    gameState.questions.forEach((q, index) => {
        if (q.part === "PHOTO CHALLENGES") {
            const isCompleted = gameState.answeredQuestions.includes(index);
            
            const inputGroup = document.createElement('div');
            inputGroup.className = 'photo-input-group';
            
            const label = document.createElement('span');
            label.style.cssText = 'font-size: 0.8em; white-space: nowrap; color: #ffd700; font-weight: 500;';
            label.textContent = `Q${index + 1}:`;
            
            const input = document.createElement('input');
            input.type = 'text';
            input.placeholder = q.clue;
            input.disabled = isCompleted;
            input.id = `photo-input-${index}`;
            
            const submitBtn = document.createElement('button');
            submitBtn.className = 'photo-submit-btn';
            submitBtn.textContent = '✓';
            submitBtn.disabled = isCompleted;
            submitBtn.onclick = () => submitPhotoAnswer(index);
            
            inputGroup.appendChild(label);
            inputGroup.appendChild(input);
            inputGroup.appendChild(submitBtn);
            photosInputArea.appendChild(inputGroup);
        }
    });
}

// Submit photo challenge answer
function submitPhotoAnswer(questionIndex) {
    const input = document.getElementById(`photo-input-${questionIndex}`);
    const userAnswer = input.value.trim().toLowerCase();
    
    if (!userAnswer) {
        return;
    }
    
    const question = gameState.questions[questionIndex];
    const isCorrect = question.answers.some(answer => 
        userAnswer.includes(answer) || answer.includes(userAnswer)
    );
    
    if (isCorrect) {
        // Mark as answered
        gameState.score += question.points;
        gameState.answeredQuestions.push(questionIndex);
        
        // Trigger mini celebration for photo challenge
        celebrate();
        
        // Update display
        input.disabled = true;
        input.value = userAnswer;
        updateQuestionsList();
        updateProgress();
    }
}

// Show Completion Screen
function showCompletion() {
    document.getElementById('questionContent').style.display = 'none';
    document.getElementById('completionContent').style.display = 'block';
    
    document.getElementById('finalTeamName').textContent = gameState.teamName;
    const totalPoints = gameState.questions.length * 10;
    document.getElementById('finalScore').textContent = `${gameState.score} / ${totalPoints}`;
    
    // Determine message based on score
    if (gameState.score === totalPoints) {
        document.getElementById('scoreMessage').textContent = '🏆 Perfect Score! You are the ultimate Tower Expert!';
    } else if (gameState.score >= totalPoints * 0.85) {
        document.getElementById('scoreMessage').textContent = '🥇 Fantastic! You are a Tower of London Master!';
    } else if (gameState.score >= totalPoints * 0.70) {
        document.getElementById('scoreMessage').textContent = '🥈 Great job! You discovered many Tower secrets!';
    } else if (gameState.score >= totalPoints * 0.50) {
        document.getElementById('scoreMessage').textContent = '🥉 Good exploration! Keep discovering!';
    } else {
        document.getElementById('scoreMessage').textContent = 'Well done! You explored the Tower!';
    }
}

// Restart Hunt
function restartHunt() {
    document.getElementById('gameScreen').classList.remove('active');
    document.getElementById('startScreen').classList.add('active');
    
    // Reset form
    document.getElementById('teamNameInput').value = '';
    document.querySelector('input[name="team"]').checked = true;
    
    // Reset game state
    gameState = {
        teamName: '',
        selectedTeam: 'teamA',
        currentQuestionIndex: 0,
        score: 0,
        questions: [],
        answeredQuestions: [],
        hintUsed: false
    };

    // Reset completion screen
    document.getElementById('questionContent').style.display = 'block';
    document.getElementById('completionContent').style.display = 'none';
}

// Settings Modal Functions
function showSettings() {
    document.getElementById('settingsModal').style.display = 'block';
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

function resetGame() {
    if (confirm('Are you sure you want to reset this game? Your progress will be lost.')) {
        restartHunt();
        closeSettings();
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('settingsModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Handle Enter key in input
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        submitAnswer();
    }
}
