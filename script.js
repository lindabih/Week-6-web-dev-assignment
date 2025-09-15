// === Light/Dark Mode Toggle ===
const toggleBtn = document.getElementById("toggle-theme");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// === Counter ===
let count = 0;
const counterDisplay = document.getElementById("counter");
document.getElementById("increase-btn").addEventListener("click", () => {
  count++;
  counterDisplay.textContent = count;
});

document.getElementById("reset-btn").addEventListener("click", () => {
  count = 0;
  counterDisplay.textContent = count;
});

// === FAQ Toggle ===
const faqQuestion = document.querySelector(".faq-question");
const faqAnswer = document.querySelector(".faq-answer");

faqQuestion.addEventListener("click", (e) => {
  e.preventDefault(); // stop link behavior
  faqAnswer.classList.toggle("hidden");
});

// === Form Validation ===
const form = document.getElementById("register-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop form submission
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  let errors = [];

  // Name validation
  if (name.length < 3) {
    errors.push("Name must be at least 3 characters.");
  }

  // Email validation with regex
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.push("Enter a valid email address.");
  }

  // Password validation
  if (password.length < 6) {
    errors.push("Password must be at least 6 characters.");
  }

  // Show feedback
  if (errors.length > 0) {
    message.innerHTML = errors.join("<br>");
    message.className = "error";
  } else {
    message.textContent = "Form submitted successfully!";
    message.className = "success";
    form.reset();
  }
});
