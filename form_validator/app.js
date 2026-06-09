const form = document.querySelector("#registerForm");
const submitBtn = document.querySelector("#submitBtn");
const successModal = document.querySelector("#successModal");
const modalInfo = document.querySelector("#modalInfo");
const modalOk = document.querySelector("#modalOk");

const fields = {
  name: {
    el: document.querySelector("#name"),
    group: document.querySelector("#group-name"),
  },
  email: {
    el: document.querySelector("#email"),
    group: document.querySelector("#group-email"),
  },
  password: {
    el: document.querySelector("#password"),
    group: document.querySelector("#group-password"),
  },
  confirm: {
    el: document.querySelector("#confirm"),
    group: document.querySelector("#group-confirm"),
  },
  phone: {
    el: document.querySelector("#phone"),
    group: document.querySelector("#group-phone"),
  },
};

const validity = {
  name: false,
  email: false,
  password: false,
  confirm: false,
  phone: false,
};

// ── Helper: set field state ────────────────────────────────
function setFieldState(key, isValid, message) {
  const { group } = fields[key];
  const msg = group.querySelector(".field-msg");

  group.classList.remove("valid", "invalid");
  group.classList.add(isValid ? "valid" : "invalid");
  msg.textContent = message;
  validity[key] = isValid;

  checkAllValid();
}

function checkAllValid() {
  const allOk = Object.values(validity).every(Boolean);
  submitBtn.disabled = !allOk;
}

// ── NAME: 2–50 ký tự ──────────────────────────────────────
fields.name.el.addEventListener("input", () => {
  const val = fields.name.el.value.trim();
  if (val.length < 2) {
    setFieldState("name", false, "Tên phải có ít nhất 2 ký tự");
  } else if (val.length > 50) {
    setFieldState("name", false, "Tên không được vượt quá 50 ký tự");
  } else {
    setFieldState("name", true, "✓ Tên hợp lệ");
  }
});

// ── EMAIL: regex ───────────────────────────────────────────
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

fields.email.el.addEventListener("input", () => {
  const val = fields.email.el.value.trim();
  if (!val) {
    setFieldState("email", false, "Vui lòng nhập email");
  } else if (!val.includes("@")) {
    setFieldState("email", false, "Email phải chứa ký tự @");
  } else if (!emailRegex.test(val)) {
    setFieldState(
      "email",
      false,
      "Định dạng email không hợp lệ (vd: user@example.com)",
    );
  } else {
    setFieldState("email", true, "✓ Email hợp lệ");
  }
});

// ── PASSWORD: strength meter ───────────────────────────────
const strengthFill = document.querySelector("#strengthFill");
const strengthLabel = document.querySelector("#strengthLabel");

function calcStrength(pw) {
  if (pw.length < 8) return 0; // yếu
  const hasUpper = /[A-Z]/.test(pw);
  const hasLower = /[a-z]/.test(pw);
  const hasDigit = /[0-9]/.test(pw);
  const hasSpecial = /[^A-Za-z0-9]/.test(pw);
  const score = [hasUpper, hasLower, hasDigit, hasSpecial].filter(
    Boolean,
  ).length;
  if (score <= 2) return 1; // trung bình
  return 2; // mạnh
}

fields.password.el.addEventListener("input", () => {
  const val = fields.password.el.value;
  const strength = calcStrength(val);

  // Update strength bar
  strengthFill.className = "strength-fill";
  strengthLabel.className = "strength-label";

  if (!val) {
    strengthFill.style.width = "0";
    strengthLabel.textContent = "";
  } else if (strength === 0) {
    strengthFill.classList.add("weak");
    strengthLabel.classList.add("weak");
    strengthLabel.textContent = "Yếu";
  } else if (strength === 1) {
    strengthFill.classList.add("medium");
    strengthLabel.classList.add("medium");
    strengthLabel.textContent = "Trung bình";
  } else {
    strengthFill.classList.add("strong");
    strengthLabel.classList.add("strong");
    strengthLabel.textContent = "Mạnh";
  }

  if (val.length < 8) {
    setFieldState("password", false, "Mật khẩu cần ít nhất 8 ký tự");
  } else if (strength === 0) {
    setFieldState("password", false, "Mật khẩu quá yếu");
  } else {
    setFieldState("password", true, "✓ Mật khẩu chấp nhận được");
  }

  // Re-validate confirm if already touched
  if (fields.confirm.el.value) {
    triggerConfirmValidation();
  }
});

// ── CONFIRM PASSWORD ───────────────────────────────────────
function triggerConfirmValidation() {
  const pw = fields.password.el.value;
  const confirm = fields.confirm.el.value;

  if (!confirm) {
    setFieldState("confirm", false, "Vui lòng xác nhận mật khẩu");
  } else if (pw !== confirm) {
    setFieldState("confirm", false, "Mật khẩu không khớp");
  } else {
    setFieldState("confirm", true, "✓ Mật khẩu khớp");
  }
}

fields.confirm.el.addEventListener("input", triggerConfirmValidation);

// ── PHONE: auto-format 0901-234-567 ───────────────────────
fields.phone.el.addEventListener("input", (e) => {
  // Strip mọi ký tự không phải số
  let digits = fields.phone.el.value.replace(/\D/g, "").slice(0, 10);

  // Format: 0901-234-567
  let formatted = digits;
  if (digits.length > 7) {
    formatted = `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
  } else if (digits.length > 4) {
    formatted = `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }

  // Cập nhật input (giữ cursor position tránh giật)
  fields.phone.el.value = formatted;

  if (digits.length < 10) {
    setFieldState(
      "phone",
      false,
      `Cần ${10 - digits.length} chữ số nữa (${digits.length}/10)`,
    );
  } else {
    setFieldState("phone", true, "✓ Số điện thoại hợp lệ");
  }
});

// ── FORM SUBMIT ────────────────────────────────────────────
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (submitBtn.disabled) return;

  // Build modal info
  modalInfo.innerHTML = "";
  const entries = [
    ["Họ và tên", fields.name.el.value.trim()],
    ["Email", fields.email.el.value.trim()],
    ["Điện thoại", fields.phone.el.value],
    ["Mật khẩu", "•".repeat(fields.password.el.value.length) + " (ẩn)"],
  ];

  entries.forEach(([label, value]) => {
    const row = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = label + ": ";
    row.appendChild(strong);
    row.appendChild(document.createTextNode(value));
    modalInfo.appendChild(row);
  });

  successModal.classList.remove("hidden");
});

modalOk.addEventListener("click", () => {
  successModal.classList.add("hidden");
  form.reset();
  Object.keys(validity).forEach((k) => (validity[k] = false));
  Object.values(fields).forEach(({ group }) =>
    group.classList.remove("valid", "invalid"),
  );
  strengthFill.className = "strength-fill";
  strengthFill.style.width = "0";
  strengthLabel.textContent = "";
  submitBtn.disabled = true;
});

successModal.querySelector(".modal-backdrop").addEventListener("click", () => {
  successModal.classList.add("hidden");
});
