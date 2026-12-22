# Loofable Games preview revision

This patch is for the frontend after the first Games update. Review locally in the separate PreviewSite folder, using npm.cmd run preview -- --host 127.0.0.1 --port 4182. Open /games?site=international or /games?site=german. No deployment has taken place.

For a later integration, back up the frontend and compare the files below. Merge only the listed src files, preserving any subsequent edits. Move the previous public/jellytown directory outside public before copying this revision's public/jellytown. Merging media folders would leave old soundtrack URLs exposed. Run npm.cmd run build and verify the resulting dist/jellytown contains no MP3 files. Preserve the existing SPA fallback for deep links. Do not upload source folders or this README.

Projects and chapters are in src/Jellytown.tsx. Add a chapter with a unique route, images, footage, screenshot labels and matching localised article content, plus metadata in Seo.tsx. Set chapters.graveyard.windows only after approval with href, version and size. Check final package format, requirements, licences, third-party notices and music permissions before release. The support link uses the existing support mailbox.

SHA256 of installed frontend files at preview time

542f714aed8334f8e7845e6c288d6abe248a3ae819a245392a3f7b408f05eaac  src/App.tsx
b387a925e6149a32d3a6d670466b07d9c055a9e5b1deb722e65ec6436925f21b  src/Jellytown.css
a69a70197bb19eb08543dd6d3e5a3d218ba6159ceddefd51d3d7234a59778705  src/Jellytown.tsx
aaa3cee23b57cc3e70de037d4592fe6e9564806d49e4a5b23fac9f6b3c756333  src/Navbar.tsx
0f958e2a8116a4adbee2fb3e20d98c866091778e1558358c992c2f840c848390  src/Seo.tsx
da258a5122c44a70f0eeb2cd1c37f8ef541224beeb5bc627d8cedc34edc2e832  src/international/InternationalApp.tsx