# Conflux todo

A futuristic, 3D-enhanced todo application built with Next.js 15 and Tailwind CSS.

## Features

- **3D Neumorphic Design**: Glass-morphismcards, 3D shadows, and depth effects
- **Priority System**: Low / Medium / High priority badges with colored glow
- **Sound Effects**: Web Audio API-generated cyberpunk UI sounds on interaction
- **Local Storage**: All data persists automatically in browser localStorage
- **Mobile-First**: Fully responsive, optimized for touch
- **Smooth Animations**: Framer Motion-powered transitions and hover effects
- **Dark Theme Only**: Deep void-inspired color palette with plasma accents

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS 3.4 with custom design system
- **Animation**: Framer Motion
- Icons**: Lucide React
- **Audio**: Web Audio API (no external assets)
- **Language**: TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Sound Credits

All sounds are procedurally generated using the Web Audio API — no audio files required.

## Project Structure

```
conflux-todo/
├── src/
│   ├── app/
│   │   ├── page.tsx       # Main UI
│   │   ├── layout.tsx     # Root layout with ambient effects
│   │   ├── globals.css    # Tailwind & custom CSS
│   │   └── loading.tsx    # Loading screen
│   ├── components/
│   │   ├── PriorityBadge.tsx
│   │   └── SoundProvider.tsx
│   └── lib/
│       ├── sound.ts       # Sound engine (Web Audio)
│       ├── storage.ts     # localStorage wrapper
│       └── utils.ts       # Utilities (cn)
├── package.json
├── tailwind.config.js
└── next.config.js
```

## License

MIT — Built for The Conflux ecosystem.
