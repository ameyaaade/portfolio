# Ameya Portfolio — Structured Version

This is your original portfolio split into a cleaner multi-file structure.

## Run locally

### Option 1
```bash
python3 -m http.server 8000
```

Then open:
```bash
http://localhost:8000
```

## Structure

```bash
ameya-portfolio-full-structured/
├── index.html
├── assets/
│   ├── css/
│   │   ├── reset.css
│   │   ├── variables.css
│   │   ├── main.css
│   │   ├── responsive.css
│   │   └── sections/
│   │       ├── navbar.css
│   │       ├── hero.css
│   │       ├── about.css
│   │       ├── skills.css
│   │       ├── experience.css
│   │       ├── education.css
│   │       ├── contact.css
│   │       └── footer.css
│   ├── js/
│   │   ├── main.js
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   ├── resizeRenderer.js
│   │   │   ├── softLights.js
│   │   │   └── materials.js
│   │   └── animations/
│   │       ├── heroScene.js
│   │       ├── aboutScene.js
│   │       ├── skillsScene.js
│   │       ├── contactScene.js
│   │       └── scrollReveal.js
```

## Note
Three.js is loaded from CDN in `index.html`.
