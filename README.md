# Anmol Sharma — Cybersecurity portfolio

A static React portfolio using TypeScript, Vinext and Motion. Six case studies have direct links under #project/. The homepage includes project filters, light and dark themes, and an interactive synthetic fingerprint. The terminal opens with Ctrl+K or Cmd+K and includes project search and navigation commands. The pause button and system reduced-motion preference disable motion.

## Development

Use Node 22 LTS. Run npm ci, then npm run dev. For production run npx tsc --noEmit, npm run build and npm run verify:pages. Output is in dist/client.

- app/content.ts contains profile, experience, education and skills.
- app/cases.ts contains research descriptions and links. app/portfolio-sections.tsx and app/lab.tsx contain the interactive studies. Simulations use local fictional data. No internal eSentire records are included.
- public/research contains the portfolio résumé, a standalone phishing case brief, a student-ID-redacted research report, presentation, cloud paper and five lab screenshots.
- scripts/ridges.mjs and scripts/share.mjs generate the artwork using Sharp. The artwork is synthetic and contains no real fingerprints.
- The visual direction draws inspiration from React Bits spotlight and text components (https://github.com/DavidHDev/react-bits). Motion (https://github.com/motiondivision/motion) powers the scroll and layout transitions. Geist is locally hosted under its included license.
- For deployment on a new domain, update the metadata base in app/layout.tsx and the expected canonical URL in scripts/verify-pages.mjs.

Prior component licenses are included in LICENSES and THIRD_PARTY_NOTICES.md.
