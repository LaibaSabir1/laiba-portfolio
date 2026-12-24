// 1. Neural Canvas
(function initNeuralCanvas() {
    const canvas = document.getElementById("neural-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width, height, particles = [];
    const mouse = { x: null, y: null, radius: 140 };

    function resize() {
        const dpr = window.devicePixelRatio || 1;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createParticles();
    }

    function createParticles() {
        const count = Math.min(68, Math.floor(width / 22));
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: Math.random() * 1.8 + 0.8
        }));
    }

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });
    window.addEventListener("resize", resize);

    function animate() {
        ctx.clearRect(0, 0, width, height);
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        const nodeColor = isLight ? "31, 122, 83" : "52, 211, 153";
        const lineColor = isLight ? "31, 122, 83" : "110, 231, 160";

        particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${nodeColor}, 0.65)`;
            ctx.fill();
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.hypot(dx, dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(${lineColor}, ${(1 - dist / 120) * 0.16})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }

            if (mouse.x !== null) {
                const mdx = particles[i].x - mouse.x;
                const mdy = particles[i].y - mouse.y;
                const mdist = Math.hypot(mdx, mdy);
                if (mdist < mouse.radius) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(${lineColor}, ${(1 - mdist / mouse.radius) * 0.35})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    resize();
    animate();
})();

// 2. Typing Effect
(function initTyping() {
    const el = document.getElementById("typed-role");
    if (!el) return;
    const roles = [
        "Computer Science Student",
        "AI & Machine Learning Learner",
        "Python & Java Developer",
        "COAL / Assembly Explorer"
    ];
    let roleIdx = 0, charIdx = 0, deleting = false;

    function tick() {
        const current = roles[roleIdx];
        if (!deleting) {
            el.textContent = current.slice(0, ++charIdx);
            if (charIdx === current.length) {
                deleting = true;
                setTimeout(tick, 1600);
                return;
            }
        } else {
            el.textContent = current.slice(0, --charIdx);
            if (charIdx === 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
            }
        }
        setTimeout(tick, deleting ? 38 : 75);
    }
    tick();
})();

// 3. Interactive Terminal
(function initTerminal() {
    const output = document.getElementById("terminal-output");
    const chips = document.getElementById("terminal-chips");
    if (!output || !chips) return;

    const responses = {
        about: [
            "Laiba Sabir is a Computer Science student passionate about AI and Machine Learning.",
            "She builds practical tools in Python, Java, C++, and Assembly (COAL)."
        ],
        stack: [
            "Languages: Python (88%), Java (80%), C++ (72%), Assembly/COAL (78%).",
            "AI/ML: AI Agents, Machine Learning fundamentals, Voice/NLP workflows."
        ],
        capstone: [
            "1. Policy Support Agent — AI HR policy assistant (text/voice).",
            "2. Mobile Technician System — Java desktop records app.",
            "3. Splitwise Expense Minimizer — Python payment optimizer.",
            "4. Smart Racer AI — Python autonomous racing agent.",
            "5. Reaction Time Game — COAL / Assembly timing project."
        ],
        coal: [
            "Reaction Time Game — built for Computer Organization & Assembly Language.",
            "Uses low-level timing loops, register operations, and hardware delay control."
        ],
        contact: [
            "LinkedIn: linkedin.com/in/laiba-sabir-6b23a3306",
            "GitHub: github.com/LaibaSabir1"
        ]
    };

    chips.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        const key = btn.dataset.prompt;
        const lines = responses[key];
        if (!lines) return;

        output.innerHTML = `
            <div class="term-line term-line--user">➜ query --topic="${key}"</div>
            ${lines.map((l) => `<div class="term-line term-line--accent">${l}</div>`).join("")}
        `;
    });
})();

// 4. Theme Toggle
(function initTheme() {
    const root = document.documentElement;
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    try {
        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") {
            root.setAttribute("data-theme", saved);
        }
    } catch (e) {}

    toggle.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) {}
    });
})();

// 5. Mobile Nav & Active Link
(function initNav() {
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            const open = navLinks.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(open));
        });
        navLinks.addEventListener("click", (e) => {
            if (e.target.classList.contains("nav-link")) {
                navLinks.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    links.forEach((l) => {
                        l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
                    });
                }
            });
        },
        { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
})();

// 6. Scroll Progress, Reveal, Counters, Skill Bars
(function initScrollFeatures() {
    const progress = document.getElementById("scroll-progress");
    function updateProgress() {
        if (!progress) return;
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        progress.style.width = `${height > 0 ? (scrollTop / height) * 100 : 0}%`;
    }
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    skillObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.25 }
    );
    document.querySelectorAll(".skill-item").forEach((el) => skillObserver.observe(el));

    function runCounter(el) {
        if (el.dataset.done) return;
        el.dataset.done = "1";
        const target = parseInt(el.dataset.count, 10) || 0;
        const suffix = el.dataset.suffix || "";
        const duration = 800;
        const start = performance.now();

        function update(now) {
            const p = Math.min((now - start) / duration, 1);
            el.textContent = Math.floor(p * target) + suffix;
            if (p < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    runCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll("[data-count]").forEach((el) => {
        counterObserver.observe(el);
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            runCounter(el);
        }
    });
})();

// 7. Project Filters & Year
(function initProjectsAndYear() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const filter = btn.dataset.filter;

            cards.forEach((card) => {
                const tags = (card.dataset.tags || "").split(" ");
                const match = filter === "all" || tags.includes(filter);
                card.classList.toggle("hidden", !match);
            });
        });
    });

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();