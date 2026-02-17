# 🚀 Personal Portfolio – Jose Ignacio Fuentes

Portfolio profesional desarrollado para mostrar experiencia, proyectos y certificaciones en **desarrollo de software, automatización y ciberseguridad**.

Diseñado con un enfoque moderno, **dark/light mode**, performance optimizada y buenas prácticas frontend.

---

## 👤 Sobre mí

**Jose Ignacio Fuentes Osorio**
Analista Programador & Consultor Informático

Egresado de **INACAP Valparaíso**, con más de **2 años de experiencia** en desarrollo de software, automatización de procesos y soluciones tecnológicas escalables.

Especializado en:

* Backend
* Frontend
* Bases de datos
* Ciberseguridad

Con fuerte enfoque analítico, aprendizaje continuo y adaptación rápida a proyectos complejos.

---

## 🧩 Tecnologías utilizadas

### Frontend

* HTML5
* CSS3 (Custom + Variables CSS)
* JavaScript (ES6+)
* Bootstrap 5
* Bootstrap Icons

### Backend / APIs

* Java (Spring Boot, MVC)
* Python (Django, FastAPI)
* PHP
* Go

### Bases de Datos

* MySQL
* PostgreSQL
* MariaDB
* Oracle (PL/SQL)
* MongoDB

### Automatización & Seguridad

* Ansible
* Burp Suite
* SQLMap
* Scripts de automatización y monitoreo

---

## 🎨 Características del Portfolio

* 🌙 **Dark / Light Mode** con persistencia en `localStorage`
* ⚡ Animaciones suaves (Scroll Reveal)
* 📱 Diseño 100% responsive
* 🧾 Integración de badges oficiales (Credly)
* ✉️ Formulario de contacto funcional (Formspree)
* 📄 Descarga directa de CV en PDF

---

## 📂 Estructura del proyecto

```
/portfolio
│── index.html
│
├── assets
│   ├── css
│   │   └── style.css
│   │
│   ├── js
│   │   └── contact.js
│   │
│   ├── img
│   │   └── images & icons
│   │
│   └── cv
│       └── Jose_Ignacio_Fuentes_CV.pdf
│
└── README.md
```

---

## 🌗 Theme Toggle (Dark / Light)

El sitio utiliza un atributo en el `html` para manejar el tema:

```html
<html data-theme="dark">
```

Persistencia usando `localStorage`:

* `dark`
* `light`

Variables CSS controlan completamente los colores:

```css
:root[data-theme="dark"] {
  --bg-card: #181824;
  --text-main: #f1f5f9;
  --text-muted: #94a3b8;
}
```

---

## ✉️ Formulario de contacto

El formulario está integrado con **Formspree**:

```html
<form action="https://formspree.io/f/xykggpro" method="POST">
```

Características:

* Validación de campos
* Estado de envío
* Feedback visual (success / error)
* Estilos optimizados para dark mode

### Placeholder accesible (dark mode)

```css
.form-control::placeholder {
  color: var(--text-muted);
  opacity: 1;
}
```

---

## 🏅 Certificaciones

Las certificaciones se integran mediante **Credly badges embebidos**:

```html
<div data-share-badge-id="UUID"
     data-share-badge-host="https://www.credly.com">
</div>
```

Los badges están contenidos dentro de cards personalizadas para mantener consistencia visual en dark mode.

---

## 📄 CV

El CV se encuentra disponible para descarga directa:

```
/assets/cv/Jose_Ignacio_Fuentes_CV.pdf
```

Botón de descarga integrado en:

* Hero section
* Sección de contacto

---

## 🚀 Deploy

El portfolio puede ser desplegado fácilmente en:

* GitHub Pages
* Vercel
* Netlify

Ejemplo GitHub Pages:

```bash
git add .
git commit -m "Deploy portfolio"
git push origin main
```

---

## 🔗 Enlaces

* 💼 LinkedIn: [https://www.linkedin.com/in/jose-ignacio-fuos/](https://www.linkedin.com/in/jose-ignacio-fuos/)
* 📧 Email: [jose.fuentes.o@outlook.com](mailto:jose.fuentes.o@outlook.com)
* 📍 Ubicación: Viña del Mar, Chile

---

## 📜 Licencia

Este proyecto es de uso personal. El código puede ser reutilizado con fines educativos citando al autor.

---

## ⭐ Estado del proyecto

🟢 Activo y en mejora continua

Próximas mejoras:

* SEO avanzado
* Lighthouse 100/100
* Versión bilingüe (ES / EN)
* Blog técnico

---

**© 2025 – Jose Ignacio Fuentes**
