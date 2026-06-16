const slides = [
    {
        type: 'content',
        title: 'What is Phishing?',
        content: `
            <p><strong>Phishing</strong> is a type of social engineering attack often used to steal user data, including login credentials and credit card numbers.</p>
            <p>It occurs when an attacker, masquerading as a trusted entity, dupes a victim into opening an email, instant message, or text message.</p>
            <div class="example-box">
                <strong>Did you know?</strong> 90% of all data breaches start with a phishing attack!
            </div>
        `
    },
    {
        type: 'content',
        title: 'Recognizing Phishing Emails',
        content: `
            <p>Look out for these red flags:</p>
            <ul>
                <li><strong>Urgent or threatening language:</strong> "Your account will be suspended in 24 hours!"</li>
                <li><strong>Generic greetings:</strong> "Dear Customer" instead of your actual name.</li>
                <li><strong>Mismatched URLs:</strong> The link text says "google.com" but points to "g00gle-login.com".</li>
                <li><strong>Unexpected attachments:</strong> Invoices or documents you didn't request.</li>
            </ul>
        `
    },
    {
        type: 'content',
        title: 'Social Engineering Tactics',
        content: `
            <p>Attackers manipulate human psychology to bypass security. Common tactics include:</p>
            <ul>
                <li><strong>Authority:</strong> Pretending to be a CEO or IT admin asking for immediate action.</li>
                <li><strong>Scarcity/Urgency:</strong> "Limited time offer" or "Immediate action required".</li>
                <li><strong>Familiarity:</strong> Hacked accounts of friends sending malicious links.</li>
            </ul>
        `
    },
    {
        type: 'quiz',
        title: 'Knowledge Check 1',
        question: 'You receive an email from your bank saying your account is blocked and providing a link to verify your identity. What should you do?',
        options: [
            'Click the link and provide your details immediately.',
            'Reply to the email asking if it is real.',
            'Do not click the link. Log in to your bank by typing the URL manually in your browser.',
            'Forward it to all your friends to warn them.'
        ],
        correct: 2,
        explanation: 'Always navigate directly to the trusted website rather than clicking links in unexpected emails.'
    },
    {
        type: 'content',
        title: 'Best Practices to Stay Safe',
        content: `
            <ul>
                <li><strong>Enable Multi-Factor Authentication (MFA):</strong> Adds an extra layer of security.</li>
                <li><strong>Hover before you click:</strong> Check the actual URL destination.</li>
                <li><strong>Keep software updated:</strong> Ensure your OS and browser have the latest security patches.</li>
                <li><strong>Report suspicious activity:</strong> Use your organization's phish reporting tool.</li>
            </ul>
        `
    },
    {
        type: 'quiz',
        title: 'Knowledge Check 2',
        question: 'Which of the following URLs is most likely a phishing site for "paypal.com"?',
        options: [
            'https://www.paypal.com/login',
            'https://login.paypal.com/auth',
            'http://www.paypal-secure-login.com/',
            'https://paypal.com/myaccount'
        ],
        correct: 2,
        explanation: 'The third URL is HTTP (not secure HTTPS) and uses a hyphenated domain "paypal-secure-login.com" instead of the official paypal.com domain.'
    },
    {
        type: 'content',
        title: 'Training Complete! 🎉',
        content: `
            <p>Congratulations! You now know how to spot phishing attempts and protect yourself and your organization.</p>
            <p>Remember: <strong>Think before you click!</strong></p>
        `
    }
];

let currentSlide = 0;
const slideContainer = document.getElementById('slide-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress');

function renderSlide() {
    const slide = slides[currentSlide];
    progressBar.style.width = \`\${((currentSlide + 1) / slides.length) * 100}%\`;
    
    if (currentSlide === 0) {
        prevBtn.classList.add('hidden');
    } else {
        prevBtn.classList.remove('hidden');
    }

    if (currentSlide === slides.length - 1) {
        nextBtn.textContent = 'Finish';
    } else {
        nextBtn.textContent = 'Next';
    }

    let html = \`<div class="slide"><h2>\${slide.title}</h2>\`;
    
    if (slide.type === 'content') {
        html += slide.content;
    } else if (slide.type === 'quiz') {
        html += \`<p><strong>\${slide.question}</strong></p>\`;
        html += \`<div class="quiz-options">\`;
        slide.options.forEach((opt, index) => {
            html += \`<button class="quiz-btn" onclick="checkAnswer(\${index}, \${slide.correct}, '\${slide.explanation}')">\${opt}</button>\`;
        });
        html += \`</div><div id="feedback" class="feedback"></div>\`;
    }
    
    html += \`</div>\`;
    slideContainer.innerHTML = html;
}

window.checkAnswer = function(selected, correct, explanation) {
    const btns = document.querySelectorAll('.quiz-btn');
    const feedback = document.getElementById('feedback');
    
    btns.forEach((btn, index) => {
        btn.disabled = true;
        if (index === correct) {
            btn.classList.add('correct');
        } else if (index === selected) {
            btn.classList.add('wrong');
        }
    });

    if (selected === correct) {
        feedback.textContent = '✅ Correct! ' + explanation;
        feedback.className = 'feedback correct-text';
    } else {
        feedback.textContent = '❌ Incorrect. ' + explanation;
        feedback.className = 'feedback wrong-text';
    }
}

nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        renderSlide();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
        currentSlide--;
        renderSlide();
    }
});

renderSlide();
