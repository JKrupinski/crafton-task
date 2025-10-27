# Crafton - Landing Page

Responsive landing page for Crafton, showcasing residential real estate investments. The project is designed for easy backend integration and team collaboration.

## 🔧 Requirements

Before starting, make sure you have installed:

- **Node.js** version `20.19+` or `22.12+`
- **npm** version `10+` (installed automatically with Node.js)

### Check versions:

```bash
node --version
npm --version
```

## 📦 Installation

1. **Install dependencies:**
```bash
npm install
```

## 🚀 Running the Project

### Development mode

```bash
npm run dev
```

The site will be available at: **http://localhost:5173**

### Production build

```bash
npm run build
```

Files will be generated in the `dist/` directory.

### Preview build

```bash
npm run preview
```

Allows you to test the production build locally.

## 📁 Project Structure

```
crafton/
├── public/              # Static files (robots.txt, favicon, etc.)
├── src/
│   ├── assets/         # Static assets
│   │   ├── fonts/      # Web fonts (.woff2)
│   │   ├── icons/      # SVG icons
│   │   └── images/     # Images (webp, png)
│   │       ├── guide/
│   │       └── investments/
│   ├── js/
│   │   ├── components/ # JavaScript components
│   │   │   └── mobileMenu.js
│   │   └── main.js     # Main JS file
│   └── styles/
│       ├── base/       # Base styles
│       │   ├── reset.css
│       │   ├── typography.css
│       │   └── variables.css
│       ├── components/ # Component styles
│       │   ├── button.css
│       │   ├── card.css
│       │   ├── dropdown.css
│       │   ├── form/
│       │   ├── link.css
│       │   ├── mobile-menu.css
│       │   ├── nav.css
│       │   └── slider.css
│       ├── layouts/    # Layout/section styles
│       │   ├── contact.css
│       │   ├── footer.css
│       │   ├── guide.css
│       │   ├── header.css
│       │   ├── hero.css
│       │   └── investments.css
│       └── main.css    # Main CSS file (imports everything)
├── index.html          # Main HTML file
├── vite.config.js      # Vite configuration
├── package.json        # Project dependencies
└── README.md           # This file
```

## 📐 Conventions and Standards

### CSS

#### **BEM Methodology (Block Element Modifier)**

We use BEM methodology for CSS class naming:

```css
/* Block */
.card { }

/* Element */
.card__title { }
.card__image { }

/* Modifier */
.card--featured { }
.button--primary { }
```

#### **CSS Custom Properties (CSS Variables)**

All variables are defined in `src/styles/base/variables.css`:

```css
/* Colors */
--color-primary: #1A4D8F;
--color-text: #4D4D4D;

/* Spacing */
--spacing-sm: 0.625rem;
--spacing-md: 1.25rem;

/* Typography */
--font-primary: 'Instrument Sans', sans-serif;
--font-secondary: 'Clash Display', sans-serif;
```

#### **PostCSS Nesting**

The project uses PostCSS Nesting for better readability:

```css
.nav {
  &__list {
    display: flex;
  }

  &__item {
    position: relative;

    &--active {
      color: var(--color-primary);
    }
  }
}
```

#### **CSS Units**

- **`rem`** - for font-size, padding, margin, gap (scaling relative to root)
- **`em`** - for icon width/height (scaling relative to parent)
- **`px`** - only for border-width and very small values
- **`%`** - for responsive widths

### JavaScript

#### **ES6+ Modules**

```javascript
// Importing
import { Component } from './components/Component.js';

// Exporting
export default class MobileMenu { }
export { helper, utils };
```

#### **Class-based Components**

```javascript
class MobileMenu {
  constructor() {
    this.toggle = document.getElementById('mobile-toggle');
    this.bindEvents();
  }

  bindEvents() {
    this.toggle.addEventListener('click', () => this.toggleMenu());
  }
}
```

### HTML

#### **Semantic HTML5**

We use semantic HTML5 tags:

```html
<header>, <nav>, <main>, <section>, <article>, <footer>
```

#### **ARIA Attributes**

The project is fully accessible (a11y compliant) using ARIA:

```html
<button aria-expanded="false" aria-controls="menu">Menu</button>
<nav aria-label="Main navigation">
```

## 🛠️ Technologies

### Core
- **Vite** `7.1.7` - Build tool and dev server
- **PostCSS** - CSS preprocessing
- **PostCSS Nested** `7.0.2` - CSS nesting

### Libraries
- **Swiper.js** `12.0.3` - Slider/carousel for investments

### CSS Features
- CSS Custom Properties (CSS Variables)
- CSS Nesting (via PostCSS)
- Native CSS (no SASS/LESS preprocessors)

### Fonts
- **Instrument Sans** - Primary font (Regular, Medium, SemiBold)
- **Clash Display** - Headings font (Medium)
- **Inter** - Forms font (Regular)

### Image Formats
- **WebP** - preferred format (better compression)
- **PNG** - fallback

## 📝 Additional Information

### Path aliases (Vite)

Aliases are defined in `vite.config.js`:

```javascript
'@' -> 'src/'
'@assets' -> 'src/assets/'
'@styles' -> 'src/styles/'
'@js' -> 'src/js/'
```

Usage in code:
```javascript
import styles from '@styles/main.css';
import logo from '@assets/icons/logo.svg';
```

### Performance

- Lazy loading for images below the fold
- WebP format for smaller files
- Font display: swap for faster rendering
- Minification and compression in build

