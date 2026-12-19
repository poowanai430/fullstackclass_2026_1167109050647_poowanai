document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const filterButtons = document.querySelectorAll(".filter-pill");
  const infoCards = document.querySelectorAll(".info-card");

  // 1. สลับโหมดสว่าง / โหมดมืด
  themeToggle.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    themeIcon.textContent = nextTheme === "dark" ? "☀️" : "🌙";
    themeLabel.textContent = nextTheme === "dark" ? "โหมดสว่าง" : "โหมดมืด";
  });

  // 2. กรองหมวดหมู่ข้อมูลประวัติส่วนตัว
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      infoCards.forEach((card) => {
        const match = selected === "all" || card.dataset.category === selected;
        card.hidden = !match;
      });
    });
  });

  // 3. ตรวจสอบข้อมูลฟอร์มติดต่อให้ครบถ้วนด้วย JavaScript และแสดงผล Alert
  const contactForm = document.getElementById("contactForm");
  const formErrorBanner = document.getElementById("formErrorBanner");
  const alertBackdrop = document.getElementById("alertBackdrop");
  const alertOkBtn = document.getElementById("alertOkBtn");

  const requiredFields = [
    {
      input: document.getElementById("contactName"),
      error: document.getElementById("errorName"),
      emptyMessage: "กรุณากรอกชื่อ-นามสกุลผู้ติดต่อ"
    },
    {
      input: document.getElementById("contactEmail"),
      error: document.getElementById("errorEmail"),
      emptyMessage: "กรุณากรอกอีเมลติดต่อกลับให้ครบถ้วน",
      isEmail: true
    },
    {
      input: document.getElementById("contactSubject"),
      error: document.getElementById("errorSubject"),
      emptyMessage: "กรุณากรอกหัวข้อเรื่อง"
    },
    {
      input: document.getElementById("contactMessage"),
      error: document.getElementById("errorMessage"),
      emptyMessage: "กรุณากรอกข้อความ"
    }
  ];

  function validateField(field) {
    const value = field.input.value.trim();
    if (!value) {
      field.input.classList.add("is-invalid");
      field.input.setAttribute("aria-invalid", "true");
      field.error.textContent = field.emptyMessage;
      field.error.hidden = false;
      return false;
    }

    if (field.isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      field.input.classList.add("is-invalid");
      field.input.setAttribute("aria-invalid", "true");
      field.error.textContent = "กรุณากรอกรูปแบบอีเมลให้ถูกต้อง (เช่น example@email.com)";
      field.error.hidden = false;
      return false;
    }

    field.input.classList.remove("is-invalid");
    field.input.removeAttribute("aria-invalid");
    field.error.hidden = true;
    return true;
  }

  requiredFields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("is-invalid")) {
        validateField(field);
      }
      const anyInvalid = requiredFields.some((f) => f.input.classList.contains("is-invalid"));
      if (!anyInvalid) {
        formErrorBanner.hidden = true;
      }
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidInput = null;
    let isAllValid = true;

    requiredFields.forEach((field) => {
      const valid = validateField(field);
      if (!valid) {
        isAllValid = false;
        if (!firstInvalidInput) {
          firstInvalidInput = field.input;
        }
      }
    });

    if (!isAllValid) {
      formErrorBanner.hidden = false;
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    formErrorBanner.hidden = true;
    contactForm.reset();
    alertBackdrop.hidden = false;
    alertOkBtn.focus();
  });

  function closeAlertModal() {
    alertBackdrop.hidden = true;
  }

  alertOkBtn.addEventListener("click", closeAlertModal);
  alertBackdrop.addEventListener("click", (event) => {
    if (event.target === alertBackdrop) {
      closeAlertModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !alertBackdrop.hidden) {
      closeAlertModal();
    }
  });
});