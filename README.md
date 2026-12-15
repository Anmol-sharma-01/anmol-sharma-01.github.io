# Anmol Sharma — Cybersecurity portfolio

A static React portfolio using TypeScript, Vinext and Motion. Six case studies have direct links under #project/. The homepage includes filters, dark and light modes, seasonal backgrounds with falling leaves, snow, blossoms or summer sunlight and an interactive synthetic fingerprint. Use Ctrl+K or Cmd+K to search. The appearance menu pauses motion. System reduced-motion preferences are respected.

## Development

Use Node 22 LTS. Run npm ci, then npm run dev. For production run npx tsc --noEmit, npm run build and npm run verify:pages. Output is in dist/client.

- app/content.ts contains profile, experience, education and skills.
- app/cases.ts contains research descriptions and links. app/portfolio-sections.tsx and app/lab.tsx contain the interactive studies. Simulations use local fictional data. No internal eSentire records are included.
- public/research contains the portfolio résumé, a standalone phishing case brief, a student-ID-redacted research report, presentation, cloud paper and five lab screenshots.
- scripts/ridges.mjs and scripts/share.mjs generate the artwork using Sharp. The artwork is synthetic and contains no real fingerprints.
- The visual direction draws inspiration from React Bits interactive particle effects (https://github.com/DavidHDev/react-bits). Motion (https://github.com/motiondivision/motion) powers the spring and layout transitions. Geist is locally hosted under its included license.
- For deployment on a new domain, update the metadata base in app/layout.tsx and the expected canonical URL in scripts/verify-pages.mjs.

Prior component licenses are included in LICENSES and THIRD_PARTY_NOTICES.md.
