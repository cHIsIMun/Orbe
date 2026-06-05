# orbe

🇺🇸 English | 🇧🇷 [Português](README.md)

> Embeddable interactive educational widgets (starting with flashcards) you can drop into any site, LMS, or blog via iframe.

## Overview

**Orbe** is a platform of **embeddable educational widgets**. Its current focus is interactive flashcards with a 3D flip, progress tracking, and per-topic reports, all packaged so they can be embedded anywhere through an iframe.

## Features

- **Flashcards widget** — 3D flip, progress tracking, topic reports.
- **iframe embedding** with multiple data-passing methods: Base64 (recommended cross-domain), postMessage (large data), or direct JSON/URL.
- Customizable: title, theme (light/dark/auto), shuffle.
- **IframeBuilder** to generate embed code, plus a data ConverterPage.
- GitHub Pages support with SPA `404.html` fallback.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Radix UI · React Router 7 · Framer Motion · lucide-react.

## Running

```bash
npm install
npm run dev          # http://localhost:5173
npm run build
npm run build:pages  # GitHub Pages build with 404.html
```

## Project status

Active and well-structured.

> 🇧🇷 Documentação completa em português em [README.md](README.md).

## License

This project does not yet declare a license. Until one is added, all rights are reserved by the author.
