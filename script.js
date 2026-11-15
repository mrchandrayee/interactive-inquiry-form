const form = document.querySelector("#inquiryForm");
const status = document.querySelector("#formStatus");
const fields = {
  fullName: {
    input: document.querySelector("#fullName"),
    error: document.querySelector("#nameError"),
    validate(value) {
      return value.trim().length >= 2 ? "" : "Please enter your full name.";
    }
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#emailError"),
    validate(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Enter a valid email address.";
    }
  },
  phone: {
    input: document.querySelector("#phone"),
    error: document.querySelector("#phoneError"),
    validate(value) {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 7 ? "" : "Enter a valid phone number.";
    }
  },
  subject: {
    input: document.querySelector("#subject"),
    error: document.querySelector("#subjectError"),
    validate(value) {
      return value.trim() ? "" : "Please add a subject.";
    }
  },
  message: {
    input: document.querySelector("#message"),
    error: document.querySelector("#messageError"),
    validate(value) {
      return value.trim().length >= 10 ? "" : "Message must be at least 10 characters.";
    }
  }
};

function validateField(key) {
  const field = fields[key];
  const error = field.validate(field.input.value);
  field.error.textContent = error;
  field.input.classList.toggle("invalid", Boolean(error));
  field.input.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}

Object.entries(fields).forEach(([key, field]) => {
  field.input.addEventListener("blur", () => validateField(key));
  field.input.addEventListener("input", () => {
    if (field.input.classList.contains("invalid")) validateField(key);
    status.textContent = "";
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const valid = Object.keys(fields).map(validateField).every(Boolean);
  if (!valid) {
    status.style.color = "#ffaaaa";
    status.textContent = "Please check the highlighted fields.";
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const formData = Object.fromEntries(new FormData(form).entries());
  // Demo-only submit: connect this payload to your API or email service.
  console.info("Inquiry form payload:", formData);
  form.reset();
  Object.values(fields).forEach(field => {
    field.error.textContent = "";
    field.input.classList.remove("invalid");
    field.input.removeAttribute("aria-invalid");
  });
  status.style.color = "#9af0bb";
  status.textContent = "Thank you! Your inquiry has been prepared successfully.";
});
