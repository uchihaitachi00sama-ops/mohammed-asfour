// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Dark mode toggle (remembers choice)
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Contact form validation
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = ["name", "email", "message"].map((id) => form.elements[id]);
  fields.forEach((f) => f.classList.remove("invalid"));

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.elements.email.value);
  const missing = fields.filter((f) => !f.value.trim());
  if (!emailOk && !missing.includes(form.elements.email)) missing.push(form.elements.email);

  if (missing.length) {
    missing.forEach((f) => f.classList.add("invalid"));
    status.className = "error";
    status.textContent = "Please fill in every field with a valid email address.";
    missing[0].focus();
    return;
  }

  status.className = "ok";
  status.textContent = "Thanks, " + form.elements.name.value.trim() + "! Your message is ready to send.";
  form.reset();
});
