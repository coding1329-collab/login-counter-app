import './style.css';

// Get all the HTML elements we need to work with
const loginPage = document.getElementById('login-page') as HTMLDivElement;
const mainContent = document.getElementById('main-content') as HTMLDivElement;
const loginForm = document.getElementById('login-form') as HTMLFormElement;
const emailInput = document.getElementById('email') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const termsCheckbox = document.getElementById('terms-policy') as HTMLInputElement;
const emailError = document.getElementById('email-error') as HTMLParagraphElement;
const passwordError = document.getElementById('password-error') as HTMLParagraphElement;
const loginButton = loginForm.querySelector('button[type="submit"]') as HTMLButtonElement;


// --- Validation Functions ---
function isEmailValid(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function isPasswordStrong(password: string): boolean {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/;
  return regex.test(password);
}

function validateForm() {
  let areFieldsValid = true;

  if (!isEmailValid(emailInput.value)) {
    emailError.textContent = 'Please enter a valid email address.';
    areFieldsValid = false;
  } else {
    emailError.textContent = ''; 
  }

  if (!isPasswordStrong(passwordInput.value)) {
    passwordError.textContent = 'Use uppercase, lowercase, a digit, & a special character.';
    areFieldsValid = false;
  } else {
    passwordError.textContent = '';
  }

  termsCheckbox.disabled = !areFieldsValid;

  if (termsCheckbox.disabled) {
      termsCheckbox.checked = false;
  }
  
  const isFormFullyReady = areFieldsValid && termsCheckbox.checked;
  loginButton.disabled = !isFormFullyReady;
}

// --- Event Listeners ---
emailInput.addEventListener('input', validateForm);
passwordInput.addEventListener('input', validateForm);
termsCheckbox.addEventListener('change', validateForm);

loginForm.addEventListener('submit', (event) => {
  event.preventDefault(); 
  validateForm(); 

  if (!loginButton.disabled) {
    loginPage.classList.add('hidden');
    mainContent.classList.remove('hidden');
  }
});

// --- Initial State ---
loginButton.disabled = true;
termsCheckbox.disabled = true;


// --- Counter Functionality ---
const counterDisplay = document.getElementById('counter-display') as HTMLParagraphElement;
const incrementBtn = document.getElementById('increment-btn') as HTMLButtonElement;
const decrementBtn = document.getElementById('decrement-btn') as HTMLButtonElement;

const MAX_COUNT = 50;
const MIN_COUNT = 0;
let count = 0;

function updateCounterDisplay() {
  counterDisplay.textContent = count.toString();
  incrementBtn.disabled = count >= MAX_COUNT;
  decrementBtn.disabled = count <= MIN_COUNT;
}

incrementBtn.addEventListener('click', () => {
  if (count < MAX_COUNT) {
    count++;
    updateCounterDisplay();
  }
});

decrementBtn.addEventListener('click', () => {
  if (count > MIN_COUNT) {
    count--;
    updateCounterDisplay();
  }
});

updateCounterDisplay();


// --- Theme Switcher Functionality ---
const themeToggle = document.getElementById('theme-toggle') as HTMLInputElement;
const appElement = document.getElementById('app') as HTMLDivElement;

function applyTheme(isDarkMode: boolean) {
  if (isDarkMode) {
    appElement.classList.add('dark');
  } else {
    appElement.classList.remove('dark');
  }
  // If it is dark mode, the toggle is on the left (unchecked).
  // If it is light mode, the toggle is on the right (checked).
  themeToggle.checked = !isDarkMode;
}

themeToggle.addEventListener('change', () => {
  // The 'checked' state is the source of truth for the visual toggle.
  // If it's checked, it's on the right, meaning we want light mode (NOT dark).
  const isDarkMode = !themeToggle.checked;
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  applyTheme(isDarkMode);
});

// Check for saved theme preference on page load.
// Set the default theme to dark on every page load.
applyTheme(true); 

