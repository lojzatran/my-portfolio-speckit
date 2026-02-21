# Quickstart: CV Portfolio

## Prerequisites

- Node.js (v18+)
- npm

## Setup & Local Development

1. **Initial Project Setup**:

```bash
npx -y create-vite-app@latest ./ --template preact-ts
npm install
npm install gsap
```

2. **Run Development Server**:

```bash
npm run dev
```

3. **Verify Implementation**:

- Check responsiveness in browser dev tools.
- Verify GSAP animations trigger on scroll.

## Deployment to GitHub Pages

1. Build the project:

```bash
npm run build
```

2. Deploy via GitHub MCP server or push to `gh-pages` branch.

## Sitemaps (Mermaid)

```mermaid
graph TD
    Home[Portfolio Home] --> Hero[Hero Section with Avatar]
    Home --> About[About Me]
    Home --> Experience[Work Experience Timeline]
    Home --> Education[Education History]
    Home --> Skills[Skills Grid]
    Home --> Projects[Work Projects]
    Home --> Contact[Contact & Downloads]
```
