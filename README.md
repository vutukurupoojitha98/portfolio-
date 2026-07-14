# Poojitha Vutukuru - Personal Portfolio Website

This is a premium, high-performance personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, cloned from the DevHQ portfolio design and custom-tailored with Poojitha Vutukuru's resume details.

## Features

- **3D Particle Background**: Realistic WebGL canvas particle system powered by Three.js with mouse-parallax interaction.
- **Custom Cursor Follower**: Dual custom cursor (dot and interactive lag ring) that expands on hover over links, buttons, and cards.
- **Rich Motion Animations**: GSAP-driven stagger reveals, entrance transitions, and scroll animations.
- **Responsive Timelines**: Fully responsive, scroll-linked timeline progression lines and dots for Work Experience.
- **3D Glass Card Tilts**: Mouse-tracking perspective shifts and Z-axis text depth effects for the About section glass cards.
- **Interactive Projects Showcase**: Cards featuring glowing cursor-tracking radial backgrounds.
- **Dynamic Skills Tabs**: Interactive filtering transitions for 35+ professional skills.
- **Paper-like Resume Viewer**: Beautiful, highly readable modal displaying the full resume layout alongside a download button for the original document.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Library**: React 19
- **Styling**: Tailwind CSS v4 (with custom `@theme` variables)
- **3D Rendering**: Three.js
- **Animations**: GSAP (ScrollTrigger) & Framer Motion
- **Language**: TypeScript

## Project Structure

```
/
├── public/
│   └── portfolio_assests/     # Original icons and images
│   └── Poojitha_Resume.docx   # Downloadable resume document
├── src/
│   ├── app/
│   │   ├── api/submit/        # Mock contact form POST API handler
│   │   ├── globals.css        # Tailwind & custom portfolio styles
│   │   ├── layout.tsx         # Page wrappers & metadata configuration
│   │   └── page.tsx           # Page coordinator rendering subcomponents
│   └── components/
│       ├── BackgroundCanvas.tsx # Three.js starfield background
│       ├── CustomCursor.tsx     # Custom mouse follower dot and ring
│       ├── Hero.tsx             # Typing header and entry buttons
│       ├── About.tsx            # Tilt glass card with summary text
│       ├── ExperienceTimeline.tsx # Scroll-progressive experience list
│       ├── ProjectsGrid.tsx     # Accomplishments cards with inner glow
│       ├── SkillsGrid.tsx       # Filterable skills cards with hover wave
│       ├── CertificationsGrid.tsx # APEC Full Stack certificate showcase
│       ├── Profiles.tsx         # Circular monogram avatar & networks grid
│       ├── ContactForm.tsx      # Neon border form with status feedbacks
│       ├── Footer.tsx           # Nav links, socials, & back-to-top button
│       └── ResumeModal.tsx      # Modal containing scrollable paper resume
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm (v9+)

### Installation

1. Install the required dependencies:
   ```bash
   npm install
   ```

2. Start the development server locally:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

### Build and Deploy

To create an optimized production build:
```bash
npm run build
```

To run the built production bundle locally:
```bash
npm run start
```
# poojitha
# poojitha
