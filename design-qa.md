# Portfolio design QA

**Independent build · final result: passed**

Compared the rendered public demo with the custom build on desktop and phone. Checked the metallic heading, particle portrait, mobile navigation, bio panel, technology ribbons, accordions, alternating project rows, rotating shelf, playable section, and contact layout.

## Verification

- Chromium fixtures loaded the actual HTML, CSS, JavaScript, typeface and visual assets without external network access.
- Checked 1280 × 720, 1440 × 900, 1024 × 768, 768 × 1024, 390 × 844 and 320 × 568. No horizontal page overflow detected.
- Exercised the name intro, cursor displacement, accordion, 21-entry search, no-result state, Escape dismissal, shelf navigation, game start and pause, reduced motion, and mobile menu.
- Verified the self-contained export with the same offline test harness. No uncaught script errors.

## Scope

The local preview browser could not connect to the development server. Tests ran in an isolated Chromium renderer. Public hosting and live third-party link availability were not tested. The animated mosaic uses a cropped portrait based on the supplied outdoor photograph. The shelf shows project animations and GitHub links. The game uses an original Ship Code headline. Contact links use the developer's published details.
