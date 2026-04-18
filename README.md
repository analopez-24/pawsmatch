# PawsMatch 🐾

App de adopción de mascotas — **AI Native Dev Course · Challenge Lab Semana 1**

## Features
- Catálogo de mascotas con fotos dinámicas (Dog CEO API)
- Sistema de match/like con swipe (drag o botones)
- Filtros por tipo de mascota y ubicación (Guatemala)
- Prefetch buffer — zero latencia entre swipes
- Glassmorphism UI con Framer Motion animations
- Mobile-first, localizado en es-GT

## Tech Stack
React 19 · Vite 7 · Tailwind CSS v4 · TypeScript 5.9 · Framer Motion 12 · Lucide React

## Instalación
```bash
npm install
npm run dev
```

## Estructura
```
src/
├── components/
│   ├── PetCard.tsx        # Tarjeta swipeable con Framer Motion
│   ├── MatchesList.tsx    # Lista de matches
│   └── MatchToast.tsx     # Notificación de match
├── hooks/
│   └── usePetStack.ts     # Prefetch buffer (FIFO stack)
├── services/
│   └── petProvider.ts     # Dog CEO API + fallback
├── types/pet.ts
├── data/pets.ts           # 20 mascotas con tipo y ubicación
└── App.tsx
```
