@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #000000;
  --foreground: #ffffff;
  --muted: #777786;
  --card: rgba(18, 18, 24, 0.72);
  --line: rgba(255, 255, 255, 0.1);
  --cyan: #00ccff;
  --lime: #32cd32;
  --orange: #ff8800;
  --pink: #ff3aa7;
  --gold: #f7c52f;
}

* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
html { background: #000; color: #fff; overscroll-behavior: none; }
body {
  margin: 0;
  background: #000;
  color: #fff;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
  overflow-x: hidden;
}
button, input, textarea { font: inherit; }
button { border: 0; cursor: pointer; }

@layer components {
  .app-shell {
    min-height: 100dvh;
    background:
      radial-gradient(circle at 20% 5%, rgba(0, 204, 255, .09), transparent 28%),
      radial-gradient(circle at 90% 2%, rgba(255, 136, 0, .08), transparent 24%),
      #000;
  }
  .screen {
    max-width: 460px;
    min-height: 100dvh;
    margin: 0 auto;
    background: #000;
    border-left: 1px solid rgba(255,255,255,.04);
    border-right: 1px solid rgba(255,255,255,.04);
    position: relative;
  }
  .glass-card {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 28px;
    box-shadow: inset 0 1px 0 rgba(255,255,255,.05), 0 22px 80px rgba(0,0,0,.5);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }
  .section-title {
    color: rgba(255,255,255,.42);
    font-size: 12px;
    font-weight: 900;
    letter-spacing: .18em;
    text-transform: uppercase;
  }
  .tiny-label {
    color: rgba(255,255,255,.42);
    font-size: 11px;
    font-weight: 900;
    letter-spacing: .16em;
    text-transform: uppercase;
  }
  .input-dark {
    width: 100%;
    background: rgba(255,255,255,.045);
    border: 1px solid rgba(255,255,255,.09);
    color: white;
    border-radius: 18px;
    padding: 14px 16px;
    outline: none;
  }
  .input-dark:focus { border-color: rgba(0,204,255,.55); box-shadow: 0 0 0 3px rgba(0,204,255,.08); }
  .safe-bottom { padding-bottom: calc(108px + env(safe-area-inset-bottom)); }
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
}
