# Loofable Games frontend update

Back up the frontend and compare any recent edits with the original SHA256 values below. Merge src and public into the Vite frontend. No dependencies added. Run npm run build then npm run preview. Visit /games?site=international or /games?site=german on localhost. Both languages use /games/jellytown. Keep the existing SPA fallback for deep links. Deploy only the reviewed dist output.

In src/Jellytown.tsx set demo to { windows: 'YOUR_DOWNLOAD_URL', browser: 'YOUR_PLAY_URL' } when ready. Either URL alone works. Edit ContactLinks to add confirmed social accounts.

Original frontend files

f37d1be9041546330798081a473b5e119d3a78929e66822f6fdeba58d2a9c3a4  src/App.tsx
581677b5c8b4f7185db471a304b9bd87c1d4b2b165c850584f39b548b59c8d3e  src/Navbar.tsx
116627c11f6f259077e9ab75a1bdd70c5c9ab543afd5a812d58bb060ae6df717  src/Seo.tsx
821df106336ccfdb8816242d9eb8bc64a269cf1510ba9bfbf5dfd2607f7d9aff  src/international/InternationalApp.tsx