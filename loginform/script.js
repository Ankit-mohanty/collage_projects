
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const submitBtn = document.getElementById('submitBtn');

// Toggle password visibility
togglePassword.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    
    // Add rotation animation
    togglePassword.style.transform = 'translateY(-50%) rotate(180deg)';
    setTimeout(() => {
        togglePassword.style.transform = 'translateY(-50%) rotate(0deg)';
    }, 300);
});

// Form submission
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form values
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    // Validate inputs
    if (!validateEmail(email)) {
        showError(emailInput, 'Please enter a valid email address');
        return;
    }
    
    if (password.length < 6) {
        showError(passwordInput, 'Password must be at least 6 characters');
        return;
    }
    
    // Show loading state
    submitBtn.classList.add('loading');
    
    // Simulate API call
    await simulateLogin(email, password);
    
    // Remove loading state
    submitBtn.classList.remove('loading');
});

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show error
function showError(input, message) {
    // Add shake animation
    input.style.animation = 'shake 0.5s';
    input.style.borderColor = '#ff6b6b';
    
    setTimeout(() => {
        input.style.animation = '';
        input.style.borderColor = '#e0e0e0';
    }, 500);
    
    // You can add a toast notification here
    alert(message);
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Simulate login (replace with actual API call)
async function simulateLogin(email, password) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Login attempt:', { email, password });
            alert(`Login successful! Welcome back, ${email}`);
            resolve();
        }, 2000);
    });
}

// Add focus animations
const inputs = document.querySelectorAll('.input-field');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
    });
});

// Social login buttons
const socialBtns = document.querySelectorAll('.social-btn');
socialBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const platform = btn.classList[1];
        console.log(`Login with ${platform}`);
        alert(`${platform.charAt(0).toUpperCase() + platform.slice(1)} login coming soon!`);
    });
});

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

submitBtn.addEventListener('click', createRipple);

// Add ripple styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleAnim {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
