Website V1.5 — 22 December 2026

This revision is based on the latest supplied PreviewSite.zip. The updated
Jellytown media in that archive has been preserved byte for byte. The full-game
overview and development articles have been rewritten; Silas works at night and
rests in the day. Marmalwick and Marmalwood are used without revealing hidden
story details. The Graveyard Demo remains Coming soon.

The international site is English only. Old German Games links redirect to
the English site. The German business website remains separate and can be
opened via the global footer's German business website (.de) link.

For the full PreviewSite: extract into a separate folder, run npm ci once,
then npm run dev -- --port 4190. Open
http://localhost:4190/games?site=international

For the frontend update: back up the existing frontend, then extract the zip
into its root (the folder containing package.json). The patch includes the
updated source files, SEO scripts, sitemaps and all supplied Jellytown web
assets. Run npm run build to regenerate dist; node seo/verify.mjs verifies
the SEO output. Do not mix the existing dist directory with a fresh build.

The source is ready for local review. Nothing has been deployed. The archive
does not contain individual standalone soundtrack audio files, so the music
page uses the existing teaser video rather than pretending to offer full
track playback.
