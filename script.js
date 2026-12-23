// Game State
let gameState = {
    teamName: '',
    selectedTeam: 'teamA',
    currentQuestionIndex: 0,
    score: 0,
    questions: [],
    answeredQuestions: [],
    hintUsed: false,
    isSubmittingAnswer: false
};

const mobileMapLayout = window.matchMedia('(max-width: 768px)');
const mapSection = document.querySelector('.map-section');
const cheerAudio = document.getElementById('cheerAudio');
cheerAudio.volume = 0.6;
const cheerAudioReady = fetch('crowd-cheer.wav')
    .then((response) => {
        if (!response.ok) {
            throw new Error(`Could not load celebration sound: ${response.status}`);
        }
        return response.blob();
    })
    .then((audio) => {
        cheerAudio.src = URL.createObjectURL(audio);
        return true;
    })
    .catch((error) => {
        console.warn('Celebration sound could not be loaded:', error);
        return false;
    });

document.getElementById('celebrationSound').addEventListener('change', (event) => {
    if (!event.target.checked) {
        cheerAudio.pause();
    }
});

function updateMapLayout() {
    mapSection.open = !mobileMapLayout.matches;
}

mobileMapLayout.addEventListener('change', updateMapLayout);
updateMapLayout();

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
    while (gameState.currentQuestionIndex < gameState.questions.length &&
           gameState.answeredQuestions.includes(gameState.currentQuestionIndex)) {
        gameState.currentQuestionIndex++;
    }

    if (gameState.currentQuestionIndex >= gameState.questions.length) {
        updateProgress();
        updateMap();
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
    gameState.isSubmittingAnswer = false;
    document.getElementById('submitAnswerBtn').disabled = false;
    document.getElementById('submitAnswerBtn').textContent = 'Submit Answer';
    document.getElementById('answerInput').focus();
    
    gameState.hintUsed = false;
    document.getElementById('hintBtn').textContent = 'Get Hint';

    // Update progress
    updateProgress();
    updateMap();
}

// Submit Answer
function submitAnswer() {
    if (gameState.isSubmittingAnswer) {
        return;
    }

    if (gameState.answeredQuestions.includes(gameState.currentQuestionIndex)) {
        showFeedback('Already answered! Moving to the next question.', 'success');
        return;
    }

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
        gameState.isSubmittingAnswer = true;
        document.getElementById('submitAnswerBtn').disabled = true;
        document.getElementById('submitAnswerBtn').textContent = 'Submitted';
        gameState.score += question.points;
        gameState.answeredQuestions.push(gameState.currentQuestionIndex);
        
        showFeedback(`✅ Correct! You earned ${question.points} points!`, 'success');
        
        // Trigger celebration animations
        celebrate();

        if (question.part === 'PHOTO CHALLENGES') {
            updateQuestionsList();
        }
        advanceQuestionAfterFeedback();
    } else {
        // Wrong answer
        showFeedback('❌ Not quite right. Try again or ask for a hint!', 'error');
    }
}

function advanceQuestionAfterFeedback() {
    const state = gameState;
    const questionIndex = gameState.currentQuestionIndex;
    setTimeout(() => {
        if (gameState === state && gameState.currentQuestionIndex === questionIndex) {
            gameState.currentQuestionIndex++;
            loadQuestion();
        }
    }, 2000);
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

function celebrate() {
    if (document.getElementById('celebrationSound').checked) {
        cheerAudioReady.then((ready) => {
            if (ready && document.getElementById('celebrationSound').checked) {
                cheerAudio.pause();
                cheerAudio.currentTime = 0;
                cheerAudio.play().catch((error) => {
                    console.warn('Celebration sound could not be played:', error);
                });
            }
        });
    }

    const fireworks = document.createElement('div');
    fireworks.className = 'fireworks';
    fireworks.setAttribute('aria-hidden', 'true');
    const colors = ['#d99a00', '#e02950', '#007eb4', '#398d1d', '#a737b9'];

    for (let burst = 0; burst < 3; burst++) {
        for (let spark = 0; spark < 12; spark++) {
            const particle = document.createElement('span');
            const angle = (spark / 12) * Math.PI * 2;
            particle.className = 'firework-spark';
            particle.style.left = `${25 + burst * 25}%`;
            particle.style.top = `${25 + (burst % 2) * 12}%`;
            particle.style.setProperty('--x', `${Math.cos(angle) * 65}px`);
            particle.style.setProperty('--y', `${Math.sin(angle) * 65}px`);
            particle.style.setProperty('--angle', `${spark * 30}deg`);
            particle.style.setProperty('--color', colors[(spark + burst) % colors.length]);
            particle.style.animationDelay = `${burst * 0.25}s`;
            fireworks.appendChild(particle);
        }
    }

    document.body.appendChild(fireworks);
    setTimeout(() => fireworks.remove(), 2200);
}

// Update Progress Display
function updateProgress() {
    const totalQuestions = gameState.questions.length;
    const currentQuestion = Math.min(gameState.currentQuestionIndex + 1, totalQuestions);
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
        const isCurrent = index === gameState.currentQuestionIndex && !isCompleted;
        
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
        
        if (gameState.answeredQuestions.includes(index)) {
            item.classList.add('completed');
        } else if (index === gameState.currentQuestionIndex) {
            item.classList.add('current');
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
    if (gameState.answeredQuestions.includes(questionIndex)) {
        console.warn('Photo challenge has already been answered.');
        return;
    }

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
        updateProgress();
        updateMap();

        if (questionIndex === gameState.currentQuestionIndex) {
            showFeedback(`✅ Correct! You earned ${question.points} points!`, 'success');
            advanceQuestionAfterFeedback();
        }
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
        hintUsed: false,
        isSubmittingAnswer: false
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
