import sharp from 'sharp';
const background = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="g" cx=".76" cy=".5" r=".56"><stop stop-color="#24224c"/><stop offset="1" stop-color="#080a12"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/><g font-family="Inter,Arial,sans-serif"><text x="75" y="307" fill="#fafafa" font-weight="bold" letter-spacing="-4" font-size="76">Anmol Sharma<tspan fill="#9682ff">.</tspan></text><text x="78" y="378" fill="#91bcff" letter-spacing="-1" font-size="39">Cybersecurity Researcher</text><text x="79" y="457" fill="#c4c3d3" font-size="23">AI security   /   Digital forensics   /   Privacy</text></g></svg>`,
);
await sharp(background)
  .composite([
    {
      input: await sharp('public/images/ridges.webp').resize(635).toBuffer(),
      top: 35,
      left: 594,
    },
    {
      input: await sharp('public/favicon.svg').resize(62).png().toBuffer(),
      top: 122,
      left: 75,
    },
  ])
  .jpeg({ quality: 91 })
  .toFile('public/images/social.jpg');
