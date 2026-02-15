### GitHub Copilot Prompt (Use As-Is)

You are a senior front-end engineer and UI/UX designer.

Design and generate a **complete, production-ready, static portfolio website** with a **minimal, visually-high, modern aesthetic**.

**Constraints & Stack**

* Pure HTML5, CSS3, Bootstrap 5
* Vanilla JavaScript only (no frameworks)
* Fully responsive (mobile-first)
* Smooth, tasteful animations (CSS + JS, no heavy libraries)
* Clean, semantic, readable code

**Design Direction**

* Minimalist, professional, high-contrast
* Neutral palette (dark gray / off-white / subtle accent)
* Generous whitespace
* Modern typography
* Subtle micro-interactions (hover, scroll-in, transitions)
* No flashy or gimmicky effects

**Pages & Structure**
Generate all files and folders:

```
/
├─ index.html        (Home)
├─ about.html        (About)
├─ projects.html     (Projects / Portfolio)
├─ blog/
│   ├─ index.html    (Writing list)
│   └─ post.html     (Reusable blog template)
├─ assets/
│   ├─ css/style.css
│   ├─ js/main.js
│   └─ images/
```

**Home Page**

* Full-screen hero section
* Name, role (Software Engineer / Digital Transformation)
* Short professional summary
* Primary CTA: “View Projects”
* Animated scroll indicator

**Projects Page**

* Grid of project cards
* Each card: title, short description, tech stack, GitHub link
* Hover animation and focus states
* Layout that scales cleanly across screen sizes

**Blog / Writings**

* Minimal reading-focused layout
* Clean typography
* No sidebar clutter
* Blog index listing posts
* Single reusable blog post template

**Animations**

* Scroll-in animations (IntersectionObserver)
* Smooth page transitions where appropriate
* Subtle hover and focus animations
* Respect prefers-reduced-motion

**Navbar & Footer**

* Sticky navbar with smooth scroll
* Collapses cleanly on mobile
* Footer with GitHub, LinkedIn, email

**Code Quality**

* DRY structure
* Comments explaining layout and animation logic
* Easy for later customization

Generate the full initial version of the website with placeholder content where needed.
The output should prioritize **structure, design quality, animations, and responsiveness** over real content.