# Loofable Games / Jellytown website — V1.7 frontend update

22 December 2026 | Local update only — nothing has been published.

This is a self-contained replacement patch for the V1.5 frontend plus V1.6 video refresh, not a standalone Vite project. It includes all 87 approved V1.7 web media files (including all 20 MP4s) and the five updated frontend files. No separate marketing downloads are required.

## Installation

1. Stop Vite (Ctrl+C). Back up your frontend and any uncommitted changes. If you have made newer local changes to the five source files, merge the relevant V1.7 changes rather than overwriting them. 
2. Move your existing `public/jellytown` directory to a backup location **outside** the frontend's public directory. Do not mix the old folder with the new one; many stale assets use the same name.
3. Extract this ZIP into a temporary directory. Copy its `public/jellytown` directory into your frontend's `public` directory and the five files in its `src` directory into the frontend's `src` directory. Do not copy the review files into public.
4. From the existing frontend project root run `npm run dev`. Open http://localhost:5173/games?site=international (or the port Vite prints). If a prior version is cached, use Ctrl+F5.
5. Check Games, Jellytown Overview, Demos, Media, Characters, and Development. The Graveyard teaser should last 44.3 seconds, gameplay showcase 76.1 seconds and the sketchbook video 29.2 seconds.
6. Before deployment, run `npm run build` and `node seo/verify.mjs` locally. Keep the demo status Coming soon until the builds are approved for release. No changes were made to hosting or release downloads.

## What changed

- New distinct project card, full-game illustrated introduction hero, and Graveyard Demo gameplay hero. Desktop/mobile art and the approved title logo are used responsively.
- Genuine V2.16.12 gameplay captures, matching video posters, gameplay showcase, sketchbook, fog, weather, Silas, pickups, memorials, light and current character art. Studio identity media is explicitly separate from gameplay.
- Correct media captions and alternative text; all media URLs include a V1.7 cache revision.
- Existing route structure and navigation retained. Better access to the demo, media, galleries and development pages.
- Current model render studies are marked as non-gameplay, not fabricated historical development stages.
- Planned features remain explicitly in development; unapproved feature images were omitted. The two demo preview feature cards explicitly identify their source.
- English game pages and existing international/German domain behavior retained. Game footage is English.
- Updated social sharing metadata. Non-game site content and existing approved release status are preserved.

## Checks

All five original transfer parts and the reconstructed archive were verified against their SHA-256 checksums. Every approved media file matched the asset manifest byte-for-byte; all images decoded, and all 20 videos decoded in full with FFmpeg. The production build and SEO verification passed. A local Chromium test covered 16 game routes each at 1440px and 390px, gallery navigation, demo status, media references, and short playback for all 20 videos. No test errors. Vite reports a non-blocking large-bundle warning. The site was not tested on the user's actual Windows PC or published.

See review/Asset_Manifest.csv for the approved inventory, review/Browser_Results.json for test coverage, review/Missing_Assets.md for deliberate exclusions, and review/Replacement_Map.csv for the marketing replacement map. Private machine paths have been removed from the packaged asset inventory. Keep any historical source files privately.
