import {chapters, statusText, galleries, media} from './jellyRelease'
import {useRef,useState} from 'react'
import {Link, Navigate, useParams} from 'react-router-dom'
import './Jellytown.css'
import mediaMetadata from './jellyMedia.json'

const localSite=()=>['localhost','127.0.0.1'].includes(location.hostname)
const root='/games/jellytown'
const name='The Secrets of Jellytown'
const demo=chapters.graveyard
const img=(id:string)=>media(id+'.webp')
const metadata=mediaMetadata as Record<string,{caption:string[],alt:string[]}>
const caption=(id:string,de=false)=>metadata[id+'.webp'].caption[de?1:0]
const alt=(id:string,de=false)=>metadata[id+'.webp'].alt[de?1:0]
const text=(de=false)=>(en:string,ger:string)=>de?ger:en
type Props={de?:boolean}
function film(file:string,poster:string,label:string,description=label){
 return <figure><video playsInline controls controlsList="nodownload" preload="none" aria-label={description} poster={img(poster)} src={media(file+'.mp4')}/><figcaption>{label}</figcaption></figure>
}
function footer(de=false){
 return <footer><a href="https://loofablegames.itch.io/">Loofable Games ↗ itch.io</a>
 {!de && <Link to="/support">Support our development →</Link>}
 <a href="https://www.youtube.com/@LoofableGames">YouTube ↗</a><a href="https://www.instagram.com/loofablegames/">Instagram ↗</a><a href="mailto:support@loofable-designs.com">Support</a>
 {de && <a href={localSite() ? location.pathname+'?site=international' : 'https://loofable-designs.com'+location.pathname}>English</a>}</footer>
}
export function Games({de}:Props){
 const t=text(de)
 const projects=[{title:name,href:root,cover:'games_project_card',mobile:'games_project_card',genre:t('Cozy adventure & business simulation','Gemütliches Abenteuer und Wirtschaftssimulation'),intro:t('Explore a woodland settlement of wooden puppets, discover unusual creatures and build a jelly business of your own.','Erkunde eine Waldsiedlung voller Holzpuppen, entdecke ungewöhnliche Wesen und baue deinen eigenen Geleeladen auf.')} ]
 return <div id="lgames">
 <img className="mist" src={img('banner')} alt="Loofable Games · Imagination. A world beyond."/>
 <div className="wrap">
 <header><small>Loofable Games · {t('In development','In Entwicklung')}</small>
 <h1>{t('Imagine a world.','Stell dir eine Welt vor.')} <em>{t('Step inside.','Tritt ein.')}</em></h1></header>
 <div className="lead">
 <p>{t('I’m Nick, the developer and composer behind Loofable Games. I make games about curious places and the people you might meet if you stay a little longer.','Ich bin Nick, Entwickler und Komponist bei Loofable Games. Meine Spiele erzählen von ungewöhnlichen Orten und den Menschen, denen man begegnet, wenn man etwas länger bleibt.')}</p>
 <Link className="gold demo-call" to={root+'/graveyard'}>{t('Graveyard Demo','Friedhofs-Demo')} · {statusText(demo,de)} →</Link></div>
 <h2>{t('Current projects','Aktuelle Projekte')}</h2>
 {projects.map(project=><article key={project.href} className="feature"><picture><source media="(max-width:560px)" srcSet={img(project.mobile)}/><img src={img(project.cover)} alt={alt(project.cover,de)}/><span className="asset-caption">{t('Graveyard Demo · Gameplay','Friedhofs-Demo · Spielaufnahme')}</span></picture>
 <div><small>{project.genre}</small><h2>{project.title}</h2><p>{project.intro}</p>
 <Link className="gold" to={project.href}>{t('Discover Jellytown','Jellytown entdecken')} →</Link></div></article>)}
 <h2>{t('Development updates','Neues aus der Entwicklung')}</h2>
 <div className="notes"><Link to={root+'/sketchbook'}>{t('How a sketchbook became Pete’s menu','Wie aus einem Skizzenbuch Petes Menü wurde')} →</Link>
 <Link to={root+'/weather'}>{t('Finding your way through the fog','Orientierung im Nebel')} →</Link>
 <Link to={root+'/story'}>{t('A journey told in ink','Eine Reise in Tinte')} →</Link></div>
 <section className="pair"><div><small>{t('Independent studio','Indie-Studio')}</small><h2>{t('Behind the games','Hinter den Spielen')}</h2>
 <p>{t('Explore the modelling, illustration, gameplay design and original music behind The Secrets of Jellytown.','Entdecke die Modelle, Illustrationen, Spielmechaniken und Musik hinter The Secrets of Jellytown.')}</p></div>
 {film('studio','studio','Loofable Games · Imagination. A world beyond.')}</section>{footer(de)}</div></div>
}
function Gallery({de,group}:Props & {group:keyof typeof galleries}){
 const dialog=useRef<HTMLDialogElement>(null)
 const touch=useRef(0)
 const [zoom,setZoom]=useState(0)
 const t=text(de), rail=useRef<HTMLDivElement>(null)
 const [index,setIndex]=useState(0)
 const slides=galleries[group].map(id=>[id,caption(id,de)])
 function go(i:number){
 const r=rail.current
 if(!r)return
 const target=(i+slides.length)%slides.length
 r.scrollTo({left:target*r.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 const count=slides.length
 const wrap=(i:number)=>(i+count)%count
 const prev=t('Previous image','Vorheriges Bild'),next=t('Next image','Nächstes Bild')
 const arrows=(action:(i:number)=>void)=><><button type="button" aria-label={prev} onClick={()=>action(-1)}>←</button><button type="button" aria-label={next} onClick={()=>action(1)}>→</button></>
 const full=t('View fullscreen','Vollbild')
 const step=(d:number)=>setZoom(i=>wrap(i+d))
 return <section className="gallery" aria-label={t('Image gallery','Bildergalerie')}>
 <div className="row"><h2>{group==='overview'?t('Pete’s journey in pictures','Petes Reise in Bildern'):t('Demo screenshots','Bilder aus der Demo')}</h2>{arrows(d=>go(index+d))}</div>
 <div className="rail" ref={rail} onScroll={e=>setIndex(Math.min(count-1,Math.max(0,Math.round(e.currentTarget.scrollLeft/e.currentTarget.clientWidth))))}
 tabIndex={0} role="group" aria-label={t('Use arrow keys or swipe','Pfeiltasten nutzen oder wischen')}
 onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();go(e.key==='Home'?0:e.key==='End'?count-1:index+(e.key==='ArrowRight'?1:-1))}}}>
 {slides.map(([id,label],i)=><figure key={id}><button type="button" tabIndex={i===index?0:-1} className="expand" aria-label={full+' · '+label} onClick={()=>{setZoom(i);dialog.current?.showModal()}}><img loading="lazy" src={img(id)} alt={alt(id,de)}/><span>⛶ {full}</span></button></figure>)}</div>
 <div className="caption" aria-live="polite">{index+1} / {count} · {slides[index][1]}</div>
 <div className="dots">{slides.map(([id,label],i)=><button type="button" key={id} onClick={()=>go(i)} aria-label={label} aria-current={i===index}/>)}</div>
 <dialog ref={dialog} aria-label={full} onClose={()=>go(zoom)}
 onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}
 onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{const delta=touch.current-e.changedTouches[0].clientX;if(Math.abs(delta)>50)step(Math.sign(delta))}}>
 <div className="viewer"><div className="row">{arrows(step)}<button type="button" onClick={()=>dialog.current?.close()}>{t('Close','Schließen')} ×</button></div>
 <img src={img(slides[zoom][0])} alt={alt(slides[zoom][0],de)}/><div aria-live="polite">{zoom+1} / {count} · {slides[zoom][1]}</div></div></dialog>
 </section>
}
export function Jellytown({de}:Props){
 const t=text(de), {page='home'}=useParams()
 const topics:Record<string,[string,string,string]>={
 home:[name,'full_game_hero',''],
 overview:[t('A new life in Marmalwood','Ein neues Leben in Marmalwood'),'full_game_hero',t('A new life in Marmalwick','Ein neues Leben in einer Stadt aus Holz')],
 demo:[t('Choose a demo','Demo auswählen'),'moon',t('Explore the Graveyard Demo','Die Friedhofs-Demo entdecken')],
 graveyard:[t('The Graveyard Demo','Die Friedhofs-Demo'),'graveyard_demo_hero','Windows · '+statusText(demo,de)],
 weather:[t('Weather and light','Wetter und Licht'),'rain',t('How fog changes a familiar path','Ein vertrauter Weg im Nebel')],
 story:[t('Illustrating the journey','Die Reise in Bildern'),'story08',t('From ink to a world in 3D','Von der Zeichnung in die 3D-Welt')],
 gameplay:[t('Gameplay and media','Spiel und Medien'),'pickup2',t('Follow the path and use your sketchbook','Erkunde die Wege mit deinem Skizzenbuch')],
 trailer:[t('Teaser trailer','Teaser-Trailer'),'trailer_poster',t('Official Graveyard Demo teaser','Offizieller Teaser zur Friedhofs-Demo')],
 characters:[t('Characters','Figuren'),'pete_art',t('Meet Pete and Silas','Lerne Pete und Silas kennen')],
 pete:['Pete','pete_art',t('The newcomer','Der Neuankömmling')],
 silas:['Silas Briar','silas_art',t('The graveyard keeper','Der Friedhofswärter')],
 studio:[t('Behind the scenes','Hinter den Kulissen'),'dev_cottage_model',t('Illustration, models and music','Illustrationen, Modelle und Musik')],
 cottage:[t('The keeper’s cottage','Das Haus des Friedhofswärters'),'dev_cottage_model',t('A home at the edge of the graveyard','Ein Zuhause am Friedhofsrand')],
 sketchbook:[t('Designing the sketchbook','Petes Skizzenbuch'),'06_Actual_Godot_Screenshot',t('Turning menus into paper and ink','Menüs aus Papier und Tinte')],
 music:[t('Original score','Spielmusik'),'evening',t('Writing music for a quiet place','Musik für einen stillen Ort')]
 }
 if(!Object.hasOwn(topics,page)) return <Navigate to={root} replace/>
 const url=(s:string)=>s==='home'?root:root+'/'+s
 const link=(s:string,label?:string)=><Link className="gold" to={url(s)}>{label||topics[s][0]} →</Link>
 const cards=(...ids:string[])=><div className="tiles">{ids.map(id=><Link className={["pete","silas","characters"].includes(id)?"tile person":"tile"} key={id} to={url(id)}><img loading="lazy" src={img(topics[id][1])} alt={alt(topics[id][1],de)}/><strong>{topics[id][0]} →</strong><span>{topics[id][2]}</span></Link>)}</div>
 const illustration=(id:string,label=caption(id,de))=><figure><img loading="lazy" src={img(id)} alt={alt(id,de)}/><figcaption>{label}</figcaption></figure>
 const para=(a:string,b:string)=><p>{t(a,b)}</p>
 const available=demo.windows?.approved?demo.windows:undefined
 const status=statusText(demo,de)
 const title=topics[page][0]
 const parents:Record<string,string>={graveyard:'demo',trailer:'gameplay',pete:'characters',silas:'characters',cottage:'studio',sketchbook:'studio',story:'studio',weather:'studio',music:'studio'}
 const sections=[['overview',t('Overview','Überblick')],['demo',t('Demos','Demos')],['gameplay',t('Media','Medien')],['characters',t('Characters','Figuren')],['studio',t('Development','Entwicklung')]]
 return <div id="lgames" key={page} onPlayCapture={e=>e.currentTarget.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})}>
 {['home','graveyard'].includes(page)&&<section className={'game-hero '+(page==='graveyard'?'cemetery-hero':'journey-hero')}>
   <picture className="hero-art">
     <source media="(max-width:640px)" srcSet={img(page==='home'?'full_game_hero_mobile':demo.mobileHero)}/>
     <img fetchPriority="high" src={img(page==='home'?'full_game_hero':demo.hero)} alt={alt(page==='home'?'full_game_hero':demo.hero,de)}/>
   </picture>
   <div className="hero-copy">
     {page==='home'?<>
       <small>{t('Cozy adventure & business simulation · In development','Gemütliches Abenteuer und Wirtschaftssimulation · In Entwicklung')}</small>
       <h1 className="logo-heading"><img src={img('jellytown_logo')} alt={name}/></h1>
       <p className="hero-tagline">{t('A new home. A curious discovery. A world full of secrets.','Ein neues Zuhause. Eine seltsame Entdeckung. Eine Welt voller Geheimnisse.')}</p>
       {para('Start a new life in Marmalwick, explore an enchanted woodland and build a jelly business of your own.','Beginne ein neues Leben in Marmalwick, erkunde einen verzauberten Wald und baue deinen eigenen Geleeladen auf.')}
       <div className="row">{link('overview',t('Explore the game','Das Spiel entdecken'))}{link('graveyard',t('Graveyard Demo','Friedhofs-Demo'))}</div>
     </>:<>
       <small>Windows · {status} · {t("Free demo","Kostenlose Demo")}</small>
       <h1>{title}</h1>
       <p className="hero-tagline">{t('Some secrets are buried deeper than others.','Manche Geheimnisse liegen tiefer als andere.')}</p>
       {para('Explore Marmalwick Cemetery, meet Silas Briar and uncover its mysteries. A standalone demo, not the opening chapter of the full game.','Erkunde den Friedhof von Marmalwick, triff Silas Briar und entdecke seine Geheimnisse. Eine eigenständige Demo, nicht das erste Kapitel des Hauptspiels.')}
       <div className="row">{available?<a className="gold" href={available.href}>{t('Download for Windows','Windows-Download')}</a>:<a className="gold" href="#demo-teaser">{t('Watch the teaser','Teaser ansehen')} →</a>}<a className="gold" href="#browser-demo">{t("Browser edition – Coming soon","Browser-Version – Demnächst")} →</a></div>
     </>}
   </div>
   <span className="hero-credit">{page==='home'?t('Artwork from the illustrated introduction','Illustration aus dem Intro'):t('Graveyard Demo · Promotional image','Friedhofs-Demo · Werbebild')}</span>
 </section>}
 <div className="wrap">
 <nav className="subnav" aria-label="Jellytown">{sections.map(([key,label])=><Link key={key} to={url(key)} aria-current={page===key?'page':parents[page]===key?'location':undefined}>{label}</Link>)}</nav>
 <div className="crumb"><Link to="/games">← Loofable Games</Link>{page!=='home'&&<Link to={root}>/ Jellytown</Link>}{parents[page]&&<Link to={url(parents[page])}>/ {topics[parents[page]][0]}</Link>}</div>
 {page!=='home'&&page!=='graveyard'&&<h1>{title}</h1>}
 {page==='home'&&<>
 <h2>{t('Discover the world','Entdecke die Welt')}</h2>
 {cards('overview','graveyard','characters','trailer')}
 {link('studio')}</>}
 {page==='overview'&&<>
 {para("The Secrets of Jellytown combines a cozy 3D adventure with business management and exploration. Set in the woodland region of Marmalwood, the game follows Pete as he discovers a new home, meets its inhabitants and builds a living of his own.","The Secrets of Jellytown verbindet ein gemütliches 3D-Abenteuer mit Wirtschaftssimulation und Erkundung. Die Handlung führt Pete in die Waldregion Marmalwood, wo er ein neues Zuhause findet, die Bewohner kennenlernt und sich eine Existenz aufbaut.")}
 <div className="row">{link('demo')}{link('graveyard')}</div>
 <h2>{t('A letter and a fresh start','Ein Brief und ein Neuanfang')}</h2>
 {para("After an unexpected incident at the factory, a letter from his employer offers Pete a fresh start. He travels to Marmalwick, where an encounter with an unusual creature leads to the discovery of jelly and a new business opportunity.","Nach einem unerwarteten Zwischenfall in der Fabrik bietet ein Brief seines Arbeitgebers Pete einen Neuanfang. Er reist nach Marmalwick, wo ihm die Begegnung mit einem ungewöhnlichen Wesen den Weg zu Gelee und einer neuen Geschäftsidee eröffnet.")}
 <Gallery de={de} group={page}/>
 <h2>{t('Make a life of your own','Gestalte dein eigenes Leben')}</h2>
 {para("The full game is in development. Its planned features include running a jelly shop, discovering new locations, building relationships and uncovering the history of the world through quests and exploration.","Das Hauptspiel befindet sich in Entwicklung. Geplant sind ein eigener Geleeladen, neue Orte, Beziehungen und Geschichten, die du durch Aufgaben und Erkundung entdeckst.")}
 <section className="pair planned-features"><div><h2>{t('A shop of your own','Dein eigener Laden')}</h2>
 {para("Gather jelly and other ingredients, grow fruit and experiment with recipes and flavours. Develop your shop, get to know customers and improve production as your business grows.","Sammle Gelee und weitere Zutaten, baue Obst an und probiere Rezepte und Geschmacksrichtungen aus. Entwickle deinen Laden, lerne Kunden kennen und verbessere die Produktion.")}
 </div>
 <div><h2>{t('Life through the seasons','Leben im Wandel der Jahreszeiten')}</h2>
 {para("Fishing, gardening, gathering, cooking and crafting are planned parts of life in Marmalwick. Seasonal changes and dynamic weather will bring variety to the town and the surrounding woodland.","Angeln, Gartenarbeit, Sammeln, Kochen und Handwerk sind geplante Bestandteile des Lebens in Marmalwick. Jahreszeiten und wechselndes Wetter bringen Abwechslung in die Siedlung und den umliegenden Wald.")}
 </div><div>{illustration('moon',t('Atmosphere preview · Graveyard Demo','Atmosphärenvorschau · Friedhofs-Demo'))}<h2>{t("Explore the unknown","Entdecke das Unbekannte")}</h2>{para("Discover new paths, unusual creatures and hidden mysteries throughout Marmalwood.","Entdecke neue Wege, ungewöhnliche Wesen und verborgene Geheimnisse in Marmalwood.")}</div><div>{illustration('silas3',t('Meet Silas · Graveyard Demo','Silas kennenlernen · Friedhofs-Demo'))}<h2>{t("A town full of stories","Eine Siedlung voller Geschichten")}</h2>{para("Meet the townspeople through their daily routines, conversations and quests.","Lerne die Bewohner durch ihren Alltag, Gespräche und Aufgaben kennen.")}</div></section>
 <h2>{t('A closer look at the Graveyard Demo','Ein Blick auf die Friedhofs-Demo')}</h2>
 {para("Our first public demo offers a standalone glimpse of the world. Meet Silas Briar, follow the paths between the graves and piece together clues in Pete’s sketchbook.","Unsere erste öffentliche Demo bietet einen eigenständigen Einblick in die Spielwelt. Lerne Silas Briar kennen, folge den Wegen zwischen den Gräbern und verbinde die Hinweise in Petes Skizzenbuch.")}
 {link('graveyard')}</>}
 {page==='demo'&&<>
 {para("The Graveyard Demo is our first standalone demo for players. Its short introduction gives you the context you need to explore the old graveyard with Pete. In the full game, that visit comes later in his story.","Die Friedhofs-Demo ist unsere erste eigenständig spielbare Demo. Eine kurze Einführung erzählt dir, was du für deinen Besuch mit Pete wissen musst. Im Hauptspiel führt Petes Weg erst später auf den Friedhof.")}
 {Object.keys(chapters).map(id=><article className="pair" key={id}><img src={img(topics[id][1])} alt=""/><div><small>Windows · {statusText(chapters[id],de)}</small><h2>{topics[id][0]}</h2>
 {para('Visit the old graveyard and meet its keeper.','Besuche den alten Friedhof und lerne seinen Wärter kennen.')}{link(id,t('Visit demo page','Zur Demoseite'))}</div></article>)}
 {link('overview')}</>}
 {page==='graveyard'&&<>
 <div className="release"><small>Windows · {status} · {t("Free demo","Kostenlose Demo")}</small>
 {available?<div className="row"><a className="gold" href={available.href}>{t('Download for Windows','Windows-Download')} · {available.version} · {available.size}</a></div>:para('The Windows demo is in testing. We’ll post the download, release version and file size here once it’s approved.','Die Windows-Demo wird getestet. Nach der Freigabe findest du hier den Download, die Versionsnummer und die Dateigröße.')}
 <p>{t("Recommended experience · Original full-quality graphics · English and German","Empfohlenes Spielerlebnis · Ursprüngliche Grafikqualität · Deutsch und Englisch")}</p>
 <a href="https://loofablegames.itch.io/">{t('Follow Loofable Games on itch.io','Folge Loofable Games auf itch.io')} ↗</a></div>
 <section id="browser-demo"><h2>{t("Browser Edition – Coming soon","Browser-Version – Demnächst verfügbar")}</h2><p>{t("The browser edition is currently undergoing performance optimization. For the recommended experience, download the Windows edition, which retains the original full-quality visuals, lighting and atmospheric effects.","Die Browser-Version wird derzeit für eine bessere Leistung optimiert. Für das beste Spielerlebnis empfehlen wir die Windows-Version mit der ursprünglichen Grafikqualität, Beleuchtung und atmosphärischen Effekten.")}</p></section><h2 id="demo-teaser">{t('Official teaser','Offizieller Teaser')}</h2>
 {film(demo.film,demo.poster,t('Official Graveyard Demo launch trailer','Offizieller Trailer zur Friedhofs-Demo'))}
 <h2>{t('Explore the graveyard','Erkunde den Friedhof')}</h2>
 {para('Gather wildflowers and mushrooms beside the path. Read the weathered inscriptions, check your map and visit the keeper’s cottage. Between conversations, use your sketchbook to connect clues and keep track of the things you’ve found.','Sammle Wildblumen und Pilze am Wegesrand. Lies verwitterte Inschriften, schau auf die Karte und besuche das Haus des Wärters. Halte zwischen den Gesprächen Hinweise und Fundstücke im Skizzenbuch fest.')}
 {link('gameplay')}<small className="media-note">{t('Gameplay and staged promotional screenshots','Spielaufnahmen und inszenierte Werbebilder')}</small><Gallery de={de} group={page}/>
 <h2>{t('Two paths cross','Zwei Wege kreuzen sich')}</h2>
 {para("Pete and Silas are the featured characters of the Graveyard Demo. Get to know them through their character pages, dialogue portraits and development footage.","Pete und Silas stehen in der Friedhofs-Demo im Mittelpunkt. Lerne sie durch ihre Figurenseiten, Dialogporträts und Entwicklungsaufnahmen kennen.")}
 {cards('pete','silas')}
 <h2>{topics.studio[0]}</h2>
 {para("Discover how the cottage, sketchbook and atmospheric weather effects were developed.","Entdecke, wie das Haus, das Skizzenbuch und die Wettereffekte entstanden sind.")}
 {cards('cottage','sketchbook','weather')}
 <details><summary>{t('Windows installation','Installation unter Windows')}</summary><p>{available?available.installation[de?'de':'en']:t('Installation instructions will accompany the approved Windows download.','Die Installationsanleitung folgt mit dem freigegebenen Windows-Download.')}</p></details>
 <details><summary>{t('System requirements','Systemanforderungen')}</summary><p>{available?available.requirements[de?'de':'en']:t('We’re testing the Windows build. Minimum and recommended specifications are still to be confirmed.','Wir testen die Windows-Version. Die minimalen und empfohlenen Anforderungen stehen noch nicht fest.')}</p></details>
 <h2>{t('Share your experience','Deine Rückmeldung')}</h2>
 {para('What caught your eye? Where did you get stuck? For technical issues, include your Windows version, graphics card and the last thing you did in the game.','Was ist dir aufgefallen? Wo kamst du nicht weiter? Bei technischen Problemen helfen uns deine Windows-Version, die Grafikkarte und dein letzter Schritt im Spiel.')}
 <a className="ink" href="mailto:support@loofable-designs.com?subject=Jellytown%20Graveyard%20Demo">{t('Send player feedback','Feedback senden')} ↗</a>
 <details><summary>{t('Credits and licences','Mitwirkende und Lizenzen')}</summary>
 {available?<a href={available.creditsHref}>{t('Complete credits and licences','Alle Mitwirkenden und Lizenzen')}</a>:para('Full credits and licence notices will be published after review.','Die vollständigen Angaben zu Mitwirkenden und Lizenzen folgen nach der Prüfung.')}</details></>}
 {page==='trailer'&&<>{film(demo.film,demo.poster,t('Official Graveyard Demo launch trailer','Offizieller Trailer zur Friedhofs-Demo'),t('Pete explores the cemetery, gathers resources, examines a memorial, meets Silas and opens his sketchbook.','Pete erkundet den Friedhof, sammelt Ressourcen, liest eine Grabinschrift, begegnet Silas und öffnet sein Skizzenbuch.'))}
 {para("Watch the official launch trailer for the standalone Graveyard Demo, featuring genuine gameplay, atmospheric environments and original music from the game.","Sieh dir den offiziellen Trailer zur eigenständigen Friedhofs-Demo mit echten Spielszenen, stimmungsvollen Umgebungen und eigener Musik an.")}{link('gameplay')}</>}
 {page==='gameplay'&&<>
 <nav className="media-nav" aria-label={t('Media categories','Medienkategorien')}>{link('trailer',t('Trailer','Trailer'))}<a href="#gameplay-clips">{t('Gameplay','Spielszenen')}</a><a href="#gameplay-images">{t('Screenshots','Screenshots')}</a>{link('story',t('Illustrations','Illustrationen'))}{link('music',t('Original soundtrack','Soundtrack'))}</nav>
 <small id="gameplay-clips">{t('Original gameplay from the Graveyard Demo','Originale Spielszenen aus der Friedhofs-Demo')}</small>
 {film('gameplay_showcase','gameplay_showcase_poster',t('Explore the Graveyard Demo · 76.1 seconds','Die Friedhofs-Demo erkunden · 76,1 Sekunden'),t('Pete explores Marmalwick Cemetery, gathers resources, reads a memorial, visits the cottage and browses his sketchbook.','Pete erkundet den Friedhof von Marmalwick, sammelt Ressourcen, liest eine Grabinschrift, besucht das Haus und blättert im Skizzenbuch.'))}
 <h2>{t('Gathering and exploration','Sammeln und Erkunden')}</h2>
 {para("Exploration in the Graveyard Demo includes gathering wildflowers, mushrooms and other natural resources. Discoveries are recorded in Pete’s sketchbook. Gathering is also planned to connect with recipes, crafting and business management in the full game.","In der Friedhofs-Demo sammelst du Wildblumen, Pilze und weitere natürliche Ressourcen. Funde werden in Petes Skizzenbuch festgehalten. Im Hauptspiel soll das Sammeln auch mit Rezepten, Handwerk und Wirtschaftssimulation verbunden sein.")}

 <section className="pair">{film('pickup','pickup_poster',t('Gathering along the path','Sammeln am Wegesrand'),t('Pete gathers flowers and mushrooms; item notifications appear.','Pete sammelt Pflanzen und Pilze; Gegenstandsmeldungen erscheinen.'))}{film('gravestone','gravestone_poster',t('Reading weathered inscriptions','Verwitterte Inschriften lesen'))}</section>
 <h2>{t('Pete’s sketchbook','Petes Skizzenbuch')}</h2>
 {film('book','book_poster',t('Field notes, objectives, inventory, collections, map and calendar','Notizen, Aufgaben, Inventar, Sammlungen, Karte und Kalender'))}
 <h2>{t('The cemetery after dark','Der Friedhof bei Nacht')}</h2>
 <section className="pair">{film('fog_gameplay','fog_gameplay_poster',t('Following lanterns through the fog','Im Nebel den Laternen folgen'))}{film('night_ghost','night_ghost_poster',t('A fleeting spirit','Ein flüchtiger Geist'),t('A translucent spirit briefly appears in the moonlit cemetery.','Ein durchscheinender Geist erscheint kurz auf dem Friedhof im Mondlicht.'))}</section>
 {film('magical_light','magical_light_poster',t('Magical light in the darkness','Magisches Licht in der Dunkelheit'))}
 {para("Use the sketchbook to keep track of your discoveries and find your way around the graveyard. These screen captures and clips are from the current approved English demo build.","Im Skizzenbuch behältst du den Überblick über deine Funde und findest dich auf dem Friedhof zurecht. Diese Spielaufnahmen stammen aus der aktuellen freigegebenen englischen Vorschauversion.")}<div id="gameplay-images"><Gallery de={de} group={page}/></div>{link('sketchbook')}</>}
 {page==='characters'&&<>
 {para("Meet Pete, the young wooden puppet at the heart of the game, and Silas Briar, the keeper of Marmalwick Cemetery. Explore their character designs and see how they come to life in the Graveyard Demo.","Lerne Pete kennen, die junge Holzpuppe im Mittelpunkt des Spiels, und Silas Briar, den Wärter des Friedhofs von Marmalwick.")}
 {cards('pete','silas')}</>}
 {page==='pete'&&<>
 {para("Pete is a young wooden puppet who travels to Marmalwick in search of a fresh start. In the full game, you’ll explore the world through his adventures and develop your own jelly business. The Graveyard Demo offers a glimpse of his exploration and puzzle-solving.","Pete ist eine junge Holzpuppe, die für einen Neuanfang nach Marmalwick reist. Im Hauptspiel erkundest du die Welt und entwickelst dein eigenes Geleegeschäft. Die Friedhofs-Demo gibt dir einen Einblick in die Erkundung und Rätsel.")}
 <section className="pair portrait-pair">{illustration('pete_art')}{illustration('story06',t('Pete receives a letter · Illustrated introduction','Pete erhält einen Brief · Illustriertes Intro'))}</section>
 {film('pete','pete_poster',t('Pete exploring the cemetery','Pete erkundet den Friedhof'))}
 <h2>{t('From wooden puppet to adventurer','Von der Holzpuppe zum Abenteurer')}</h2>
 {para("Pete’s design combines the craftsmanship of a traditional wooden puppet with the expressive qualities of a storybook character. His carved features, wooden seams, articulated joints and segmented fingers establish the game’s distinctive character style. His rolled-up sleeves and scarf complete his appearance.","Petes Gestaltung verbindet die Handwerkskunst traditioneller Holzpuppen mit dem Ausdruck einer Bilderbuchfigur. Geschnitzte Gesichtszüge, sichtbare Holznähte, bewegliche Gelenke und gegliederte Finger prägen den Figurenstil. Hochgekrempelte Ärmel und Schal ergänzen sein Aussehen.")}
 <section className="pair">{illustration('pete3')}{illustration('pete5')}</section>{link('sketchbook')}</>}
 {page==='silas'&&<>
 {para("Silas Briar is the keeper of Marmalwick Cemetery. While most of the town sleeps, Silas spends his nights tending graves and maintaining the cemetery grounds. During the day, he returns to his cottage to rest. Reserved and dedicated to his work, Silas knows the graveyard better than anyone.","Silas Briar ist der Friedhofswärter von Marmalwick. Während die meisten Bewohner schlafen, pflegt er nachts die Gräber und das Friedhofsgelände. Tagsüber ruht er sich in seinem Haus aus. Silas kennt den Friedhof besser als jeder andere.")}
 <section className="pair">{illustration('silas_art')}{illustration('silas')}</section>
 {film('silas','silas_poster',t('Silas on his rounds','Silas auf seinem Rundgang'))}
 <h2>{t('Bringing the graveyard keeper to life','Der Friedhofswärter wird lebendig')}</h2>
 {para("Creating Silas involves more than modelling his appearance. His movements, gestures and daily activities are part of his personality. From walking through the cemetery to digging and tending graves, each animation helps give his actions a sense of weight and character.","Zu Silas gehört mehr als sein Modell. Seine Bewegungen, Gesten und Tätigkeiten prägen seine Persönlichkeit. Vom Gehen über das Graben bis zur Grabpflege geben die Animationen seinen Handlungen Gewicht und Charakter.")}
 {film('silas_digging','silas_digging_poster',t('Silas tending the graves','Silas bei der Grabpflege'))}
 <section className="pair">{illustration('silas3')}{illustration('silas_digging')}</section>{link('cottage')}</>}
 {page==='story'&&<>
 {para("The Graveyard Demo opens with an illustrated introduction that provides context for Pete’s visit. The artwork introduces his journey through a letter from his employer, an unusual beetle carriage and his arrival in Marmalwick.","Die Friedhofs-Demo beginnt mit einer illustrierten Einführung, die Petes Besuch einordnet. Sie zeigt seine Reise anhand eines Briefes, einer ungewöhnlichen Käferkutsche und seiner Ankunft in Marmalwick.")}
 <section className="pair">{illustration('story06',t('The letter · Illustrated introduction','Der Brief · Illustriertes Intro'))}{illustration('story07')}</section>
 <section className="pair">{illustration('story08',t('The beetle carriage on the road','Die Käferkutsche unterwegs'))}{illustration('story09',t('Pete arrives in Marmalwick','Pete kommt in Marmalwick an'))}</section>
 {para("The illustrations complement the playable 3D environments. Wooden characters, unusual machinery and storybook surroundings establish the visual identity of the game.","Die Illustrationen ergänzen die spielbaren 3D-Umgebungen. Holzfiguren, ungewöhnliche Maschinen und märchenhafte Kulissen prägen das Aussehen des Spiels.")}
 {illustration('pete')}{link('pete')}</>}
 {page==='weather'&&<>
 {para("Weather and lighting play an important role in the atmosphere of The Secrets of Jellytown. Drifting fog reacts as Pete walks through the graveyard, while lanterns remain useful landmarks.","Wetter und Beleuchtung prägen die Atmosphäre des Spiels. Bodennebel reagiert auf Petes Bewegung, während Laternen zur Orientierung dienen.")}
 {film('fog_gameplay','fog_gameplay_poster',t('Following lanterns through the fog','Im Nebel den Laternen folgen'))}
 <section className="pair">{illustration('rain')}{illustration('moon')}</section>
 {para("Rainfall, warm window light and moonlight give the cemetery a different appearance throughout the day and night. These screenshots and clips showcase the weather and lighting systems in development.","Regen, warmes Fensterlicht und Mondlicht verändern das Erscheinungsbild des Friedhofs im Tagesverlauf. Die Bilder und Videos zeigen die Wetter- und Beleuchtungssysteme in Entwicklung.")}
 <section className="pair">{film('cycle','cycle_poster',t('In-engine time-lapse · Daylight into moonlight','Zeitraffer im Spiel · Vom Tageslicht zum Mondschein'))}{film('moonlight','moonlight_poster',t('Moonlit Marmalwick Cemetery','Friedhof von Marmalwick im Mondlicht'))}</section><section className="pair">{illustration('evening')}{illustration('sunset')}</section>{film('cottage_rain_loop','cottage_rain_loop_poster',t('Quiet rain at the cottage · Silent clip','Stiller Regen am Haus · Ohne Ton'))}{link('cottage')}</>}
 {page==='studio'&&<>
 {para("Discover how the world of The Secrets of Jellytown is coming together. From character modelling and animation to environmental design, storybook illustrations, gameplay systems and original music, explore the creative process through model studies and in-game footage.","Entdecke, wie die Welt von The Secrets of Jellytown entsteht: Figurenmodelle, Animationen, Umgebungen, Illustrationen, Spielsysteme und Musik anhand von Modellstudien und Spielszenen.")}
 {cards('story','cottage','sketchbook','pete','silas','weather','music')}</>}
 {page==='cottage'&&<>
 <small>{t('Current game asset · Model detail & gameplay','Aktuelles Spielmodell · Detailansichten und Spielszenen')}</small>
 {para('Silas’s cottage combines crooked architecture, carved wooden beams and weathered stone. In the Graveyard Demo, warm windows welcome Pete in from the rain.','Silas’ Haus verbindet schiefe Architektur, geschnitzte Holzbalken und verwitterte Steine. In der Friedhofs-Demo empfangen warme Fenster Pete nach einem Weg durch den Regen.')}
 <section className="pair">{film('cottage','cottage_poster',t('Rain at the keeper’s cottage','Regen am Haus des Friedhofswärters'))}{illustration('cottage-interior-entry')}</section>
 <h2>{t('Crafting the cottage','Die Gestaltung des Hauses')}</h2>
 {para('These Blender views show the finished model used in the demo. They are asset studies, not a reconstruction of historical modelling stages or gameplay screenshots.','Diese Blender-Ansichten zeigen das fertige Modell der Demo. Es handelt sich um Modellstudien, nicht um historische Modellphasen oder Spielaufnahmen.')}
 {illustration('dev_cottage_model')}
 <section className="pair">{illustration('dev_cottage_porch')}{illustration('dev_cottage_roof')}</section></>}
 {page==='sketchbook'&&<>
 <small>{t('Current interface · English demo build','Aktuelle Oberfläche · Englische Demo-Version')}</small>
 {para('The sketchbook is designed to feel like a personal companion throughout the adventure rather than a conventional game menu. Illustrated pages, handwritten notes and organised sections bring together character information, quests, discoveries, maps and the calendar.','Das Skizzenbuch begleitet dich als persönliches Notizbuch durch das Abenteuer. Illustrationen, handschriftliche Notizen und übersichtliche Abschnitte vereinen Figureninformationen, Aufgaben, Funde, Karten und Kalender.')}
 {film('book','book_poster',t('Browsing Pete’s sketchbook · 29.2 seconds','Petes Skizzenbuch durchblättern · 29,2 Sekunden'))}
 <section className="pair">{illustration('06_Actual_Godot_Screenshot')}{illustration('quest_objectives')}</section>
 <section className="pair">{illustration('book6')}{illustration('calendar_detail')}</section>
 <section className="pair">{illustration('pack')}{illustration('collection')}</section>
 <h2>{t('Inventory and discoveries','Inventar und Entdeckungen')}</h2>
 <section className="pair">{film('inventory','inventory_poster',t('Inventory and quick access','Inventar und Schnellzugriff'))}{film('map_collections','map_collections_poster',t('Maps and collections','Karte und Sammlungen'))}</section>{link('gameplay')}</>}
 {page==='music'&&<>
 {para("The original soundtrack is being composed specifically for The Secrets of Jellytown by Nicholas Loof. “Where the Quiet Sleeps” accompanies the graveyard, complementing the ambient sounds of the cemetery.","Die eigene Spielmusik wird von Nicholas Loof für The Secrets of Jellytown komponiert. „Where the Quiet Sleeps“ begleitet den Friedhof und ergänzt dessen Umgebungsgeräusche.")}
 <h2>Where the Quiet Sleeps</h2>{film('moonlight','moonlight_poster',t('Graveyard theme · In-game excerpt','Friedhofsthema · Ausschnitt aus dem Spiel'))}
 <h2>Of Wood and Wonder</h2>{para("“Of Wood and Wonder” is the main menu theme. The Graveyard Demo teaser provides a short preview of the game’s music.","„Of Wood and Wonder“ ist das Hauptmenüthema. Der Teaser zur Friedhofs-Demo bietet einen kurzen Einblick in die Spielmusik.")}{film('trailer_clean','trailer_clean_poster',t('Graveyard Demo · Teaser with game audio','Friedhofs-Demo · Teaser mit Spielklängen'))}<h2>The Keeper’s Hearth</h2>{film('cottage','cottage_poster',t('Cottage theme · In-game excerpt','Hausthema · Ausschnitt aus dem Spiel'))}{link('sketchbook')}</>}
 {footer(de)}</div></div>
}
