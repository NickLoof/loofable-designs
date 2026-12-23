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
  graveyard:{hero:'graveyard_demo_hero',mobileHero:'graveyard_demo_hero_mobile',film:'trailer',poster:'trailer_poster'}
}
export const statusText=(chapter:Chapter,de=false)=>chapter.windows?.approved
  ? (de?'Verfügbar':'Available')
  : (de?'Demnächst verfügbar':'Coming soon')

// All slots are explicitly verified in Dotty's V1.7 media package.
export const galleries={
  overview:['story06','story07','story08','story09'],
  graveyard:['play040','flower','play066','fog_gameplay6','light','rain','moon','memorial_gameplay'],
  gameplay:['pickup2','collection','book6','pack','quest_objectives','calendar_detail','controller_cursor_detail']
}
export function media(file:string){
  if(file==='studio.mp4') return '/jellytown/studio.mp4?v=celesta-d2r2'
  const revision = ['trailer.mp4','trailer_clean.mp4','gameplay_showcase.mp4'].includes(file) ? '171' : '17'
  return '/jellytown/'+file+'?v='+revision
}
