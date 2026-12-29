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
| `index.html` | Static shell: head metadata, loader CSS, small JS loader, plus the same reveal and scroll-spy behaviour as the main site |
| `styles.css` | Hand-written stylesheet in the Blood language's visual style: near-black ground, blood red, condensed display type, monospace copy, ink grain |
| `portfolio.wasm` | Built artifact — about 60 KB (17 KB gzipped), zero imports, exports `memory`, `blood_alloc`, `blood_free` and `render` |

The loader calls `render(ptr, cap)` with a buffer from `blood_alloc`. The wasm builds the full body HTML there and returns the byte count, or `-1` when the buffer is too small (the loader doubles it and retries). JavaScript decodes the UTF-8 bytes and sets `#app.innerHTML`.

The theme is a Blood-inspired redesign — `#090909` ground, `#ff4258` accent, Anton display type over IBM Plex Mono, a blood-drop brand mark, and an ink-grain overlay. The terminal card and footer note are the only copy changes from the main site: the terminal ends with the `blood build` command that made this page, and the footer says it was rendered by WebAssembly in Blood.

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
