# Portfolio, compiled to WebAssembly with Blood

This folder is the WebAssembly edition of Bikash Kunwar's portfolio. Every section of the page — nav, hero, skills, projects, approach, notes, contact and footer — is generated inside `portfolio.wasm` by a program written in Blood, then mounted into the static shell in `index.html`.

- Live: https://kunwarbikash-blood.vercel.app/
- Source: `blood/` on the `blood-wasm` branch of Archiso17/ODIN_PROJECT
- Built with Blood 0.0.22 for `wasm32-unknown-unknown` (`--emit cdylib`)

## How it works

| File | Role |
| --- | --- |
| `content.blood` | Portfolio copy as typed Blood data: nav items, stats, skills, projects, approach steps |
| `markup.blood` | Functions that emit each HTML section into a `std.bytes.Bytes` buffer |
| `page.blood` | `build_page()` composes the body; `@export("render")` copies the bytes into caller-owned memory |
| `index.html` | Static shell: head metadata, boot styles, loader JS, reveal + scroll-spy, and a canvas blood-cell field that drifts away from the pointer |
| `styles.css` | Hand-written stylesheet for the "Bloodwork" edition — bone paper, ink, blood red, live blood cells, lab-report specimen card |
| `portfolio.wasm` | Built artifact — about 55 KB (15 KB gzipped), zero imports, exports `memory`, `blood_alloc`, `blood_free` and `render` |

The loader calls `render(ptr, cap)` with a buffer from `blood_alloc`. The wasm builds the full body HTML there and returns the byte count, or `-1` when the buffer is too small (the loader doubles it and retries). JavaScript decodes the UTF-8 bytes and sets `#app.innerHTML`.

## The "Bloodwork" theme

Not a clone of blood-lang.org — the Blood idea turned into a lab report on bone paper:

- Warm paper ground (`#f2ede4`), ink, and blood red (`#d6112f`); Bricolage Grotesque display over Space Mono
- A live canvas field of blood cells drifting behind the page — move the pointer and they scatter
- "SPECIMEN / 001" card with blood type **B+**, Rh **WASM**, build **Blood 0.0.22**, a 55 KB size, and an animated EKG trace
- Rotating "WRITTEN IN BLOOD · COMPILED TO WASM" seal, dark result ticker, ink-grain overlay
- Lab-report details in the layout: case numbers on projects, `200+` stamped in red, red-highlighted stats, red callout panel
- Copy is intentionally short: the specimen card, ticker and EKG replace paragraphs of explanation

## Build and test

Requires Blood 0.0.22+ on `PATH` and LLVM's `wasm-ld` for the link step.

```powershell
cd blood
blood test
blood check
blood lint
blood build --target wasm32-unknown-unknown --emit cdylib --opt s -o portfolio.wasm
```

Or run `./build.ps1`, which runs all four in order.

## Preview locally

```powershell
python -m http.server 8793 --directory blood
# open http://127.0.0.1:8793/
```

## Deploy

A plain static folder, deployed to the separate Vercel project `kunwarbikash-blood`:

```powershell
vercel deploy blood --prod
```

No framework, no server code.
