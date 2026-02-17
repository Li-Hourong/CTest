function enableAutoJump() {
    const inputs = Array.from(document.querySelectorAll('input'));

    inputs.forEach((input, index) => {
        input.addEventListener('focus', () => {
            input.select();
        });

        input.addEventListener('input', () => {
            if (input.value.length > 1) {
                input.value = input.value.slice(-1);
            }
            if (input.value.length === 1 && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', (event) => {
            if (event.key === 'Backspace' && input.value === '' && index > 0) {
                const prev = inputs[index - 1];
                prev.value = '';
                prev.focus();
                event.preventDefault();
            }
        });
    });
}

function checkAnswers() {
    const inputs = document.querySelectorAll('input');
    let correctCount = 0;

    inputs.forEach((input) => {
        const userAnswer = input.value.trim().toLowerCase();
        const correctAnswer = input.getAttribute('data-answer').toLowerCase();

        if (userAnswer === correctAnswer) {
            input.className = 'correct';
            correctCount++;
        } else {
            input.className = 'wrong';
        }
    });

    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `Score ${correctCount} / ${inputs.length}`;
    resultDiv.style.color = correctCount === inputs.length ? '#27ae60' : '#e74c3c';
}

function resetQuiz() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach((input) => {
        input.value = '';
        input.className = '';
    });
    document.getElementById('result').innerText = '';
}

function toggleOriginal(button) {
    const originalText = document.getElementById('original-text');
    const isHidden = originalText.style.display === 'none' || originalText.style.display === '';

    if (isHidden) {
        originalText.style.display = 'block';
        button.innerText = 'Hide Original';
    } else {
        originalText.style.display = 'none';
        button.innerText = 'Show Original';
    }
}

function bindButtons() {
    const checkBtn = document.getElementById('check-btn');
    const resetBtn = document.getElementById('reset-btn');
    const showBtn = document.getElementById('show-btn');

    checkBtn.addEventListener('click', checkAnswers);
    resetBtn.addEventListener('click', resetQuiz);
    showBtn.addEventListener('click', () => toggleOriginal(showBtn));
}

bindButtons();
enableAutoJump();
