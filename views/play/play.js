// Play View Controller
class PlayView {
    constructor() {
        this.questions = this.loadQuestions();
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.init();
    }
    
    loadQuestions() {
        try {
            const saved = localStorage.getItem('quizQuestions');
            return saved ? JSON.parse(saved) : this.getDefaultQuestions();
        } catch (error) {
            console.error('Error loading questions:', error);
            return this.getDefaultQuestions();
        }
    }
    
    getDefaultQuestions() {
        return [
            {
                title: "What does HTML stand for?",
                choiceA: "Hi Thierry More Laught",
                choiceB: "How To move Left",
                choiceC: "Ho Theary Missed the Laundry!",
                choiceD: "Hypertext Markup Language",
                correct: "D"
            },
            {
                title: "What does CSS stand for?",
                choiceA: "Cisco and Super Start",
                choiceB: "Ci So Sa",
                choiceC: "Cascading Style Sheets",
                choiceD: "I don't know!",
                correct: "C"
            },
            {
                title: "What does JS stand for?",
                choiceA: "Junior Stars",
                choiceB: "Justing Star",
                choiceC: "JavaScript",
                choiceD: "RonanScript",
                correct: "C"
            }
        ];
    }
    
    init() {
        console.log('Play View Initializing...');
        
        this.cacheElements();
        this.bindEvents();
        this.showStartScreen();
        
        console.log(`Loaded ${this.questions.length} questions`);
    }
    
    cacheElements() {
        this.elements = {
            start: document.getElementById('start'),
            quiz: document.getElementById('quiz'),
            question: document.getElementById('question'),
            progress: document.getElementById('question-progress'),
            choiceA: document.getElementById('A'),
            choiceB: document.getElementById('B'),
            choiceC: document.getElementById('C'),
            choiceD: document.getElementById('D'),
            scoreContainer: document.getElementById('scoreContainer'),
            score: document.getElementById('score')
        };
    }
    
    bindEvents() {
        this.elements.start.addEventListener('click', () => this.startQuiz());
        
        [this.elements.choiceA, this.elements.choiceB, 
         this.elements.choiceC, this.elements.choiceD].forEach((choice, index) => {
            choice.addEventListener('click', () => {
                const answer = ['A', 'B', 'C', 'D'][index];
                this.submitAnswer(answer);
            });
        });
    }
    
    startQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        
        this.hide(this.elements.start);
        this.hide(this.elements.scoreContainer);
        this.show(this.elements.quiz);
        
        this.loadQuestion();
    }
    
    loadQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.showResults();
            return;
        }
        
        const question = this.questions[this.currentQuestionIndex];
        
        // Update UI
        this.elements.question.textContent = question.title;
        this.elements.progress.textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
        
        this.elements.choiceA.textContent = question.choiceA;
        this.elements.choiceB.textContent = question.choiceB;
        this.elements.choiceC.textContent = question.choiceC;
        this.elements.choiceD.textContent = question.choiceD;
    }
    
    submitAnswer(selectedAnswer) {
        const question = this.questions[this.currentQuestionIndex];
        
        if (selectedAnswer === question.correct) {
            this.score++;
        }
        
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < this.questions.length) {
            this.loadQuestion();
        } else {
            this.showResults();
        }
    }
    
    showResults() {
        this.hide(this.elements.quiz);
        this.show(this.elements.scoreContainer);
        
        const percentage = Math.round((this.score / this.questions.length) * 100);
        const emoji = this.getScoreEmoji(percentage);
        
        this.elements.score.innerHTML = `
            <h2>🎉 Quiz Complete!</h2>
            <p>You answered ${this.score} out of ${this.questions.length} questions correctly</p>
            <p>Score: <strong>${percentage}%</strong></p>
            <p style="font-size: 64px; margin: 20px 0;">${emoji}</p>
            
            <div style="margin-top: 30px;">
                <button class="retry-btn" onclick="window.playView.restartQuiz()">
                    🔄 Try Again
                </button>
            </div>
        `;
    }
    
    getScoreEmoji(percentage) {
        if (percentage >= 90) return "🏆";
        if (percentage >= 80) return "🎯";
        if (percentage >= 70) return "👍";
        if (percentage >= 60) return "🙂";
        if (percentage >= 50) return "😐";
        if (percentage >= 30) return "😕";
        return "😢";
    }
    
    restartQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        
        this.hide(this.elements.scoreContainer);
        this.show(this.elements.start);
    }
    
    show(element) {
        if (element) element.classList.remove('hidden');
    }
    
    hide(element) {
        if (element) element.classList.add('hidden');
    }
}

// Initialize Play View
document.addEventListener('DOMContentLoaded', () => {
    window.playView = new PlayView();
});
