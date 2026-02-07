document.addEventListener("DOMContentLoaded", function () {
  createStars();
  initSlideshow();
  initMobileMenu();
  initCountdown();
  initSmoothScroll();
  initActiveNav();
  initSocialMediaAnimations();
  preloadImages();
  setupAnimationDelays();
  createBackToTopButton();

  const hasVisited = localStorage.getItem("hasVisitedRamadanSite");
  if (hasVisited) {
    setTimeout(() => {
      enterSite();
    }, 3000);
  } else {
    localStorage.setItem("hasVisitedRamadanSite", "true");
  }
});

function enterSite() {
  const modal = document.getElementById("welcomeModal");
  const siteContent = document.getElementById("siteContent");

  modal.style.animation = "pulse 0.5s ease, fadeOut 0.5s ease forwards";

  setTimeout(() => {
    modal.style.display = "none";
    siteContent.classList.add("show");
    showNotification("مرحباً بكم في موقع رمضان كريم 🌙");
    triggerMiniFireworks();
  }, 800);
}

function showGreetingAgain() {
  const modal = document.getElementById("welcomeModal");
  const siteContent = document.getElementById("siteContent");

  modal.style.display = "flex";
  modal.style.animation = "fadeIn 0.5s ease forwards, bounce 0.8s ease";
  siteContent.classList.remove("show");
  createStars();
  triggerConfetti();
}

function createStars() {
  const starsBg = document.getElementById("starsBg");
  starsBg.innerHTML = "";
  const starCount = 200;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.className = "star";

    const size = Math.random() * 4 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    star.style.animationDuration = `${Math.random() * 2 + 1}s`;
    star.style.opacity = Math.random() * 0.7 + 0.3;

    starsBg.appendChild(star);
  }
}

function initSlideshow() {
  const slides = document.querySelectorAll(".bg-slide");
  let currentSlide = 0;

  function showNextSlide() {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");

    slides[currentSlide].style.animation = "fadeInScale 2s ease";
    setTimeout(() => {
      slides[currentSlide].style.animation = "";
    }, 2000);
  }

  setInterval(showNextSlide, 5000);
}

function preloadImages() {
  const images = [
    "https://images.unsplash.com/photo-1512386233331-f023884a92e8?auto=format&fit=crop&w=1600",
    "https://images.unsplash.com/photo-1555448248-2571daf6344b?auto=format&fit=crop&w=1600",
    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1600",
  ];

  images.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

function initMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");

  mobileMenuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("active");
    mobileMenuBtn.innerHTML = mainNav.classList.contains("active")
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';

    mobileMenuBtn.style.animation = "shake 0.5s ease";
    setTimeout(() => {
      mobileMenuBtn.style.animation = "";
    }, 500);
  });

  document.addEventListener("click", (e) => {
    if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      mainNav.classList.remove("active");
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
  });
}

function initCountdown() {
  const countdownContainer = document.getElementById("countdownContainer");

  const ramadanDate = new Date("February 18, 2026 00:00:00 GMT+3").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = ramadanDate - now;

    if (distance < 0) {
      const daysAfter = Math.floor(Math.abs(distance) / (1000 * 60 * 60 * 24));

      if (daysAfter <= 30) {
        countdownContainer.innerHTML = `
                            <div class="countdown-item">
                                <span class="countdown-number">رمضان</span>
                                <span class="countdown-label">مبارك!</span>
                            </div>
                            <div class="countdown-item">
                                <span class="countdown-number">${30 - daysAfter}</span>
                                <span class="countdown-label">يوم متبق</span>
                            </div>
                        `;
      } else {
        const nextRamadanDate = new Date(
          "February 8, 2027 00:00:00 GMT+3",
        ).getTime();
        const nextDistance = nextRamadanDate - now;

        const days = Math.floor(nextDistance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (nextDistance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor(
          (nextDistance % (1000 * 60 * 60)) / (1000 * 60),
        );
        const seconds = Math.floor((nextDistance % (1000 * 60)) / 1000);

        const countdownItems = [
          { value: days, label: "يوم" },
          { value: hours, label: "ساعة" },
          { value: minutes, label: "دقيقة" },
          { value: seconds, label: "ثانية" },
        ];

        countdownContainer.innerHTML = countdownItems
          .map(
            (item, index) => `
                                <div class="countdown-item">
                                    <span class="countdown-number">${item.value}</span>
                                    <span class="countdown-label">${item.label}</span>
                                </div>
                            `,
          )
          .join("");
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const countdownItems = [
      { value: days, label: "يوم" },
      { value: hours, label: "ساعة" },
      { value: minutes, label: "دقيقة" },
      { value: seconds, label: "ثانية" },
    ];

    countdownContainer.innerHTML = countdownItems
      .map(
        (item, index) => `
                        <div class="countdown-item">
                            <span class="countdown-number">${item.value}</span>
                            <span class="countdown-label">${item.label}</span>
                        </div>
                    `,
      )
      .join("");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        this.style.animation = "pulse 0.3s ease";
        setTimeout(() => {
          this.style.animation = "";
        }, 300);

        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });

        const mainNav = document.getElementById("mainNav");
        const mobileMenuBtn = document.getElementById("mobileMenuBtn");
        mainNav.classList.remove("active");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  });
}

function initActiveNav() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (pageYOffset >= sectionTop - 100) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
        link.style.animation = "pulse 0.5s ease";
        setTimeout(() => {
          link.style.animation = "";
        }, 500);
      }
    });
  });
}

function initSocialMediaAnimations() {
  const socialWrappers = document.querySelectorAll(".social-icon-wrapper");

  socialWrappers.forEach((wrapper) => {
    const circle = wrapper.querySelector(".social-icon-circle");

    wrapper.addEventListener("mouseenter", () => {
      createParticles(wrapper);
    });

    wrapper.addEventListener("click", function (e) {
      e.preventDefault();

      circle.style.animation = "iconClick 0.5s ease";
      createStarBurst(this);

      setTimeout(() => {
        window.open(this.href, "_blank");
      }, 300);
    });
  });
}

function createParticles(element) {
  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 8; i++) {
    const particle = document.createElement("div");
    particle.className = "social-particle";

    const tx = Math.random() * 100 - 50;
    const ty = Math.random() * 100 - 50;

    particle.style.cssText = `
                    position: fixed;
                    width: 4px;
                    height: 4px;
                    background: var(--gold);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 999;
                    top: ${centerY}px;
                    left: ${centerX}px;
                    --tx: ${tx}px;
                    --ty: ${ty}px;
                    animation: particleExplode 0.6s ease-out forwards;
                `;

    document.body.appendChild(particle);
    setTimeout(() => {
      particle.remove();
    }, 600);
  }
}

function createStarBurst(element) {
  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const platform = element.dataset.platform;

  const colors = {
    facebook: "#1877f2",
    instagram: "#e1306c",
    twitter: "#000000",
    whatsapp: "#25d366",
  };

  for (let i = 0; i < 12; i++) {
    const star = document.createElement("div");
    star.className = "social-star";

    const angle = Math.random() * Math.PI * 2;
    const tx = Math.cos(angle) * 80;
    const ty = Math.sin(angle) * 80;

    star.style.cssText = `
                    position: fixed;
                    width: 6px;
                    height: 6px;
                    background: ${colors[platform] || "#ffd700"};
                    clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
                    pointer-events: none;
                    z-index: 999;
                    top: ${centerY}px;
                    left: ${centerX}px;
                    --tx: ${tx}px;
                    --ty: ${ty}px;
                    animation: starBurst 0.8s ease-out forwards;
                `;

    document.body.appendChild(star);
    setTimeout(() => {
      star.remove();
    }, 800);
  }
}

function setupAnimationDelays() {
  const cards = document.querySelectorAll(".blessing-card, .countdown-item");
  cards.forEach((card, index) => {
    card.style.animationDelay = `${(index % 4) * 0.2 + 0.2}s`;
  });
}

function triggerConfetti() {
  const container = document.getElementById("confettiContainer");
  container.style.display = "block";
  container.innerHTML = "";

  for (let i = 0; i < 150; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    const colors = ["#ffd700", "#32cd32", "#ffffff", "#ff6b6b", "#4ecdc4"];
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    const size = Math.random() * 10 + 5;
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.animationDelay = `${Math.random() * 2}s`;
    confetti.style.animationDuration = `${Math.random() * 3 + 2}s`;

    container.appendChild(confetti);
  }

  setTimeout(() => {
    container.style.opacity = "0";
    container.style.transition = "opacity 1s";
    setTimeout(() => {
      container.style.display = "none";
      container.style.opacity = "1";
    }, 1000);
  }, 5000);
}

function triggerMiniFireworks() {
  const colors = ["#ffd700", "#32cd32", "#ffffff"];

  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const firework = document.createElement("div");
      firework.style.cssText = `
                        position: fixed;
                        width: 5px;
                        height: 5px;
                        background: ${colors[Math.floor(Math.random() * colors.length)]};
                        border-radius: 50%;
                        top: ${Math.random() * 100}%;
                        left: ${Math.random() * 100}%;
                        animation: miniExplosion 0.8s ease-out forwards;
                        z-index: 9998;
                    `;

      document.body.appendChild(firework);
      setTimeout(() => {
        firework.remove();
      }, 800);
    }, i * 100);
  }
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.innerHTML = `
                <div style="
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: linear-gradient(135deg, #006400, #32cd32);
                    color: white;
                    padding: 15px 25px;
                    border-radius: 10px;
                    z-index: 9999;
                    box-shadow: 0 5px 20px rgba(0,0,0,0.3);
                    border-left: 4px solid #ffd700;
                    animation: slideInRight 0.3s ease, bounce 0.5s ease 0.3s, fadeOut 0.5s ease 3s forwards;
                    font-family: 'Cairo', sans-serif;
                    font-size: 1rem;
                    font-weight: 600;
                    max-width: 300px;
                ">
                    ${message}
                </div>
            `;

  document.body.appendChild(notification);
  setTimeout(() => {
    notification.remove();
  }, 3500);
}

function createBackToTopButton() {
  const backToTopBtn = document.getElementById("backToTop");

  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    backToTopBtn.style.animation = "pulse 0.5s ease";
    setTimeout(() => {
      backToTopBtn.style.animation = "";
    }, 500);
  });

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.style.display = "flex";
      backToTopBtn.style.opacity = "1";
      backToTopBtn.style.transform = "scale(1)";
    } else {
      backToTopBtn.style.opacity = "0";
      backToTopBtn.style.transform = "scale(0.8)";
      setTimeout(() => {
        if (window.pageYOffset <= 300) {
          backToTopBtn.style.display = "none";
        }
      }, 300);
    }
  });
}

document
  .querySelectorAll(
    ".btn, .nav-link, .social-icon-wrapper, .countdown-item, .blessing-card",
  )
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      el.style.transform += " scale(1.02)";
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = el.style.transform.replace(" scale(1.02)", "");
    });
  });
