// =========================
// THEME TOGGLE
// =========================
const toggle = document.getElementById("themeToggle");
const html = document.documentElement;
const icon = toggle ? toggle.querySelector("i") : null;

const savedTheme = localStorage.getItem("theme") || "dark";
html.setAttribute("data-theme", savedTheme);
updateIcon(savedTheme);

if (toggle) {
    toggle.addEventListener("click", () => {
        const currentTheme = html.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        html.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateIcon(newTheme);
    });
}

function updateIcon(theme) {
    if (!icon) {
        return;
    }

    if (theme === "light") {
        icon.className = "bi bi-moon-fill";
    } else {
        icon.className = "bi bi-sun-fill";
    }
}

// =========================
// LANGUAGE SWITCH (ES/EN)
// =========================
const languageToggle = document.getElementById("languageToggle");
const pageTitle = document.getElementById("pageTitle");
const metaDescription = document.getElementById("metaDescription");
let currentLanguage = "en";

const translations = {
    en: {
        "meta.title": "Jose Ignacio Fuentes | AI automation for operations",
        "meta.description": "I automate the monitoring of a telecom network with Python and Zabbix 7, and build AI-powered tools: RAG agents, Claude API applications and Claude Code + MCP workflows.",
        "aria.themeToggle": "Toggle theme",
        "aria.languageToggle": "Change language",
        "nav.about": "About",
        "nav.tech": "Technologies",
        "nav.projects": "Projects",
        "nav.certifications": "Certifications",
        "nav.contact": "Contact",
        "hero.badge": '<i class="bi bi-code-slash me-2"></i>Available for opportunities',
        "hero.title": 'Hi, I\'m <span class="gradient-text">Jose Ignacio</span><br>AI automation for operations',
        "hero.subtitle": "I automate the monitoring of a telecom network with Python and Zabbix 7, and build AI-powered tools: RAG agents, Claude API applications and Claude Code + MCP workflows.",
        "hero.cta.contact": '<i class="bi bi-send me-2"></i>Get in Touch',
        "hero.cta.skills": '<i class="bi bi-code-square me-2"></i>View Skills',
        "hero.cta.cv": '<i class="bi bi-file-earmark-arrow-down me-2"></i>Download CV',
        "hero.imageAlt": "Portfolio preview",
        "about.label": "About Me",
        "about.title": 'Turning Complex Challenges into <span class="text-gradient">Elegant Solutions</span>',
        "about.p1": "I'm a Programmer Analyst with 4+ years in software development, automation and observability. At AVALNET (NQS project) I keep the automated inventory and discovery of a Zabbix 7 platform with about 40,000 hosts running in production, and I designed a root-cause analysis pipeline over the network topology in Neo4j. Outside work I build LLM-powered applications and RAG agents. Zabbix 7.0 Certified Specialist. English B2–C1.",
        "about.location": '<img src="assets/img/chile.png" width="24" data-i18n-alt="about.flagAlt" alt="Chile flag" class="me-2">Based in Viña del Mar, Chile',
        "about.flagAlt": "Chile flag",
        "about.imageAlt": "Bobby",
        "stats.years": "Years Experience",
        "stats.certifications": "Certifications",
        "tech.label": "Tech Stack",
        "tech.title": 'Technologies & <span class="text-gradient">Tools</span>',
        "tech.description": "Technologies and tools I use to build scalable, reliable and production-ready solutions.",
        "tech.ai.title": "AI & Automation",
        "tech.backend.title": "Backend",
        "tech.observability.title": "Observability & Networking",
        "tech.cloud.title": "Cloud & Infrastructure",
        "tech.databases.title": "Databases",
        "tech.frontend.title": "Frontend",
        "projects.label": "Projects",
        "projects.title": 'Featured <span class="text-gradient">Projects</span>',
        "projects.compras.text": "Open source dashboard of Chilean public procurement built on the Mercado Público API.",
        "projects.aura.text": "Personal assistant built with the Claude API and a WhatsApp bot (Twilio) that chooses between Claude Haiku and Claude Sonnet based on cost and speed.",
        "projects.rag.title": "RAG Agent in n8n",
        "projects.rag.text": "Conversational agent with RAG and embeddings, memory in MySQL, deployed on Railway with Telegram as the interface.",
        "projects.nqs.title": "Observability at NQS",
        "projects.nqs.text": "Automated inventory and discovery in Zabbix 7 at a scale of ~40,000 hosts, and root-cause analysis over the network topology in Neo4j.",
        "projects.viewCode": '<i class="bi bi-github me-2" aria-hidden="true"></i>View on GitHub',
        "projects.demo": '<i class="bi bi-lock me-2" aria-hidden="true"></i>Demo available on request',
        "certifications.label": "Achievements",
        "certifications.title": 'Certifications & <span class="text-gradient">Badges</span>',
        "certifications.description": "Professional certifications that validate my expertise in software development, cloud computing, and modern technologies.",
        "certifications.dataScience": "Introduction to Data Science",
        "certifications.genAi": "Career Essentials in Generative AI",
        "certifications.genAiIssuer": "Microsoft and LinkedIn · 2025",
        "certifications.verify": 'Verify<i class="bi bi-box-arrow-up-right ms-2" aria-hidden="true"></i>',
        "contact.label": "Get in Touch",
        "contact.title": "Let's Build Something <span class=\"text-gradient\">Amazing</span>",
        "contact.description": "Have a project in mind or want to collaborate? I'd love to hear from you.",
        "contact.email": "Email",
        "contact.responseTime": "Response Time",
        "contact.responseValue": "Within 24 hours",
        "form.nameLabel": "Name",
        "form.namePlaceholder": "Your name",
        "form.emailLabel": "Email",
        "form.emailPlaceholder": "your@email.com",
        "form.messageLabel": "Message",
        "form.messagePlaceholder": "Tell me about your project...",
        "form.submit": '<i class="bi bi-send me-2"></i>Send Message',
        "form.sending": "Sending...",
        "form.warning": "Please fill in all fields.",
        "form.success": "Message sent successfully! I'll get back to you soon.",
        "form.error": "Oops! Something went wrong. Please try again.",
        "footer.copy": "© 2026 Jose Ignacio Fuentes. All rights reserved.",
        "footer.made": 'Made with <i class="bi bi-heart-fill"></i> and lots of coffee'
    },
    es: {
        "meta.title": "Jose Ignacio Fuentes | Automatización e IA aplicada a operaciones",
        "meta.description": "Automatizo el monitoreo de una red de telecomunicaciones con Python y Zabbix 7, y construyo herramientas con IA: agentes con RAG, aplicaciones con Claude API y flujos con Claude Code y MCP.",
        "aria.themeToggle": "Cambiar tema",
        "aria.languageToggle": "Cambiar idioma",
        "nav.about": "Sobre mí",
        "nav.tech": "Tecnologías",
        "nav.projects": "Proyectos",
        "nav.certifications": "Certificaciones",
        "nav.contact": "Contacto",
        "hero.badge": '<i class="bi bi-code-slash me-2"></i>Disponible para oportunidades',
        "hero.title": 'Hola, soy <span class="gradient-text">Jose Ignacio</span><br>Automatización e IA aplicada a operaciones',
        "hero.subtitle": "Automatizo el monitoreo de una red de telecomunicaciones con Python y Zabbix 7, y construyo herramientas con IA: agentes con RAG, aplicaciones con Claude API y flujos con Claude Code y MCP.",
        "hero.cta.contact": '<i class="bi bi-send me-2"></i>Hablemos',
        "hero.cta.skills": '<i class="bi bi-code-square me-2"></i>Ver habilidades',
        "hero.cta.cv": '<i class="bi bi-file-earmark-arrow-down me-2"></i>Descargar CV',
        "hero.imageAlt": "Vista previa del portafolio",
        "about.label": "Sobre mí",
        "about.title": 'Convirtiendo retos complejos en <span class="text-gradient">soluciones elegantes</span>',
        "about.p1": "Soy Analista Programador con más de 4 años en desarrollo, automatización y observabilidad. En AVALNET (proyecto NQS) mantengo en producción el inventario y el discovery automático de una plataforma Zabbix 7 de cerca de 40.000 hosts, y diseñé un pipeline de análisis de causa raíz sobre la topología de la red en Neo4j. Fuera del trabajo construyo aplicaciones con LLM y agentes con RAG. Certificado Zabbix 7.0 Specialist. Inglés B2–C1.",
        "about.location": '<img src="assets/img/chile.png" width="24" data-i18n-alt="about.flagAlt" alt="Bandera de Chile" class="me-2">Ubicado en Viña del Mar, Chile',
        "about.flagAlt": "Bandera de Chile",
        "about.imageAlt": "Bobby",
        "stats.years": "Años de experiencia",
        "stats.certifications": "Certificaciones",
        "tech.label": "Stack técnico",
        "tech.title": 'Tecnologías y <span class="text-gradient">herramientas</span>',
        "tech.description": "Tecnologías y herramientas que uso para construir soluciones escalables, confiables y listas para producción.",
        "tech.ai.title": "IA y automatización",
        "tech.backend.title": "Backend",
        "tech.observability.title": "Observabilidad y redes",
        "tech.cloud.title": "Cloud e infraestructura",
        "tech.databases.title": "Bases de datos",
        "tech.frontend.title": "Frontend",
        "projects.label": "Proyectos",
        "projects.title": 'Proyectos <span class="text-gradient">destacados</span>',
        "projects.compras.text": "Dashboard open source de compras públicas de Chile sobre la API de Mercado Público.",
        "projects.aura.text": "Asistente personal con Claude API y bot de WhatsApp (Twilio) que elige entre Claude Haiku y Claude Sonnet según costo y velocidad.",
        "projects.rag.title": "Agente RAG en n8n",
        "projects.rag.text": "Agente conversacional con RAG y embeddings, memoria en MySQL, desplegado en Railway con Telegram como interfaz.",
        "projects.nqs.title": "Observabilidad en NQS",
        "projects.nqs.text": "Inventario y discovery automático en Zabbix 7 a escala de ~40.000 hosts y análisis de causa raíz sobre topología en Neo4j.",
        "projects.viewCode": '<i class="bi bi-github me-2" aria-hidden="true"></i>Ver en GitHub',
        "projects.demo": '<i class="bi bi-lock me-2" aria-hidden="true"></i>Demo disponible a pedido',
        "certifications.label": "Logros",
        "certifications.title": 'Certificaciones y <span class="text-gradient">badges</span>',
        "certifications.description": "Certificaciones profesionales que validan mi experiencia en desarrollo de software, computación en la nube y tecnologías modernas.",
        "certifications.dataScience": "Introducción a la Ciencia de Datos",
        "certifications.genAi": "Fundamentos profesionales de IA generativa",
        "certifications.genAiIssuer": "Microsoft y LinkedIn · 2025",
        "certifications.verify": 'Verificar<i class="bi bi-box-arrow-up-right ms-2" aria-hidden="true"></i>',
        "contact.label": "Contacto",
        "contact.title": "Construyamos algo <span class=\"text-gradient\">increíble</span>",
        "contact.description": "¿Tienes un proyecto en mente o quieres colaborar? Me encantaría saber de ti.",
        "contact.email": "Correo",
        "contact.responseTime": "Tiempo de respuesta",
        "contact.responseValue": "Dentro de 24 horas",
        "form.nameLabel": "Nombre",
        "form.namePlaceholder": "Tu nombre",
        "form.emailLabel": "Correo",
        "form.emailPlaceholder": "tu@correo.com",
        "form.messageLabel": "Mensaje",
        "form.messagePlaceholder": "Cuéntame sobre tu proyecto...",
        "form.submit": '<i class="bi bi-send me-2"></i>Enviar mensaje',
        "form.sending": "Enviando...",
        "form.warning": "Completa todos los campos.",
        "form.success": "Mensaje enviado con éxito. Te responderé pronto.",
        "form.error": "Ocurrió un error. Intenta nuevamente.",
        "footer.copy": "© 2026 Jose Ignacio Fuentes. Todos los derechos reservados.",
        "footer.made": 'Hecho con <i class="bi bi-heart-fill"></i> y mucho café'
    }
};

function t(key) {
    const currentTranslations = translations[currentLanguage] || translations.en;
    return currentTranslations[key] || translations.en[key] || key;
}

function applyTranslations(language) {
    currentLanguage = translations[language] ? language : "en";
    html.setAttribute("lang", currentLanguage);
    localStorage.setItem("language", currentLanguage);

    if (pageTitle) {
        pageTitle.textContent = t("meta.title");
    }

    if (metaDescription) {
        metaDescription.setAttribute("content", t("meta.description"));
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");
        element.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
        const key = element.getAttribute("data-i18n-html");
        element.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.getAttribute("data-i18n-placeholder");
        element.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const key = element.getAttribute("data-i18n-aria-label");
        element.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const key = element.getAttribute("data-i18n-alt");
        element.setAttribute("alt", t(key));
    });

    if (languageToggle) {
        languageToggle.textContent = currentLanguage === "en" ? "ES" : "EN";
    }
}

function getInitialLanguage() {
    const savedLanguage = localStorage.getItem("language");
    if (savedLanguage && translations[savedLanguage]) {
        return savedLanguage;
    }

    return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        const nextLanguage = currentLanguage === "en" ? "es" : "en";
        applyTranslations(nextLanguage);
    });
}

applyTranslations(getInitialLanguage());

// =========================
// NAVBAR SCROLL EFFECT
// =========================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (!navbar) {
        return;
    }

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// =========================
// SCROLL REVEAL ANIMATION
// =========================
function reveal() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();

// =========================
// FORM HANDLING
// =========================
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        const name = form.querySelector('[name="name"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        const message = form.querySelector('[name="message"]').value.trim();

        if (!name || !email || !message) {
            formStatus.innerHTML = `<div class="alert alert-warning">${t("form.warning")}</div>`;
            setTimeout(() => {
                formStatus.innerHTML = "";
            }, 3000);
            return;
        }

        submitBtn.innerHTML = `<i class="bi bi-hourglass-split me-2"></i>${t("form.sending")}`;
        submitBtn.disabled = true;

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                formStatus.innerHTML = `<div class="alert alert-success">${t("form.success")}</div>`;
                form.reset();
            } else {
                throw new Error("Form submission failed");
            }
        } catch (error) {
            formStatus.innerHTML = `<div class="alert alert-danger">${t("form.error")}</div>`;
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            setTimeout(() => {
                formStatus.innerHTML = "";
            }, 5000);
        }
    });
}

// =========================
// SMOOTH SCROLL FOR NAVIGATION
// =========================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function onAnchorClick(event) {
        event.preventDefault();

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target || !navbar) {
            return;
        }

        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight - 20;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

        const navbarCollapse = document.querySelector(".navbar-collapse");
        if (navbarCollapse && navbarCollapse.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            } else {
                navbarCollapse.classList.remove("show");
            }
        }
    });
});

// =========================
// ACTIVE NAV LINK ON SCROLL
// =========================
window.addEventListener("scroll", () => {
    if (!navbar) {
        return;
    }

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const navbarHeight = navbar.offsetHeight;
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - navbarHeight - 100;

        if (window.pageYOffset >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});

// =========================
// INITIALIZE ON PAGE LOAD
// =========================
document.addEventListener("DOMContentLoaded", () => {
    reveal();
    console.log("Portfolio loaded successfully.");
    console.log("Current theme:", html.getAttribute("data-theme"));
    console.log("Current language:", currentLanguage);
});
