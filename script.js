
    "use strict";

    // ==========================================
    // PORTFÓLIO ALESSANDRA
    // Menu, idioma, animações e navegação
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const languageToggle = document.getElementById("languageToggle");

    let currentLanguage = "pt";

    // ANO AUTOMÁTICO
    const currentYearElement = document.getElementById("currentYear");

    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }

    // MENU MOBILE
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("open", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Fechar menu" : "Abrir menu"
            );
        });

        // FECHAR MENU AO CLICAR EM UM LINK
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menu");
            });
        });
    }

    // ==========================================
    // EFEITO DE ESCRITA — TYPEWRITER
    // ==========================================

    (() => {
        const typingElement = document.getElementById("typingText");

        if (!typingElement) return;

        const phrases = {
            pt: [
                "Entre processos, códigos e novas possibilidades.",
                "Transformando curiosidade em conhecimento.",
                "Aprendendo hoje, construindo o amanhã."
            ],
            en: [
                "Between processes, code and new possibilities.",
                "Turning curiosity into knowledge.",
                "Learning today, building tomorrow."
            ]
        };

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let phraseIndex = 0;
        let characterIndex = 0;
        let deleting = false;
        let typingTimer = null;

        function getCurrentPhrases() {
            return phrases[currentLanguage] || phrases.pt;
        }

        function typeEffect() {
            const currentPhrases = getCurrentPhrases();
            const currentPhrase = currentPhrases[phraseIndex];

            if (!deleting) {
                characterIndex++;

                typingElement.textContent =
                    currentPhrase.substring(0, characterIndex);

                if (characterIndex >= currentPhrase.length) {
                    deleting = true;
                    typingTimer = setTimeout(typeEffect, 2200);
                    return;
                }

                typingTimer = setTimeout(typeEffect, 65);
            } else {
                characterIndex--;

                typingElement.textContent =
                    currentPhrase.substring(0, characterIndex);

                if (characterIndex <= 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % currentPhrases.length;

                    typingTimer = setTimeout(typeEffect, 450);
                    return;
                }

                typingTimer = setTimeout(typeEffect, 30);
            }
        }

        function startTyping() {
            clearTimeout(typingTimer);

            phraseIndex = 0;
            characterIndex = 0;
            deleting = false;

            const currentPhrases = getCurrentPhrases();

            if (reducedMotion) {
                typingElement.textContent = currentPhrases[0];
                return;
            }

            typingElement.textContent = "";
            typeEffect();
        }

        startTyping();

        // Permite reiniciar a animação quando o idioma mudar.
        window.restartTypingEffect = startTyping;
    })();

    // ==========================================
    // TROCA DE IDIOMA
    // ==========================================

    if (languageToggle) {
        languageToggle.addEventListener("click", () => {
            currentLanguage = currentLanguage === "pt" ? "en" : "pt";

            document.querySelectorAll("[data-pt][data-en]").forEach(element => {
                const translation = element.dataset[currentLanguage];

                if (translation !== undefined) {
                    element.innerHTML = translation;
                }
            });

            document.documentElement.lang =
                currentLanguage === "pt" ? "pt-BR" : "en";

            languageToggle.textContent =
                currentLanguage === "pt" ? "EN" : "PT";

            // Reinicia a digitação no idioma escolhido.
            if (window.restartTypingEffect) {
                window.restartTypingEffect();
            }
        });
    }

    // ==========================================
    // ANIMAÇÃO DE ENTRADA
    // ==========================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    // ==========================================
    // DESTAQUE DO MENU CONFORME A SEÇÃO
    // ==========================================

    const pageSections = document.querySelectorAll("main section[id]");
    const menuItems = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    menuItems.forEach(link => {
                        const active =
                            link.getAttribute("href") === `#${entry.target.id}`;

                        link.classList.toggle("active", active);
                    });
                }
            });
        }, {
            rootMargin: "-35% 0px -55% 0px"
        });

        pageSections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    // ==========================================
    // V20 — PARALLAX ESPACIAL SUAVE
    // Movimento desacelerado por requestAnimationFrame.
    // ==========================================

    (() => {
        const earth = document.getElementById("spaceEarth");
        const moon = document.getElementById("spaceMoon");

        if (
            !earth ||
            !moon ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            !("requestAnimationFrame" in window)
        ) {
            return;
        }

        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let previousTime = 0;
        let frameRequested = false;

        const clamp = (value, min, max) =>
            Math.max(min, Math.min(max, value));

        function handlePointerMove(event) {
            targetX = clamp(
                (event.clientX / window.innerWidth - 0.5) * 2,
                -1,
                1
            );

            targetY = clamp(
                (event.clientY / window.innerHeight - 0.5) * 2,
                -1,
                1
            );

            if (!frameRequested) {
                frameRequested = true;
                requestAnimationFrame(animateParallax);
            }
        }

        function handlePointerLeave() {
            targetX = 0;
            targetY = 0;

            if (!frameRequested) {
                frameRequested = true;
                requestAnimationFrame(animateParallax);
            }
        }

        function animateParallax(now) {
            frameRequested = false;

            const delta = previousTime
                ? Math.min(now - previousTime, 50)
                : 16.67;

            previousTime = now;

            const easing = 1 - Math.exp(-delta / 130);

            currentX += (targetX - currentX) * easing;
            currentY += (targetY - currentY) * easing;

            earth.style.setProperty(
                "--earth-x",
                `${(currentX * 17).toFixed(2)}px`
            );

            earth.style.setProperty(
                "--earth-y",
                `${(currentY * 12).toFixed(2)}px`
            );

            moon.style.setProperty(
                "--moon-x",
                `${(currentX * -25).toFixed(2)}px`
            );

            moon.style.setProperty(
                "--moon-y",
                `${(currentY * -18).toFixed(2)}px`
            );

            if (
                Math.abs(targetX - currentX) > 0.001 ||
                Math.abs(targetY - currentY) > 0.001
            ) {
                frameRequested = true;
                requestAnimationFrame(animateParallax);
            } else {
                previousTime = 0;
            }
        }

        window.addEventListener(
            "pointermove",
            handlePointerMove,
            { passive: true }
        );

        window.addEventListener(
            "pointerleave",
            handlePointerLeave,
            { passive: true }
        );
    })();
