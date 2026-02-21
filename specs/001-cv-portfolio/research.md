# Research: CV Portfolio Website

## Decision 1: UI Framework - Preact

- **Decision**: Use **Preact** as the UI framework via the Vite `preact-ts` template.
- **Rationale**: Preact provides a similar API to React but with a much smaller footprint, making it ideal for a static CV site where load time is critical. It aligns with the "Static-First" and "Mobile-First" principles for performance.
- **Alternatives Considered**:
  - **Vanilla JS**: Rejected because componentizing the CV sections (History, Skills, Education) is cleaner and more maintainable with a framework.
  - **Next.js**: Rejected because it's overkill for a simple static CV and adds unnecessary complexity for GitHub Pages deployment (unless strictly using static export).

## Decision 2: Animation Library - GSAP

- **Decision**: Use **GSAP** (GreenSock Animation Platform) for all reveal animations and micro-interactions.
- **Rationale**: GSAP is the industry standard for high-performance, complex web animations. It easily handles "Scroll-Trigger" animations which are required for the "Slide-up & Fade-in" reveal of CV sections. It directly addresses the "Production-Grade Aesthetics" requirement.
- **Alternatives Considered**:
  - **Framer Motion**: Great for React/Preact, but GSAP is more versatile for pure DOM manipulation and often performs better for non-React-specific orchestration.
  - **CSS Transitions**: Rejected for complex scroll-triggered entrance animations as GSAP provides more control and cleaner logic.

## Decision 3: Styling - Vanilla CSS + CSS Variables

- **Decision**: Use **Vanilla CSS** with a robust set of CSS Variables (Design Tokens) in a global `theme.css`.
- **Rationale**: Aligns with the project's goal of "maximum flexibility and control" and follows the "Frontend Aesthetics" guidelines. Avoids the "AI-generic" look of Tailwind while ensuring a cohesive color palette.
- **Alternatives Considered**:
  - **Tailwind CSS**: Rejected to ensure a more unique, non-standard layout and deeper control over typography, as per the constitution's "Production-Grade Aesthetics" rule.

## Decision 4: Deployment - GitHub Pages via GitHub Actions

- **Decision**: Deploy to **GitHub Pages** using a custom GitHub Action that builds the Vite project and pushes to the `gh-pages` branch.
- **Rationale**: Standard, free, and reliable for static portfolios. Meets the "CI/CD & Deployment Simplicity" requirement.
