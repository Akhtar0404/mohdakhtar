document.addEventListener("DOMContentLoaded", function () {
  // Mobile Nav Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      const icon = navToggle.querySelector("i");
      if (icon) {
        if (navMenu.classList.contains("open")) {
          icon.className = "ri-close-line";
        } else {
          icon.className = "ri-menu-line";
        }
      }
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        navMenu.classList.remove("open");
        const icon = navToggle.querySelector("i");
        if (icon) icon.className = "ri-menu-line";
      });
    });
  }

  // Header Scroll Effect
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Typing Effect
  const typedText = document.getElementById("typed-text");
  const roles = ["Android App Developer", "Web3 Engineer", "Flutter Developer", "Frontend Designer"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typedText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 1500; // Wait at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typeSpeed);
  }

  if (typedText) {
    type();
  }

  // Projects Filter Logic
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active from all
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const categories = card.getAttribute("data-category").split(" ");
        if (filterValue === "all" || categories.includes(filterValue)) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "scale(0.9)";
          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    });
  });

  // Native HTML Dialog Modals
  const dialogTriggers = document.querySelectorAll("[data-open-dialog]");
  const dialogCloseButtons = document.querySelectorAll("[data-close-dialog]");

  dialogTriggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const dialogId = trigger.getAttribute("data-open-dialog");
      const dialog = document.getElementById(dialogId);
      if (dialog) {
        dialog.showModal();
        document.body.style.overflow = "hidden"; // Prevent background scroll
      }
    });
  });

  dialogCloseButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const dialogId = btn.getAttribute("data-close-dialog");
      const dialog = document.getElementById(dialogId);
      if (dialog) {
        dialog.close();
        document.body.style.overflow = "auto";
      }
    });
  });

  // Close dialog on clicking backdrop (outside content) and clean up body scroll locks
  const dialogs = document.querySelectorAll("dialog");
  dialogs.forEach(dialog => {
    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!isInDialog) {
        dialog.close();
      }
    });

    // Native dialog close event (restores scroll when dismissed via Escape key)
    dialog.addEventListener("close", () => {
      document.body.style.overflow = "auto";
    });
  });

  // Action Buttons & Nav Links Smooth Scroll
  document.querySelectorAll(".hire-me-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  document.querySelectorAll(".portfolio-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const projectsSection = document.getElementById("projects");
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // WhatsApp Contact Directing (attached to form submit for keyboard enter-key support)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameInput = document.getElementById("form-name");
      const subjectInput = document.getElementById("form-subject");
      const messageInput = document.getElementById("form-message");

      const name = nameInput ? nameInput.value.trim() : "";
      const subject = subjectInput ? subjectInput.value.trim() : "";
      const messageBody = messageInput ? messageInput.value.trim() : "";

      const phoneNumber = "917860188716"; // Prepend country code 91 for India
      let baseMsg = "Hello Akhtar, I saw your portfolio and would like to connect.";
      if (name || subject || messageBody) {
        baseMsg = `Hello Akhtar, my name is ${name}.\nSubject: ${subject}\nMessage: ${messageBody}`;
      }

      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(baseMsg)}`;
      window.open(whatsappUrl, "_blank");
    });
  }

  // Resume Download Button
  const resumeBtn = document.getElementById("resumebtn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", function () {
      const resumeUrl = "resume.pdf";
      const a = document.createElement("a");
      a.href = resumeUrl;
      a.download = "Mohd_Akhtar_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  // ScrollSpy - Dynamic Active Navigation Highlight
  const sections = document.querySelectorAll("section[id]");
  const spyOptions = {
    root: null,
    rootMargin: "-45% 0px -50% 0px", // Trigger when section hits middle of screen
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        document.querySelectorAll(".nav-link").forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, spyOptions);

  sections.forEach(sec => spyObserver.observe(sec));

  // IntersectionObserver Fallback for Scroll-Entry Animations (for unsupported browsers)
  if (!CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) {
    const observerOptions = {
      root: null,
      threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll(".scroll-animate").forEach(el => {
      // Set initial styles for fallback javascript animation
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      scrollObserver.observe(el);
    });
  }
});
