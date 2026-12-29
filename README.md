# kunwarbikash.com.np

Personal site for **Bikash Kunwar** — systems administrator and DevOps engineer, Kathmandu.

Static HTML and hand-written CSS. No framework, no build step, no tracking.
Served by GitHub Pages, fronted by Cloudflare at <https://kunwarbikash.com.np>.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site — hero, about, skills, projects, approach, notes, contact |
| `styles.css` | All styling: dark theme, layout, responsive rules, scroll-reveal |
| `.nojekyll` | Skip Jekyll processing on GitHub Pages |

## Local preview

```powershell
python -m http.server 8000
# then open http://127.0.0.1:8000/
```

Or just open `index.html` in a browser.

## Editing

- Content lives inline in `index.html` — no templates or build output to regenerate.
- Colours and spacing are CSS custom properties at the top of `styles.css`.

## Deploy

Push to `main`. GitHub Pages publishes the repository root.

## WebAssembly edition (Blood)

The `blood-wasm` branch adds `blood/` — the same portfolio rendered inside WebAssembly by Blood 0.0.22 and redesigned as a "Bloodwork" lab report: bone paper, ink, blood red, live blood cells behind the page, and a B+ specimen card with an EKG trace. The wasm module generates the page markup and the static shell mounts it. Live at <https://kunwarbikash-blood.vercel.app/>; details in [`blood/README.md`](blood/README.md).
