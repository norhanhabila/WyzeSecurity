# Wyze Security Bundle Builder

This is a custom interactive security bundle builder web application built with React, Vite, TypeScript, and CSS Modules.

## How to Build and Run the App

### Running Locally
To start the local development server with hot-reloading:
```bash
npm run dev
```
The application will run by default at `http://localhost:5173/`.

### Building for Production
To compile and bundle the static client environment files for production:
```bash
npm run build
```
The output files will be generated inside the `dist/` directory.

## Decisions & Tradeoffs
1. **SVG Modularization**: We split the monolithic `SVG.tsx` file containing all the icons (including large base64 inline graphic path graphics) into separate, single-responsibility `.tsx` components in the `src/assets/svg/` folder. This keeps the workspace extremely clean, readable, and prevents large binary blobs from cluttering core UI files.
2. **CSS Modules**: All styling was extracted into separate `*.module.css` modules. The only inline style left is the dynamic background color in `VariantSelector.tsx` because hex codes are evaluated at runtime from dynamic product data.
3. **TypeScript**: Clean compiler interfaces and types are implemented for context and components.

## Unfinished / Omissions
- **Steppers on Plans**: By design, plans (such as Cam Plus Unlimited) do not show steppers in the checkout panel or cards, since they are single subscriptions.
- **Dynamic Figma Screenshot Capture**: The browser test verification runner on Windows has local chrome sandboxing limitations (as the Puppeteer sandbox is optimized for Linux environment runtimes), so browser-based layout tests were verified via manual developer local server preview.
