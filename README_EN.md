# 🚀 Personal Portfolio – Jose Ignacio Fuentes

Professional portfolio developed to showcase experience, projects, and certifications in **software development, automation, and cybersecurity**.

Designed with a modern approach, **dark/light mode**, optimized performance, and frontend best practices.

---

## 👤 About Me

**Jose Ignacio Fuentes Osorio**
Analyst Programmer & IT Consultant

Graduate of **INACAP Valparaíso**, with over **2 years of experience** in software development, process automation, and scalable technology solutions.

Specialized in:

* Backend
* Frontend
* Databases
* Cybersecurity

With a strong analytical focus, continuous learning, and rapid adaptation to complex projects.

---

## 🧩 Technologies Used

### Frontend

* HTML5
* CSS3 (Custom + CSS Variables)
* JavaScript (ES6+)
* Bootstrap 5
* Bootstrap Icons

### Backend / APIs

* Java (Spring Boot, MVC)
* Python (Django, FastAPI)
* PHP
* Go

### Databases

* MySQL
* PostgreSQL
* MariaDB
* Oracle (PL/SQL)
* MongoDB

### Automation & Security

* Ansible
* Burp Suite
* SQLMap
* Automation and Monitoring Scripts

---

## 🎨 Portfolio Features

* 🌙 **Dark / Light Mode** with persistence in `localStorage`
* ⚡ Smooth Animations (Scroll Reveal)
* 📱 100% Responsive Design
* 🧾 Integration of official badges (Credly)
* ✉️ Functional contact form (Formspree)
* 📄 Direct download of CV in PDF

---

## 📂 Project Structure

```
/portfolio
│── index.html
│
├── assets
│ ├── css
│ │ └── style.css
│ │
│ ├── js
│ │ └── contact.js
│ │
│ ├── img
│ │ └── images & icons
│ │
│ └── cv
│ └── Jose_Ignacio_Fuentes_CV.pdf
│
└── README.md
```

---

## 🌗 Theme Toggle (Dark / Light)

The site uses an attribute in the `html` to manage the theme:

```html
<html data-theme="dark">
```

Persistence using `localStorage`:

* `dark`
* `light`

CSS variables fully control the colors:

```css
:root[data-theme="dark"] {
--bg-card: #181824;
--text-main: #f1f5f9;

--text-muted: #94a3b8;

}
```

---

## ✉️ Contact Form

The form is integrated with **Formspree**:

```html
<form action="https://formspree.io/f/xykggpro" method="POST">
```

Features:

* Field validation
* Submission status
* Visual feedback (success/error)
* Styles optimized for dark mode

### Accessible Placeholder (dark mode)

```css
.form-control::placeholder {
color: var(--text-muted);
opacity: 1;

}
```

---

## 🏅 Certifications

Certifications are integrated using **embedded Credly badges**:

```html
<div data-share-badge-id="UUID"

data-share-badge-host="https://www.credly.com">
</div>
```

The badges are contained within custom cards to maintain visual consistency in dark mode.


---

## 📄 CV

The CV is available for direct download:

```
/assets/cv/Jose_Ignacio_Fuentes_CV.pdf
```

Download button integrated into:

* Hero section
* Contact section

---

## 🚀 Deploy

The portfolio can be easily deployed to:

* GitHub Pages
* Vercel
* Netlify

GitHub Pages example:

```bash
git add .

git commit -m "Deploy portfolio"
git push origin main
```

---

## 🔗 Links

* 💼 LinkedIn: [https://www.linkedin.com/in/jose-ignacio-fuos/](https://www.linkedin.com/in/jose-ignacio-fuos/)
* 📧 Email: [jose.fuentes.o@outlook.com](mailto:jose.fuentes.o@outlook.com)
* 📍 Location: Viña del Mar, Chile

---

## 📜 License

This project is for personal use. The code may be reused for educational purposes, provided the author is credited.

---

## ⭐ Project Status

🟢 Active and continuously improving

Upcoming improvements:

* Advanced SEO
* Lighthouse 100/100
* Bilingual version (ES / EN)
* Technical blog

---

**© 2025 – Jose Ignacio Fuentes**