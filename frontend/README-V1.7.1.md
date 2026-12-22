# Jellytown website V1.7.1 — layout & video hotfix

Apply **after** installing Loofable Frontend Update V1.7. This is a targeted patch, not a standalone Vite project.

1. Stop Vite and back up your current frontend (including any local edits).
2. Extract this ZIP. Copy the contents of its src/ and public/ folders into the corresponding folders in your existing frontend, replacing matching files. Do **not** delete the existing public/jellytown folder; all other V1.7 assets are still needed.
3. Run npm run dev; Ctrl+F5 in the browser. Confirm /games/jellytown/graveyard, /games/jellytown/gameplay and /games/jellytown/cottage on the international domain.
4. Run npm run build and node seo/verify.mjs. Deploy the production build only when satisfied. This patch does not change release status, routes, or hosting.

## Changes
- Fix the hero's desktop content sizing (the original max-width counted the large screen left gutter against the copy width); allow balanced wrapping at complete words, not broken letters. Keep the text readable at narrow and ultrawide viewport widths.
- Cottage page: remove the standalone 6.3-second wall-walking clip from public display; keep the rain exterior clip and pair it with an authentic gameplay still from the entrance at 35.4 seconds in the original gameplay showcase. Old clip and still remain in the asset folder but are not rendered by the page.
- Trailer and clean trailer: replace the old interior section between 29.100 and 31.833 seconds with the current-build dusk-to-night gameplay sequence. Adjacent cottage exterior and original end cards remain. Both videos stay 44.3 seconds.
- Gameplay showcase: replace 34.833–41.567 seconds with the genuine rainy cottage exterior and a brief original indoor approach before wall contact. Showcase stays 76.133 seconds. New video files use a new cache revision, while other assets retain the previous revision.
- The original AAC audio packets in the three longer videos are identical by SHA-256; original music, arrangement and audio timing were intentionally preserved. Existing mixed-in environmental/footstep sounds were not remixed separately. All three are H.264 1920x1080 30 fps. There is no newly recorded cottage walkthrough; the changes use footage already approved in the V2.16.12 package.
- All other website content and branding is unchanged.

## Tested
- 13 viewport widths from 320 to 3440 pixels: each word of the Graveyard heading is fully inside its text area and on one line per word; no horizontal overflow.
- Cottage page at desktop and mobile: exterior video and new still load, no old standalone video element.
- Three modified videos: same original frame counts, lengths and audio packet hashes, full FFmpeg decode and browser playback. Showcase AAC container duration rounding differs by under 0.001 seconds, with identical packets.
- Production build and SEO verification pass; existing bundle-size warning remains non-blocking.
- No live deployment or Windows-PC-specific verification performed.
