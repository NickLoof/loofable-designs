// Populate only after the release, requirements and credits are approved together.
type Localized = {en:string; de:string}
type WindowsRelease = {
  approved:true
  version:string
  size:string
  href:string
  installation:Localized
  requirements:Localized
  creditsHref:string
}
type Chapter = {
  hero:string
  mobileHero:string
  film:string
  poster:string
  windows?:WindowsRelease
}
export const chapters:Record<string, Chapter> = {
  graveyard:{hero:'graveyard_demo_hero',mobileHero:'graveyard_demo_hero_mobile',film:'trailer',poster:'trailer_poster',windows:{approved:true,version:'V2.16.16 R16',size:'546 MB',href:'https://loofablegames.itch.io/the-secrets-of-jellytown-graveyard-demo',installation:{en:'Download the ZIP from itch.io, extract all files and launch the game executable. Keep the extracted files together.',de:'Lade die ZIP-Datei von itch.io herunter, entpacke alle Dateien und starte die EXE-Datei.'},requirements:{en:'Windows x86-64. Minimum and recommended hardware specifications have not yet been confirmed.',de:'Windows x86-64. Minimale und empfohlene Hardwareanforderungen sind noch nicht bestätigt.'},creditsHref:'/jellytown/credits/CREDITS.md'}}
}
export const statusText=(chapter:Chapter,de=false)=>chapter.windows?.approved
  ? (de?'Verfügbar':'Available')
  : (de?'Demnächst verfügbar':'Coming soon')

// All slots are explicitly verified in Dotty's V1.7 media package.
export const galleries={
  overview:['story06','story07','story08','story09'],
  graveyard:["gallery/01_cottage_rain", "gallery/02_exploring_and_jumping", "gallery/03_meet_silas", "gallery/04_cottage_interior", "gallery/05_ordinary_memorial", "gallery/06_sketchbook_character", "gallery/07_foraging", "gallery/08_underground_corridor", "gallery/09_sketchbook_backpack", "gallery/10_silas_digging", "gallery/11_pete_backflip"],
  gameplay:['pickup2','collection','book6','pack','quest_objectives','calendar_detail','controller_cursor_detail']
}
export function media(file:string){
  if(file==='studio.mp4') return '/jellytown/studio.mp4?v=celesta-d2r2'
  const revision = ['trailer.mp4','trailer_clean.mp4','gameplay_showcase.mp4'].includes(file) ? 'r16' : 'r16'
  return '/jellytown/'+file+'?v='+revision
}
