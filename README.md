# YUVAAN 2026–27 — Digital Attendee Pass Generator

A modern, responsive, single-page pass generator for **YUVAAN 2026–27** (AIU's 40th Inter-University North Zone Youth Festival), hosted by **CGC University, Mohali**.

Everything runs **100% client-side in the browser** — uploaded photographs and personal details are never sent to a server or stored anywhere.

## Features

- **Ultra-simple workflow:** Enter Name → Enter Designation / Role → Upload Photo → Generate My Pass → Download High-Res PNG.
- **Drag-and-drop photo upload:** Supports JPG, PNG, and WebP (max 10 MB) with instant preview, replace, and remove actions.
- **Live proportional preview:** Updates in real time using the exact normalized percentage coordinates that drive the exported PNG.
- **Lossless Canvas PNG export:** Composites the pass at the template's full native resolution (`naturalWidth × naturalHeight`) — never a browser screenshot.
- **Overflow protection:** Automatically wraps and scales long names and designations so the layout never breaks.
- **Mobile, tablet & desktop responsive:** Two-column workspace on desktop, vertically stacked on smaller screens.

## How to Integrate the Final Designer Pass Template

The project is pre-configured with a replaceable structural template so you can drop in the graphic designer's final artwork without rebuilding the site:

1. **Replace the template image** at `public/templates/pass-template.png` (supports PNG, JPG, or SVG). If your file has a different name or format, update `templateUrl` in `src/config/passTemplate.ts`.
2. **Flip `isPlaceholderTemplate` to `false`** inside `src/config/passTemplate.ts`. This removes the subtle accent divider and the footer template-mode note.
3. **Adjust the slot coordinates** (`slots.photo`, `slots.name`, `slots.designation`) in `src/config/passTemplate.ts`. All values are percentages (`0–100`) relative to the template dimensions, so any resolution or aspect ratio works seamlessly.

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```
