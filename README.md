# Graphics Lab

Computer Graphics Independent Study - Template Project

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Project Structure

```
src/
├── main.ts          # Entry point, render loop
├── styles.css       # UI styling
├── core/            # Engine modules
│   ├── input.ts     # Keyboard/mouse handling
│   └── ui.ts        # HTML controls
├── shaders/         # GLSL shader files (.vert, .frag)
├── types/           # TypeScript type definitions
└── utils/           # Math, colors, helpers

public/
└── textures/        # Image assets
```

## Commands

- `npm run dev` — Start development server with hot reload
- `npm run build` — Build for production
- `npm run lint` — Check for linting errors
- `npm run lint:fix` — Auto-fix linting errors
- `npm run format` — Format code with Prettier

## Controls

- **Arrow keys** or **WASD** — Move the shape
- **Speed slider** — Adjust movement speed
- **Color picker** — Change shape color
- **Reset button** — Return to center

## Importing Shaders

When you start writing WebGL, import GLSL files like this:

```typescript
import vertexSource from '@shaders/basic.vert?raw';
import fragmentSource from '@shaders/basic.frag?raw';
```

The `?raw` suffix tells Vite to import as a string.

## Path Aliases

- `@/*` → `src/*`
- `@core/*` → `src/core/*`
- `@utils/*` → `src/utils/*`
- `@shaders/*` → `src/shaders/*`
# graphics-template
