# NovaSoft Studio | Responsive Landing Page

**SkillCraft Technology Web Development Internship - Task 1**

NovaSoft Studio is a premium, high-performance responsive landing page built using modern web standards: semantic HTML5, clean vanilla CSS3 (with custom design token custom properties), and modular modern ES6 JavaScript.

The design implements a sleek, futuristic dark theme highlighting clean typography, modern glassmorphic panels, animated background glow gradients, and responsive grids that scale fluidly across viewports.

---

## ✨ Features

- **Fixed Interactive Navigation**: 
  - Remains locked to the top of the viewport.
  - Smoothly changes background styling (blurs, dark borders, drop-shadows) when scrolling past 50px.
  - Dynamic link underlines expand outwards on hover.
  - Automatic active section tracking highlights menu links as you scroll.
  - Responsive slide-out hamburger menu drawer for mobile devices.
- **Hero Canvas**:
  - Full-screen entrance section featuring glowing abstract mesh gradients and high-impact typography.
  - Floating mock code editor widget with glassmorphism borders and scroll mouse indicators.
- **Section Layouts**:
  - **About Section**: Two-column layout combining interactive statistics metrics with a custom-themed SVG graphic.
  - **Services Section**: Grid showcasing three modern service cards featuring color-coordinated glows and hover lift animations.
  - **Features Grid**: Four responsive glassmorphic cards indicating core features with hover effects.
  - **Contact Section**: Split layout displaying direct communication details and a comprehensive input form.
- **Advanced Form Validation**:
  - Complete name, email regex format, and message field checks.
  - Real-time invalid boundary markers displaying error message nodes.
  - Integrated field shake animations on submission failures.
  - Success submission notifications with mock sending loading spinners.
- **Animations**:
  - Smooth-scrolling anchor links.
  - Scroll-reveal fade-ins driven by native `IntersectionObserver` API.

---

## 🛠️ Technologies Used

- **Markup**: HTML5 (Semantic Structure)
- **Styling**: CSS3 (Custom Variables, Flexbox, CSS Grid, Glassmorphic filters, Translucency keyframes)
- **Interactivity**: Vanilla ES6 JavaScript (DOM manipulation, Intersection Observer API, Regex validation, Event listeners)
- **Icons**: FontAwesome v6.4.0 (CDN integration)
- **Fonts**: Google Fonts - Plus Jakarta Sans

---

## 🚀 Installation & Local Running Steps

Since this project is built entirely on native web components, no build steps, compilers, or Node modules are required.

### Step 1: Clone or Download the Workspace
Clone the repository files to your local workstation. Ensure the following files reside in the same project directory:
```text
├── index.html
├── style.css
├── script.js
└── README.md
```

### Step 2: Running Locally
You can run the landing page using any local web server, or directly in your browser.

- **Option A (Simple File Launch)**: Double-click the `index.html` file to open it directly in any modern browser (Chrome, Safari, Firefox, Edge).
- **Option B (Recommended - Local Development Server)**:
  - If using **VS Code**, install the **Live Server** extension, then click **Go Live** on the status bar.
  - Alternatively, if you have Python installed, launch a server in the workspace directory using:
    ```bash
    python -m http.server 8000
    ```
    Then visit `http://localhost:8000` in your browser.

---

## 📄 License
This project was built for educational and internship evaluation purposes for the SkillCraft Technology Web Development Program.
