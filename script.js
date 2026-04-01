// Grade system with point values
const GRADE_SYSTEM = {
    'A+': 4.00,
    'A': 4.00,
    'A-': 3.75,
    'B+': 3.50,
    'B': 3.00,
    'B-': 2.75,
    'C+': 2.50,
    'C': 2.00,
    'C-': 1.75,
    'D': 1.00
};

// Subject list with default credit hours
const SUBJECTS_LIST = [
    { name: 'Anthropology', credits: 5 },
    { name: 'Applied Mathematics', credits: 6 },
    { name: 'Communicative English Skills I', credits: 5 },
    { name: 'Communicative English Skills II', credits: 5 },
    { name: 'Entrepreneurship', credits: 5 },
    { name: 'General Biology', credits: 5 },
    { name: 'General Chemistry', credits: 5 },
    { name: 'General Physics', credits: 5 },
    { name: 'Global Trends', credits: 4 },
    { name: 'Geography', credits: 5 },
    { name: 'History', credits: 5 },
    { name: 'Economics', credits: 5 },
    { name: 'Emerging Technology', credits: 5 },
    { name: 'Inclusiveness', credits: 5 },
    { name: 'Logic', credits: 5 },
    { name: 'Mathematics for Natural Science', credits: 5 },
    { name: 'Civics', credits: 4 }
];

// GPA Performance Labels
const GPA_LABELS = {
    getLabel: function(gpa) {
        if (gpa >= 3.8) return 'Excellent';
        if (gpa >= 3.5) return 'Very Good';
        if (gpa >= 3.0) return 'Good';
        if (gpa >= 2.5) return 'Satisfactory';
        if (gpa >= 2.0) return 'Fair';
        if (gpa >= 1.0) return 'Poor';
        return '---';
    }
};

// State management
let subjects = [];
let nextId = 0;

// DOM Elements
const subjectsList = document.getElementById('subjectsList');
const addSubjectBtn = document.getElementById('addSubjectBtn');
const resetBtn = document.getElementById('resetBtn');
const saveBtn = document.getElementById('saveBtn');
const themeToggle = document.getElementById('themeToggle');
const gpaResult = document.getElementById('gpaResult');
const gpaLabel = document.getElementById('gpaLabel');
const totalCreditsEl = document.getElementById('totalCredits');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    loadData();
    setupEventListeners();
    if (subjects.length === 0) {
        addSubject();
    }
    updateDisplay();
});

// Event Listeners
function setupEventListeners() {
    addSubjectBtn.addEventListener('click', addSubject);
    resetBtn.addEventListener('click', resetAll);
    saveBtn.addEventListener('click', saveData);
    themeToggle.addEventListener('click', toggleTheme);
}

// Add new subject row
function addSubject() {
    const id = nextId++;
    const subject = {
        id,
        name: '',
        grade: '',
        credits: ''
    };
    subjects.push(subject);
    renderSubjects();
    updateDisplay();
}

// Remove subject row
function removeSubject(id) {
    subjects = subjects.filter(s => s.id !== id);
    renderSubjects();
    updateDisplay();
}

// Render all subject rows
function renderSubjects() {
    subjectsList.innerHTML = '';
    
    if (subjects.length === 0) {
        subjectsList.innerHTML = '<div class="empty-state"><p>No courses added yet. Click "Add Course" to get started!</p></div>';
        return;
    }

    subjects.forEach(subject => {
        const row = document.createElement('div');
        row.className = 'subject-row';
        
        // Subject dropdown
        const subjectSelect = document.createElement('select');
        subjectSelect.innerHTML = '<option value="">Select a course...</option>';
        SUBJECTS_LIST.forEach(s => {
            const option = document.createElement('option');
            option.value = s.name;
            option.textContent = s.name;
            if (subject.name === s.name) option.selected = true;
            subjectSelect.appendChild(option);
        });
        subjectSelect.addEventListener('change', (e) => {
            subject.name = e.target.value;
            const selectedSubject = SUBJECTS_LIST.find(s => s.name === e.target.value);
            if (selectedSubject) {
                subject.credits = selectedSubject.credits;
                creditsInput.value = selectedSubject.credits;
            }
            updateDisplay();
        });

        // Grade dropdown
        const gradeSelect = document.createElement('select');
        gradeSelect.innerHTML = '<option value="">Select grade...</option>';
        Object.keys(GRADE_SYSTEM).forEach(grade => {
            const option = document.createElement('option');
            option.value = grade;
            option.textContent = grade;
            if (subject.grade === grade) option.selected = true;
            gradeSelect.appendChild(option);
        });
        gradeSelect.addEventListener('change', (e) => {
            subject.grade = e.target.value;
            updateDisplay();
        });

        // Credits input
        const creditsInput = document.createElement('input');
        creditsInput.type = 'number';
        creditsInput.min = '0';
        creditsInput.step = '0.5';
        creditsInput.value = subject.credits || '';
        creditsInput.placeholder = 'Credits';
        creditsInput.addEventListener('input', (e) => {
            subject.credits = parseFloat(e.target.value) || 0;
            updateDisplay();
        });

        // Remove button
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn btn-danger';
        removeBtn.textContent = '✕ Remove';
        removeBtn.addEventListener('click', () => removeSubject(subject.id));

        // Form groups
        const subjectGroup = document.createElement('div');
        subjectGroup.className = 'form-group';
        subjectGroup.innerHTML = '<label>Course</label>';
        subjectGroup.appendChild(subjectSelect);

        const gradeGroup = document.createElement('div');
        gradeGroup.className = 'form-group';
        gradeGroup.innerHTML = '<label>Grade</label>';
        gradeGroup.appendChild(gradeSelect);

        const creditsGroup = document.createElement('div');
        creditsGroup.className = 'form-group';
        creditsGroup.innerHTML = '<label>Credits</label>';
        creditsGroup.appendChild(creditsInput);

        row.appendChild(subjectGroup);
        row.appendChild(gradeGroup);
        row.appendChild(creditsGroup);
        row.appendChild(removeBtn);

        subjectsList.appendChild(row);
    });
}

// Calculate GPA using weighted formula
function calculateGPA() {
    let totalPoints = 0;
    let totalCredits = 0;

    subjects.forEach(subject => {
        if (subject.grade && subject.credits) {
            const gradePoint = GRADE_SYSTEM[subject.grade];
            const credits = parseFloat(subject.credits) || 0;
            
            totalPoints += gradePoint * credits;
            totalCredits += credits;
        }
    });

    const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    return { gpa: parseFloat(gpa.toFixed(2)), totalCredits };
}

// Update display
function updateDisplay() {
    const { gpa, totalCredits } = calculateGPA();
    
    gpaResult.textContent = gpa.toFixed(2);
    gpaLabel.textContent = GPA_LABELS.getLabel(gpa);
    totalCreditsEl.textContent = totalCredits.toFixed(1);
}

// Save data to localStorage
function saveData() {
    const data = {
        subjects,
        nextId,
        theme: document.documentElement.classList.contains('light-theme') ? 'light' : 'dark'
    };
    localStorage.setItem('gpaCalculatorData', JSON.stringify(data));
    
    // Show success feedback
    showNotification('Progress saved successfully!');
}

// Load data from localStorage
function loadData() {
    const saved = localStorage.getItem('gpaCalculatorData');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            subjects = data.subjects || [];
            nextId = data.nextId || subjects.length;
        } catch (e) {
            console.error('Error loading data:', e);
        }
    }
}

// Reset all data
function resetAll() {
    if (confirm('Are you sure you want to clear all courses and data?')) {
        subjects = [];
        nextId = 0;
        localStorage.removeItem('gpaCalculatorData');
        renderSubjects();
        updateDisplay();
        showNotification('All data cleared!');
    }
}

// Theme toggle
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.classList.contains('light-theme');
    
    if (isDark) {
        html.classList.remove('light-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        html.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
    }
}

// Load theme preference
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !prefersDark)) {
        document.documentElement.classList.add('light-theme');
    }
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 16px 24px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        font-weight: 600;
        max-width: 90%;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}
