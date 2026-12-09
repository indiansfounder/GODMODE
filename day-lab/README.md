# Day Lab

Skeuomorphic focus timer console with desktop pets, AI reviews and thermal receipts.

## Structure

```
day-lab/
├── apps/
│   └── desktop/                 Electron shell (main, preload, renderer)
│       ├── src/main/            window creation, IPC (overlay window lands in Phase 3)
│       ├── src/preload/         typed bridge exposed as window.daylab
│       └── src/renderer/        React app (the console)
├── packages/
│   └── console-ui/              shared design system, reused by the mobile shell later
│       ├── src/styles/console.css   tokens, materials, hardware components
│       ├── src/components/          Chassis, Panel, Screen, SegmentDisplay, ToggleSwitch, PushButton, Knob, Led, Grille
│       └── src/fonts/               DSEG7 (OFL)
└── tsconfig.base.json
```

Planned: `apps/mobile` (Capacitor, same renderer, pets stay in app), `packages/core` (timer and session logic), `supabase/` (schema and edge functions).

## Run

```bash
npm install
npm run dev        # Electron window
npm run dev:web    # same UI in a browser tab, fastest for styling
npm run build
npm run typecheck
```

## Design rules

* Light always comes from the top left.
* Use tokens (`bg-putty-200`, `text-phosphor`, `font-seg`) and materials (`material-putty`, `material-brushed`, `material-chrome`), never raw hex in components.
* Characters are original designs. Do not use or imitate third party IP.
