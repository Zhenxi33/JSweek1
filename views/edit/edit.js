// Edit View Controller
class EditView {
    constructor() {
        this.questions = this.loadQuestions();
        this.init();
    }
    
    loadQuestions() {
        try {
            const saved = localStorage.getItem('quizQuestions');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Error loading questions:', error);
            return [];
        }
    }
    
    init() {
        console.log('Edit View Initializing...');
        
        this.cacheElements();
        this.bindEvents();
        this.renderQuestions();
        
        console.log(`Loaded ${this.questions.length} questions for editing`);
    }
    
    cacheElements() {
        this.elements = {
            addBtn: document.getElementById('add-question-btn'),
            questionsList: document.getElementById('questions-list'),
            emptyState: document.getElementById('empty-state'),
            container: document.getElementById('questions-container')
        };
    }
    
    bindEvents() {
        this.elements.addBtn.addEventListener('click', () => this.addQuestion());
    }
    
    renderQuestions() {
        this.elements.questionsList.innerHTML = '';
        
        if (this.questions.length === 0) {
            this.show(this.elements.emptyState);
            return;
        }
        
        this.hide(this.elements.emptyState);
        
        this.questions.forEach((question, index) => {
            const questionElement = this.createQuestionElement(question, index);
            this.elements.questionsList.appendChild(questionElement);
        });
    }
    
    createQuestionElement(question, index) {
        const div = document.createElement('div');
        div.className = 'question-card';
        div.innerHTML = `
            <div class="question-header">
                <h3>Question #${index + 1}</h3>
                <div class="question-actions">
                    <button class="btn-edit" data-index="${index}">
                        ✏️ Edit
                    </button>
                    <button class="btn-delete" data-index="${index}">
                        🗑️ Delete
                    </button>
                </div>
            </div>
            <div class="question-content">
                <p><strong>${question.title}</strong></p>
                <div class="choices">
                    <div class="choice ${question.correct === 'A' ? 'correct' : ''}">
                        <strong>A:</strong> ${question.choiceA}
                    </div>
                    <div class="choice ${question.correct === 'B' ? 'correct' : ''}">
                        <strong>B:</strong> ${question.choiceB}
                    </div>
                    <div class="choice ${question.correct === 'C' ? 'correct' : ''}">
                        <strong>C:</strong> ${question.choiceC}
                    </div>
                    <div class="choice ${question.correct === 'D' ? 'correct' : ''}">
                        <strong>D:</strong> ${question.choiceD}
                    </div>
                </div>
                <p class="correct-answer">
                    ✅ Correct Answer: <strong>${question.correct}</strong>
                </p>
            </div>
        `;
        
        // Add event listeners
        const editBtn = div.querySelector('.btn-edit');
        const deleteBtn = div.querySelector('.btn-delete');
        
        editBtn.addEventListener('click', () => this.editQuestion(index));
        deleteBtn.addEventListener('click', () => this.deleteQuestion(index));
        
        return div;
    }
    
    addQuestion() {
        const newQuestion = {
            title: "Enter your question here",
            choiceA: "Option A",
            choiceB: "Option B",
            choiceC: "Option C",
            choiceD: "Option D",
            correct: "A"
        };
        
        this.questions.push(newQuestion);
        this.saveQuestions();
        this.renderQuestions();
        
        // Scroll to new question
        setTimeout(() => {
            const lastQuestion = this.elements.questionsList.lastElementChild;
            if (lastQuestion) {
                lastQuestion.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 100);
    }
    
    editQuestion(index) {
        const question = this.questions[index];
        
        const newTitle = prompt("Question text:", question.title);
        if (newTitle === null) return; // User cancelled
        
        const newChoiceA = prompt("Choice A:", question.choiceA) || question.choiceA;
        const newChoiceB = prompt("Choice B:", question.choiceB) || question.choiceB;
        const newChoiceC = prompt("Choice C:", question.choiceC) || question.choiceC;
        const newChoiceD = prompt("Choice D:", question.choiceD) || question.choiceD;
        
        let newCorrect = prompt("Correct answer (A, B, C, or D):", question.correct);
        if (newCorrect && ['A', 'B', 'C', 'D'].includes(newCorrect.toUpperCase())) {
            newCorrect = newCorrect.toUpperCase();
        } else {
            newCorrect = question.correct; // Keep old value if invalid
        }
        
        // Update question
        this.questions[index] = {
            title: newTitle,
            choiceA: newChoiceA,
            choiceB: newChoiceB,
            choiceC: newChoiceC,
            choiceD: newChoiceD,
            correct: newCorrect
        };
        
        this.saveQuestions();
        this.renderQuestions();
    }
    
    deleteQuestion(index) {
        if (confirm(`Are you sure you want to delete question #${index + 1}?\n\n"${this.questions[index].title}"`)) {
            this.questions.splice(index, 1);
            this.saveQuestions();
            this.renderQuestions();
        }
    }
    
    saveQuestions() {
        try {
            localStorage.setItem('quizQuestions', JSON.stringify(this.questions));
            console.log(`Saved ${this.questions.length} questions to localStorage`);
            
            // Show success feedback
            this.showSaveFeedback();
        } catch (error) {
            console.error('Error saving questions:', error);
            alert('Error saving questions. Please try again.');
        }
    }
    
    showSaveFeedback() {
        // Create a temporary success message
        const feedback = document.createElement('div');
        feedback.textContent = '✅ Changes saved!';
        feedback.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #4CAF50;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 2000;
            font-weight: bold;
        `;
        
        document.body.appendChild(feedback);
        
        // Remove after 2 seconds
        setTimeout(() => {
            document.body.removeChild(feedback);
        }, 2000);
    }
    
    show(element) {
        if (element) element.classList.remove('hidden');
    }
    
    hide(element) {
        if (element) element.classList.add('hidden');
    }
}

// Initialize Edit View
document.addEventListener('DOMContentLoaded', () => {
    window.editView = new EditView();
});