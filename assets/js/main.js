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
        "meta.title": "Jose Ignacio Fuentes | Full Stack Developer",
        "meta.description": "Full Stack Developer specialized in Backend, Cloud and scalable solutions.",
        "aria.themeToggle": "Toggle theme",
        "aria.languageToggle": "Change language",
        "nav.about": "About",
        "nav.tech": "Technologies",
        "nav.certifications": "Certifications",
        "nav.contact": "Contact",
        "hero.badge": '<i class="bi bi-code-slash me-2"></i>Available for opportunities',
        "hero.title": 'Hi, I\'m <span class="gradient-text">Jose Ignacio</span><br>Full Stack Developer',
        "hero.subtitle": "Building reliable APIs, automation tools, and production-ready solutions with focus on Backend, Cloud, and scalable architectures.",
        "hero.cta.contact": '<i class="bi bi-send me-2"></i>Get in Touch',
        "hero.cta.skills": '<i class="bi bi-code-square me-2"></i>View Skills',
        "hero.cta.cv": '<i class="bi bi-file-earmark-arrow-down me-2"></i>Download CV',
        "hero.imageAlt": "Portfolio preview",
        "about.label": "About Me",
        "about.title": 'Turning Complex Challenges into <span class="text-gradient">Elegant Solutions</span>',
        "about.p1": "I'm a Full Stack Developer with a strong focus on backend development, cloud services, and scalable architectures.",
        "about.p2": "I have experience designing and building APIs, integrating monitoring and observability platforms, and automating processes for enterprise environments. I enjoy working with complex systems, optimizing performance, and turning technical challenges into reliable solutions.",
        "about.p3": "My background allows me to work closely with infrastructure, networking, and security teams, which helps me deliver solutions that are not only functional, but also robust and production-ready.",
        "about.location": '<img src="assets/img/chile.png" width="24" data-i18n-alt="about.flagAlt" alt="Chile flag" class="me-2">Based in Chile, working with teams worldwide.',
        "about.flagAlt": "Chile flag",
        "about.imageAlt": "Bobby",
        "about.quote": '"Trust in my dog Bobby"',
        "stats.years": "Years Experience",
        "stats.certifications": "Certifications",
        "stats.satisfaction": "Client Satisfaction",
        "tech.label": "Tech Stack",
        "tech.title": 'Technologies & <span class="text-gradient">Tools</span>',
        "tech.description": "Technologies and tools I use to build scalable, reliable and production-ready solutions.",
        "tech.backend.title": "Backend",
        "tech.backend.go": '<img src="assets/img/go.png" alt="Go">Go (REST APIs)',
        "tech.frontend.title": "Frontend",
        "tech.frontend.html": '<img src="assets/img/html5.png" alt="HTML">HTML5 / Semantic',
        "tech.databases.title": "Databases",
        "tech.cloud.title": "Cloud & Monitoring",
        "tech.cloud.zabbix": '<img src="assets/img/zabbix_logo.png" alt="Zabbix">Zabbix Monitoring',
        "tech.devops.title": "DevOps & Automation",
        "tech.devops.bash": '<img src="assets/img/bash.png" alt="Bash">Bash Scripting',
        "tech.security.title": "Cybersecurity",
        "certifications.label": "Achievements",
        "certifications.title": 'Certifications & <span class="text-gradient">Badges</span>',
        "certifications.description": "Professional certifications that validate my expertise in software development, cloud computing, and modern technologies.",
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
        "footer.copy": "\u00a9 2025 Jose Ignacio Fuentes. All rights reserved.",
        "footer.made": 'Made with <i class="bi bi-heart-fill"></i> and lots of coffee'
    },
    es: {
        "meta.title": "Jose Ignacio Fuentes | Desarrollador Full Stack",
        "meta.description": "Desarrollador Full Stack especializado en Backend, Cloud y soluciones escalables.",
        "aria.themeToggle": "Cambiar tema",
        "aria.languageToggle": "Cambiar idioma",
        "nav.about": "Sobre mi",
        "nav.tech": "Tecnologias",
        "nav.certifications": "Certificaciones",
        "nav.contact": "Contacto",
        "hero.badge": '<i class="bi bi-code-slash me-2"></i>Disponible para oportunidades',
        "hero.title": 'Hola, soy <span class="gradient-text">Jose Ignacio</span><br>Desarrollador Full Stack',
        "hero.subtitle": "Construyo APIs confiables, herramientas de automatizacion y soluciones listas para produccion, con foco en Backend, Cloud y arquitecturas escalables.",
        "hero.cta.contact": '<i class="bi bi-send me-2"></i>Hablemos',
        "hero.cta.skills": '<i class="bi bi-code-square me-2"></i>Ver habilidades',
        "hero.cta.cv": '<i class="bi bi-file-earmark-arrow-down me-2"></i>Descargar CV',
        "hero.imageAlt": "Vista previa del portafolio",
        "about.label": "Sobre mi",
        "about.title": 'Convirtiendo retos complejos en <span class="text-gradient">soluciones elegantes</span>',
        "about.p1": "Soy Desarrollador Full Stack con fuerte enfoque en desarrollo backend, servicios cloud y arquitecturas escalables.",
        "about.p2": "Tengo experiencia disenando y construyendo APIs, integrando plataformas de monitoreo y observabilidad, y automatizando procesos para entornos empresariales. Disfruto trabajar con sistemas complejos, optimizar rendimiento y convertir desafios tecnicos en soluciones confiables.",
        "about.p3": "Mi experiencia me permite colaborar estrechamente con equipos de infraestructura, redes y seguridad, entregando soluciones que no solo funcionan, sino que tambien son robustas y listas para produccion.",
        "about.location": '<img src="assets/img/chile.png" width="24" data-i18n-alt="about.flagAlt" alt="Bandera de Chile" class="me-2">Ubicado en Chile, trabajando con equipos de todo el mundo.',
        "about.flagAlt": "Bandera de Chile",
        "about.imageAlt": "Bobby",
        "about.quote": '"Confia en mi perro Bobby"',
        "stats.years": "Anos de experiencia",
        "stats.certifications": "Certificaciones",
        "stats.satisfaction": "Satisfaccion de clientes",
        "tech.label": "Stack tecnico",
        "tech.title": 'Tecnologias y <span class="text-gradient">herramientas</span>',
        "tech.description": "Tecnologias y herramientas que uso para construir soluciones escalables, confiables y listas para produccion.",
        "tech.backend.title": "Backend",
        "tech.backend.go": '<img src="assets/img/go.png" alt="Go">Go (APIs REST)',
        "tech.frontend.title": "Frontend",
        "tech.frontend.html": '<img src="assets/img/html5.png" alt="HTML">HTML5 / Semantico',
        "tech.databases.title": "Bases de datos",
        "tech.cloud.title": "Cloud y monitoreo",
        "tech.cloud.zabbix": '<img src="assets/img/zabbix_logo.png" alt="Zabbix">Monitoreo Zabbix',
        "tech.devops.title": "DevOps y automatizacion",
        "tech.devops.bash": '<img src="assets/img/bash.png" alt="Bash">Scripting en Bash',
        "tech.security.title": "Ciberseguridad",
        "certifications.label": "Logros",
        "certifications.title": 'Certificaciones y <span class="text-gradient">badges</span>',
        "certifications.description": "Certificaciones profesionales que validan mi experiencia en desarrollo de software, computacion en la nube y tecnologias modernas.",
        "contact.label": "Contacto",
        "contact.title": "Construyamos algo <span class=\"text-gradient\">increible</span>",
        "contact.description": "Tienes un proyecto en mente o quieres colaborar? Me encantaria saber de ti.",
        "contact.email": "Correo",
        "contact.responseTime": "Tiempo de respuesta",
        "contact.responseValue": "Dentro de 24 horas",
        "form.nameLabel": "Nombre",
        "form.namePlaceholder": "Tu nombre",
        "form.emailLabel": "Correo",
        "form.emailPlaceholder": "tu@correo.com",
        "form.messageLabel": "Mensaje",
        "form.messagePlaceholder": "Cuentame sobre tu proyecto...",
        "form.submit": '<i class="bi bi-send me-2"></i>Enviar mensaje',
        "form.sending": "Enviando...",
        "form.warning": "Completa todos los campos.",
        "form.success": "Mensaje enviado con exito. Te respondere pronto.",
        "form.error": "Ocurrio un error. Intenta nuevamente.",
        "footer.copy": "\u00a9 2025 Jose Ignacio Fuentes. Todos los derechos reservados.",
        "footer.made": 'Hecho con <i class="bi bi-heart-fill"></i> y mucho cafe'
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
