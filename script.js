document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle with ARIA State Management
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("open");
    });

    // Close menu when a navigation link is selected on mobile
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("open");
      });
    });
  }

  // 2. Interactive Project Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      // Update active button styling and aria-pressed state
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      // Show or hide matching project cards
      projectCards.forEach((card) => {
        const matches =
          selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // 3. Accessible Contact Form Validation
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let isValid = true;
      formStatus.textContent = "";

      const fields = [
        {
          input: document.getElementById("name"),
          errorEl: document.getElementById("name-error"),
          validate: (val) => val.trim().length >= 2,
          message: "Please enter your name (at least 2 characters).",
        },
        {
          input: document.getElementById("email"),
          errorEl: document.getElementById("email-error"),
          validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
          message: "Please enter a valid email address.",
        },
        {
          input: document.getElementById("message"),
          errorEl: document.getElementById("message-error"),
          validate: (val) => val.trim().length >= 10,
          message: "Please enter a message of at least 10 characters.",
        },
      ];

      fields.forEach(({ input, errorEl, validate, message }) => {
        if (!validate(input.value)) {
          isValid = false;
          input.setAttribute("aria-invalid", "true");
          errorEl.textContent = message;
        } else {
          input.removeAttribute("aria-invalid");
          errorEl.textContent = "";
        }
      });

      if (isValid) {
        formStatus.textContent = "Thank you! Your message has been sent.";
        contactForm.reset();
      }
    });
  }
});