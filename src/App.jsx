import { useEffect } from "react";
import siteMarkup from "./siteMarkup.html?raw";

const quizData = [
  { q: "What is the largest planet?", a: ["Earth", "Jupiter", "Saturn", "Neptune"], correct: 1 },
  { q: "How long does sunlight take to reach Earth?", a: ["8 seconds", "8 minutes", "8 hours", "1 hour"], correct: 1 },
  { q: "Which galaxy is closest to Milky Way?", a: ["Andromeda", "Triangulum", "Whirlpool", "Sombrero"], correct: 0 },
  { q: "What is the temperature of cosmic background radiation?", a: ["0K", "2.7K", "100K", "273K"], correct: 1 },
  { q: "Who was first human on the Moon?", a: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"], correct: 2 },
  { q: "What is Jupiter's Great Red Spot?", a: ["Crater", "Storm", "Volcano", "Lake"], correct: 1 },
  { q: "How many moons does Mars have?", a: ["0", "1", "2", "79"], correct: 2 },
  { q: "What is the nearest star to Sun?", a: ["Alpha Centauri", "Proxima Centauri", "Sirius", "Betelgeuse"], correct: 1 },
  { q: "In which year was first exoplanet discovered?", a: ["1992", "1995", "2000", "2005"], correct: 0 },
  { q: "What is Earth's escape velocity?", a: ["11.2 km/s", "9.8 km/s", "8 km/s", "15 km/s"], correct: 0 },
  { q: "Which spacecraft left the solar system?", a: ["Voyager 1", "Cassini", "New Horizons", "Juno"], correct: 0 },
  { q: "What causes Earth's seasons?", a: ["Distance", "Axial tilt", "Solar wind", "Oceans"], correct: 1 },
  { q: "What is largest volcano in solar system?", a: ["Mauna Loa", "Olympus Mons", "Everest", "Elysium"], correct: 1 },
  { q: "How old is the universe?", a: ["4.5B years", "9B years", "13.8B years", "20B years"], correct: 2 },
  { q: "What is dark matter?", a: ["Invisible matter", "Black holes", "Neutron stars", "Dust"], correct: 0 },
  { q: "Which planet rotates on its side?", a: ["Venus", "Uranus", "Pluto", "Mercury"], correct: 1 },
  { q: "What was first artificial satellite?", a: ["Explorer 1", "Sputnik 1", "Vanguard 1", "Luna 1"], correct: 1 },
  { q: "What is the Kuiper Belt?", a: ["Galaxy", "Comet region", "Asteroid belt", "Nebula"], correct: 1 },
  { q: "What powers the Sun?", a: ["Fission", "Fusion", "Burning", "Gravity"], correct: 1 },
  { q: "What is an event horizon?", a: ["Telescope", "Black hole boundary", "Galaxy edge", "Flare"], correct: 1 },
];

const memoryIcons = [
  "\u{1F30D}",
  "\u{1F680}",
  "\u{1F319}",
  "\u2600\uFE0F",
  "\u{1F47D}",
  "\u2604\uFE0F",
  "\u{1F6F8}",
  "\u{1F30C}",
];

const spaceFacts = [
  "A day on Venus is longer than a year on Venus (243 vs 225 Earth days).",
  "Neutron stars can spin at 600 rotations per second.",
  "UY Scuti is 1,700 times larger than our Sun.",
  "One teaspoon of neutron star material weighs 6 billion tons.",
  "If you fold paper 42 times, it reaches the Moon.",
  "The Sun loses 4 million tons of mass every second.",
  "Saturn would float in water (if you had a big enough ocean).",
  "There are more trees on Earth than stars in the Milky Way.",
  "A day on Mercury lasts 176 Earth days.",
  "The Cosmic Microwave Background is 13.8 billion years old.",
  "Olympus Mons is three times taller than Everest.",
  "Voyager 1 is 24.5 billion km from Earth.",
  "Jupiter has 95 confirmed moons.",
  "The Milky Way moves at 600 km/s through space.",
  "Diamond rain occurs on Neptune and Jupiter.",
];

const articles = {
  artemis: {
    title: "Artemis Program",
    eyebrow: "Mission Update",
    content:
      "NASA's Artemis program is the backbone of the current lunar return strategy, combining SLS, Orion, lunar surface systems, and a longer-term cislunar infrastructure plan.",
    stats: [
      ["Focus", "Lunar south pole"],
      ["Crewed Flyby", "September 2025"],
      ["Landing Goal", "2026"],
    ],
    points: [
      "Artemis I proved Orion and the launch profile on a full uncrewed test beyond low-Earth orbit.",
      "Artemis II is designed to validate life-support, deep-space navigation, and crew operations around the Moon.",
      "Artemis III aims to pair government exploration goals with commercial landing systems for surface access.",
    ],
  },
  jwst: {
    title: "James Webb Telescope",
    eyebrow: "Discovery Brief",
    content:
      "JWST is redefining what modern astronomy can resolve, from exoplanet atmospheres to ancient galaxies that formed soon after the Big Bang.",
    stats: [
      ["Wavelength", "Infrared"],
      ["Primary Mirror", "6.5 meters"],
      ["Location", "Sun-Earth L2"],
    ],
    points: [
      "Its spectroscopic tools can identify molecules such as carbon dioxide and water vapor in distant atmospheres.",
      "Deep-field imagery is revealing galaxies that appeared far earlier and brighter than many models expected.",
      "The observatory's sensitivity makes it a cornerstone for star formation, galaxy evolution, and planet habitability studies.",
    ],
  },
  mars: {
    title: "Mars Exploration",
    eyebrow: "Rover Status",
    content:
      "Mars exploration now blends geology, astrobiology, autonomous surface navigation, and future sample return ambitions into one coordinated science campaign.",
    stats: [
      ["Primary Site", "Jezero Crater"],
      ["Samples Cached", "23"],
      ["Ingenuity Flights", "72"],
    ],
    points: [
      "Perseverance is collecting and sealing carefully chosen rock cores for a possible future return mission.",
      "The rover's instruments are studying ancient delta deposits that may preserve biosignatures from a wetter Martian past.",
      "Ingenuity demonstrated that powered flight on another world can directly support reconnaissance and mission planning.",
    ],
  },
};

function App() {
  useEffect(() => {
    const cleanups = [];
    const timeouts = new Set();
    const intervals = new Set();
    const observers = [];
    const globals = [
      "toggleTheme",
      "navigateTo",
      "startQuiz",
      "checkAnswer",
      "initMemoryGame",
      "generateFact",
      "readArticle",
      "closeModal",
      "subscribeNewsletter",
      "scrollToTop",
    ];

    let currentQuestion = 0;
    let quizScore = 0;
    let quizStarted = false;
    let flippedCards = [];
    let matchedPairs = 0;
    let memoryMoves = 0;
    let factCount = 0;
    let previousFact = -1;
    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;
    let animationFrameId = 0;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setTrackedTimeout = (callback, delay) => {
      const timeoutId = window.setTimeout(() => {
        timeouts.delete(timeoutId);
        callback();
      }, delay);
      timeouts.add(timeoutId);
      return timeoutId;
    };

    const setTrackedInterval = (callback, delay) => {
      const intervalId = window.setInterval(callback, delay);
      intervals.add(intervalId);
      return intervalId;
    };

    const addListener = (target, type, handler, options) => {
      if (!target) {
        return;
      }

      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };

    const storeTheme = (theme) => {
      try {
        window.localStorage.setItem("theme", theme);
      } catch {
        // Ignore storage failures.
      }
    };

    const readTheme = () => {
      try {
        return window.localStorage.getItem("theme");
      } catch {
        return null;
      }
    };

    const readHighScore = () => {
      try {
        return Number(window.localStorage.getItem("quizHigh") || 0);
      } catch {
        return 0;
      }
    };

    const writeHighScore = (score) => {
      try {
        window.localStorage.setItem("quizHigh", String(score));
      } catch {
        // Ignore storage failures.
      }
    };

    const setText = (id, value) => {
      const element = document.getElementById(id);
      if (element) {
        element.textContent = value;
      }
    };

    const setMenuState = (isOpen) => {
      const hamburger = document.getElementById("hamburger");
      const mobileMenu = document.getElementById("mobileMenu");
      hamburger?.classList.toggle("active", isOpen);
      mobileMenu?.classList.toggle("active", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
    };

    const updateQuizUi = (statusText) => {
      const progressFill = document.getElementById("quizProgressFill");
      const currentStep = quizStarted
        ? Math.min(currentQuestion + (currentQuestion < quizData.length ? 1 : 0), quizData.length)
        : 0;
      const percent = quizData.length ? (currentStep / quizData.length) * 100 : 0;

      if (progressFill) {
        progressFill.style.width = `${percent}%`;
      }

      setText("quizScoreBadge", `Score ${quizScore}`);
      setText(
        "quizQuestionCount",
        `${Math.min(currentStep, quizData.length)}/${quizData.length}`,
      );
      setText("quizStateText", statusText);
    };

    const updateMemoryUi = (statusText) => {
      setText("memoryMoves", `Moves: ${memoryMoves}`);
      setText("memoryMatches", `Matches: ${matchedPairs}/${memoryIcons.length}`);
      setText("memoryStatus", statusText);
    };

    const updateFactUi = (index) => {
      setText("factCounter", `Fact ${factCount}/${spaceFacts.length}`);
      setText("factTag", `Log ${index + 1}`);
    };

    const createTrailParticle = (x, y) => {
      if (!finePointer || reducedMotion || Math.random() > 0.5) {
        return;
      }

      const particle = document.createElement("div");
      particle.className = "cursor-trail";
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      document.body.appendChild(particle);

      setTrackedTimeout(() => {
        particle.remove();
      }, 1000);
    };

    const createParticles = () => {
      const container = document.getElementById("particles");
      if (!container) {
        return;
      }

      container.innerHTML = "";

      const particleCount = reducedMotion ? 18 : finePointer ? 50 : 28;

      for (let index = 0; index < particleCount; index += 1) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
        container.appendChild(particle);
      }
    };

    const initTiltEffect = () => {
      if (!finePointer || reducedMotion) {
        return;
      }

      document.querySelectorAll(".tilt-card").forEach((card) => {
        const handleMouseMove = (event) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = (y - centerY) / 10;
          const rotateY = (centerX - x) / 10;

          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

          const glow = card.querySelector(".card-glow");
          if (glow) {
            glow.style.left = `${x - 100}px`;
            glow.style.top = `${y - 100}px`;
          }
        };

        const handleMouseLeave = () => {
          card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
        };

        addListener(card, "mousemove", handleMouseMove);
        addListener(card, "mouseleave", handleMouseLeave);
      });
    };

    const initMagneticElements = () => {
      if (!finePointer || reducedMotion) {
        return;
      }

      document.querySelectorAll(".magnetic-element").forEach((element) => {
        const handleMouseMove = (event) => {
          const rect = element.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          element.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        };

        const handleMouseLeave = () => {
          element.style.transform = "translate(0, 0)";
        };

        addListener(element, "mousemove", handleMouseMove);
        addListener(element, "mouseleave", handleMouseLeave);
      });
    };

    const initScrollReveal = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
            }
          });
        },
        { threshold: 0.1 },
      );

      document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
      observers.push(observer);
    };

    const initTextScramble = () => {
      if (reducedMotion) {
        document.querySelectorAll(".scramble-text").forEach((element) => {
          element.innerText = element.getAttribute("data-text") || element.textContent || "";
        });
        return;
      }

      const chars = "!<>-_\\\\/[]{}=+*^?#________";

      document.querySelectorAll(".scramble-text").forEach((element) => {
        const original = element.getAttribute("data-text") || element.textContent || "";
        const observer = new IntersectionObserver((entries) => {
          if (!entries[0]?.isIntersecting) {
            return;
          }

          let iteration = 0;
          const scrambleInterval = setTrackedInterval(() => {
            element.innerText = original
              .split("")
              .map((_, index) => {
                if (index < iteration) {
                  return original[index];
                }
                return chars[Math.floor(Math.random() * chars.length)];
              })
              .join("");

            if (iteration >= original.length) {
              window.clearInterval(scrambleInterval);
              intervals.delete(scrambleInterval);
            }

            iteration += 1 / 3;
          }, 30);

          observer.unobserve(element);
        });

        observer.observe(element);
        observers.push(observer);
      });
    };

    const updateClock = () => {
      const clock = document.getElementById("footerClock");
      if (!clock) {
        return;
      }

      const now = new Date();
      const timeString = `${now.toISOString().split("T")[1].split(".")[0]} UTC`;
      clock.textContent = timeString;
    };

    const navigateTo = (pageId) => {
      document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));

      setTrackedTimeout(() => {
        document.getElementById(pageId)?.classList.add("active");
      }, 100);

      document.querySelectorAll(".nav-link").forEach((link) => {
        if (link.getAttribute("data-page") === pageId) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });

      setMenuState(false);
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    };

    const toggleTheme = () => {
      const html = document.documentElement;
      const currentTheme = html.getAttribute("data-theme");
      const nextTheme = currentTheme === "light" ? "dark" : "light";
      const icon = document.getElementById("toggleIcon");

      html.setAttribute("data-theme", nextTheme);
      storeTheme(nextTheme);

      if (!icon) {
        return;
      }

      icon.style.transform = "scale(0) rotate(180deg)";
      setTrackedTimeout(() => {
        icon.textContent = nextTheme === "light" ? "\u2600\uFE0F" : "\u{1F319}";
        icon.style.transform = "scale(1) rotate(0deg)";
      }, 200);
    };

    const showQuestion = () => {
      const questionText = document.getElementById("questionText");
      const answerButtons = document.getElementById("answerButtons");
      const highScoreDisplay = document.getElementById("highScoreDisplay");

      if (!questionText || !answerButtons) {
        return;
      }

      if (currentQuestion >= quizData.length) {
        questionText.innerHTML = `Complete! Score: ${quizScore}/20`;
        answerButtons.innerHTML =
          '<button class="magnetic-btn" onclick="startQuiz()" style="grid-column: span 2;">Restart</button>';
        updateQuizUi("Challenge complete. Restart to improve your score.");

        const highScore = readHighScore();
        if (quizScore > highScore) {
          writeHighScore(quizScore);
          if (highScoreDisplay) {
            highScoreDisplay.textContent = String(quizScore);
          }
        }
        return;
      }

      const question = quizData[currentQuestion];
      questionText.textContent = `Q${currentQuestion + 1}: ${question.q}`;
      answerButtons.innerHTML = question.a
        .map(
          (answer, index) =>
            `<button class="quiz-option" onclick="checkAnswer(${index})">${answer}</button>`,
        )
        .join("");
      updateQuizUi("Pick the best answer to keep the mission streak alive.");
    };

    const startQuiz = () => {
      currentQuestion = 0;
      quizScore = 0;
      quizStarted = true;
      updateQuizUi("Mission reset. Launching question one.");
      showQuestion();
    };

    const checkAnswer = (index) => {
      const correctIndex = quizData[currentQuestion]?.correct;
      const buttons = document.querySelectorAll(".quiz-option");

      if (correctIndex == null || !buttons.length) {
        return;
      }

      if (index === correctIndex) {
        buttons[index]?.classList.add("correct");
        quizScore += 1;
        updateQuizUi("Correct. Trajectory locked.");
      } else {
        buttons[index]?.classList.add("wrong");
        buttons[correctIndex]?.classList.add("correct");
        updateQuizUi("Course correction. Review the highlighted answer.");
      }

      buttons.forEach((button) => {
        button.disabled = true;
      });

      setTrackedTimeout(() => {
        currentQuestion += 1;
        showQuestion();
      }, 1500);
    };

    const flipCard = (card) => {
      if (flippedCards.length === 2 || card.textContent) {
        return;
      }

      card.textContent = card.dataset.icon || "";
      card.classList.add("flipped");
      flippedCards.push(card);

      if (flippedCards.length !== 2) {
        updateMemoryUi("Signal matched? Flip one more card to compare.");
        return;
      }

      memoryMoves += 1;

      if (flippedCards[0]?.dataset.icon === flippedCards[1]?.dataset.icon) {
        flippedCards.forEach((matchedCard) => matchedCard.classList.add("matched"));
        matchedPairs += 1;
        flippedCards = [];
        updateMemoryUi("Match confirmed. Keep scanning the grid.");

        if (matchedPairs === memoryIcons.length) {
          updateMemoryUi("All constellations aligned. You cleared the board.");
        }
        return;
      }

      updateMemoryUi("Not a match. Watch their positions and try again.");

      setTrackedTimeout(() => {
        flippedCards.forEach((flippedCard) => {
          flippedCard.textContent = "";
          flippedCard.classList.remove("flipped");
        });
        flippedCards = [];
      }, 1000);
    };

    const initMemoryGame = () => {
      const grid = document.getElementById("memoryGrid");
      if (!grid) {
        return;
      }

      grid.innerHTML = "";
      matchedPairs = 0;
      flippedCards = [];
      memoryMoves = 0;
      updateMemoryUi("Fresh board deployed. Match all 8 pairs.");

      [...memoryIcons, ...memoryIcons]
        .sort(() => Math.random() - 0.5)
        .forEach((icon, index) => {
          const card = document.createElement("div");
          card.className = "memory-card";
          card.dataset.icon = icon;
          card.dataset.index = String(index);
          card.addEventListener("click", () => flipCard(card), { passive: true });
          grid.appendChild(card);
        });
    };

    const generateFact = () => {
      const factDisplay = document.getElementById("factDisplay");
      if (!factDisplay) {
        return;
      }

      let nextIndex = Math.floor(Math.random() * spaceFacts.length);
      if (spaceFacts.length > 1) {
        while (nextIndex === previousFact) {
          nextIndex = Math.floor(Math.random() * spaceFacts.length);
        }
      }

      previousFact = nextIndex;
      factCount += 1;
      const fact = spaceFacts[nextIndex];
      factDisplay.innerHTML = `<p style="font-size: 1.3rem; color: var(--cosmic-blue); text-shadow: 0 0 20px rgba(0,240,255,0.5);">"${fact}"</p>`;
      updateFactUi(nextIndex);
    };

    const readArticle = (topic) => {
      const modal = document.getElementById("modal");
      const modalBody = document.getElementById("modalBody");
      if (!modal || !modalBody) {
        return;
      }

      const article = articles[topic] || { title: "Space Article", content: "Content loading..." };
      modal.classList.add("active");
      document.body.classList.add("modal-open");
      modalBody.innerHTML = `
        <div class="modal-eyebrow">${article.eyebrow || "Briefing"}</div>
        <h2 style="margin-bottom: 1rem; color: var(--cosmic-blue);">${article.title}</h2>
        <p class="modal-prose">${article.content}</p>
        <div class="modal-kpi-grid">
          ${(article.stats || [])
            .map(
              ([label, value]) => `
                <div class="modal-kpi">
                  <span>${label}</span>
                  <strong>${value}</strong>
                </div>
              `,
            )
            .join("")}
        </div>
        <ul class="modal-list">
          ${(article.points || [])
            .map((point) => `<li>${point}</li>`)
            .join("")}
        </ul>
      `;
    };

    const closeModal = () => {
      document.getElementById("modal")?.classList.remove("active");
      document.body.classList.remove("modal-open");
    };

    const subscribeNewsletter = () => {
      const emailInput = document.getElementById("newsletterEmail");
      const button = document.querySelector(".newsletter-btn");

      if (!(emailInput instanceof HTMLInputElement) || !(button instanceof HTMLElement)) {
        return;
      }

      if (emailInput.value && emailInput.value.includes("@")) {
        button.textContent = "\u2713 Subscribed!";
        button.style.background = "#00ff88";

        setTrackedTimeout(() => {
          button.textContent = "Subscribe";
          button.style.background =
            "linear-gradient(135deg, var(--cosmic-blue), var(--mars-red))";
          emailInput.value = "";
        }, 3000);
        return;
      }

      button.textContent = "Invalid Email";
      setTrackedTimeout(() => {
        button.textContent = "Subscribe";
      }, 2000);
    };

    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.toggleTheme = toggleTheme;
    window.navigateTo = navigateTo;
    window.startQuiz = startQuiz;
    window.checkAnswer = checkAnswer;
    window.initMemoryGame = initMemoryGame;
    window.generateFact = generateFact;
    window.readArticle = readArticle;
    window.closeModal = closeModal;
    window.subscribeNewsletter = subscribeNewsletter;
    window.scrollToTop = scrollToTop;

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (!(cursorDot instanceof HTMLElement) || !(cursorOutline instanceof HTMLElement)) {
      return () => {
        globals.forEach((globalName) => {
          delete window[globalName];
        });
      };
    }

    if (!finePointer || reducedMotion) {
      cursorDot.style.display = "none";
      cursorOutline.style.display = "none";
    }

    const animateCursor = () => {
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;
      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;
      animationFrameId = window.requestAnimationFrame(animateCursor);
    };

    const handleMouseMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;

      createTrailParticle(mouseX, mouseY);

      const target = event.target instanceof Element ? event.target : null;
      const isHoverable = Boolean(target?.closest("a, button, .tilt-card, .magnetic-element"));

      cursorDot.classList.toggle("hover", isHoverable);
      cursorOutline.classList.toggle("hover", isHoverable);
    };

    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (scrollTop / height) * 100 : 0;
      const progressBar = document.getElementById("progressBar");
      const backToTop = document.getElementById("backToTop");
      const navbar = document.getElementById("navbar");

      if (progressBar) {
        progressBar.style.width = `${scrolled}%`;
      }

      backToTop?.classList.toggle("visible", scrollTop > 500);
      navbar?.classList.toggle("scrolled", scrollTop > 24);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
        setMenuState(false);
      }
    };

    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const navbar = document.getElementById("navbar");
    const loader = document.getElementById("loader");
    const highScoreDisplay = document.getElementById("highScoreDisplay");
    const toggleIcon = document.getElementById("toggleIcon");
    const modal = document.getElementById("modal");

    if (finePointer && !reducedMotion) {
      addListener(window, "mousemove", handleMouseMove);
    }
    addListener(window, "scroll", handleScroll, { passive: true });
    addListener(document, "keydown", handleKeyDown);
    addListener(hamburger, "click", () => {
      const isOpen = !hamburger?.classList.contains("active");
      setMenuState(isOpen);
    });
    addListener(modal, "click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    setTrackedTimeout(() => {
      loader?.classList.add("hidden");
      navbar?.classList.add("visible");
    }, 2000);

    const savedTheme = readTheme();
    if (savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      if (toggleIcon) {
        toggleIcon.textContent = "\u2600\uFE0F";
      }
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      if (toggleIcon) {
        toggleIcon.textContent = "\u{1F319}";
      }
    }

    if (highScoreDisplay) {
      highScoreDisplay.textContent = String(readHighScore());
    }

    createParticles();
    initTiltEffect();
    initMagneticElements();
    initScrollReveal();
    initTextScramble();
    initMemoryGame();
    updateQuizUi("Systems checked. Ready for launch.");
    generateFact();
    updateClock();
    setTrackedInterval(updateClock, 1000);
    handleScroll();

    if (finePointer && !reducedMotion) {
      animateCursor();
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      observers.forEach((observer) => observer.disconnect());
      timeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
      intervals.forEach((intervalId) => window.clearInterval(intervalId));
      window.cancelAnimationFrame(animationFrameId);
      document.body.classList.remove("menu-open", "modal-open");
      globals.forEach((globalName) => {
        delete window[globalName];
      });
    };
  }, []);

  return <div className="app-root" dangerouslySetInnerHTML={{ __html: siteMarkup }} />;
}

export default App;
