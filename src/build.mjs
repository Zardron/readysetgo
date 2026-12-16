import { mkdir, writeFile, readFile, cp, copyFile } from 'node:fs/promises';
import { aed, dayPass, groupPasses, memberships, siblingDiscountPercent, skyRider } from './admission.mjs';
import { cafeMenu } from './cafe-menu.mjs';
import { addFamilyGuides, guideUrl } from './family-guides.mjs';
import { partyRooms } from './party-rooms.mjs';
import { parkSections } from './park-sections.mjs';

const domain='https://readysetgo.ae';
const book='https://form.jotform.com/252362857505461';
const map='https://goo.gl/maps/WvzEYbcYLCAgRKxQ9';
const addr='Block D, Al Ghurair Warehouse Complex, 4th Street, Al Quoz Industrial Area 3, Dubai';
const shapes={
 paint:'<path d="M14 6 19 2c2-1 4 1 2 4l-9 10-4-4 6-6Z"/><path d="M8 14c-5-1-3 5-7 6 5 3 12-1 9-5"/>',
 bounce:'<path d="M3 17c4 3 14 3 18 0M5 19l-1 3m15-3 1 3M12 14V3m-4 4 4-4 4 4"/>',
 paws:'<path d="M7 14c1-2 2-4 5-4s4 2 5 4c4 5 0 7-3 6-1-1-3-1-4 0-4 1-7-2-3-6Z"/><ellipse cx="4" cy="11" rx="2" ry="3" transform="rotate(-25 4 11)"/><ellipse cx="9" cy="5" rx="2" ry="3"/><ellipse cx="16" cy="5" rx="2" ry="3"/><ellipse cx="21" cy="11" rx="2" ry="3" transform="rotate(25 21 11)"/>',
 cup:'<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6Zm13 1h2a3 3 0 0 1 0 6h-2M3 22h16M8 2v3m5-3v3"/>',
 book:'<path d="M12 6c-3-2-6-2.5-10-2v14c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2Zm0 0v14"/>',
 wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',
 firstAid:'<rect x="2.5" y="7" width="19" height="14" rx="3"/><path d="M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M12 10.5v7m-3.5-3.5h7"/>',
 play:'<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',
 phone:'<path d="m6.8 3 2.6 4.6-2.2 2.1a14.3 14.3 0 0 0 6.1 6.1l2.1-2.2 4.6 2.6c.8.5.9 1 .7 1.9l-.4 2c-.2.9-1 1.4-2 1.3C10 20.5 3.5 14 2.6 5.7c-.1-1 .4-1.8 1.3-2l2-.4c.4-.1.7-.2.9-.3Z"/>',
 chat:'<path d="M21 11.5a9 9 0 0 1-13.4 7.9L3 20.7l1.3-4.5A9 9 0 1 1 21 11.5Z"/><path d="m8.8 7.1 1.4 2.4-1.1 1.1a8.5 8.5 0 0 0 3.7 3.7l1.1-1.1 2.4 1.4c-.2 1-1 1.7-2 1.7-3.6 0-7-3.5-7-7.1 0-.9.5-1.7 1.5-2.1Z" fill="currentColor" stroke="none"/>',
 instagram:'<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.7" r="1.1" fill="currentColor" stroke="none"/>',
 facebook:'<path fill="currentColor" stroke="none" d="M13.8 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7h1.9v-3c-.8-.1-1.7-.2-2.8-.2-2.9 0-4.8 1.8-4.8 5v2.1H7V13h2.9v9z"/>',
 youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5.5 3-5.5 3z" fill="currentColor" stroke="none"/>',
 tiktok:'<path fill="currentColor" stroke="none" d="M14 2h3a5.2 5.2 0 0 0 4.4 4.7v3.1a8.3 8.3 0 0 1-4.4-1.6v7.4a6.2 6.2 0 1 1-6.2-6.2h.8v3.3a3 3 0 1 0 2.4 2.9z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
 cake:'<path d="M3 12h18v8H3zm0 3q3 3 6 0 3 3 6 0 3 3 6 0M7 12V8m5 4V7m5 5V8M7 5l1-2m4 1 1-2m4 3 1-2"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',

 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 diag:'<path d="M6 18 18 6M6 6h12v12"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 ticket:'<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Z"/><path d="M15 6v2m0 3v2m0 3v2"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-3 6-6 3 3-6z"/>',
 camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="3.5"/>',
 spark:'<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2Z"/>',
 leaf:'<path d="M4 19C0 9 10 4 21 3c-1 12-6 19-15 15m-3 3L15 9"/>',
 prev:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>'
};
function icon(name){return '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+shapes[name]+'</svg>';}
const attr = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const a=(label,href,css='')=>`<a class="${css}" href="${href}">${label}</a>`;
const btn=(label,href,kind='primary',sym='arrow')=>a(label+' '+icon(sym),href,'btn '+kind);
const logo=a('<img width="245" height="200" alt="Ready Set Go! Home" src="/assets/logo.webp">','/','logo');
const zones=[
 ['Jungle soft play','Climb, crawl and find a new route through the jungle.','soft-play','Jungle play frames with bridges and green slides','/soft-play/'],
 ['Trampoline park','Find your bounce on a whole floor of trampolines.','trampolines','Children jumping on the red and black trampolines','/trampoline/'],
 ['Role play town','Dress up, make things and try a new role for the day.','role-play','Art supplies and activity tables in the role play area','/role-play/'],
 ['Ready Set Glow','See your colours light up under the blacklights.','glow-room','Neon jungle drawings on the walls of the glow room','/ready-set-glow/']
];
const exploreMenu = `<div class="zone-list-clip"><div class="explore-menu">${zones.map(([name,,file,,url])=>
  a(`<img src="/assets/${file}-360.webp" width="182" height="78" loading="lazy" alt=""><span>${name}${icon('next')}</span>`,url,'nav-zone')).join('')}
  <a class="zone-overview" href="/play-zones/"><span>All play zones</span>${icon('arrow')}</a>
 </div></div>`;
function navItem(label, href, symbol, name=label) {
 return `<a class="nav-item" href="${href}" aria-label="${name}">${icon(symbol)}<span>${label}</span></a>`;
}
const nav = `<header class="masthead"><div class="topbar">${logo}
 <button type="button" class="menu-toggle" aria-controls="main-nav" aria-expanded="false" aria-label="Open menu">
  <span class="menu-glyph" aria-hidden="true"><i></i></span><span class="menu-words" aria-hidden="true"><span>Menu</span><span>Close</span></span>
 </button>
 <nav id="main-nav" aria-label="Main navigation">
  <details class="nav-play dropdown">
    <summary class="nav-item zone-toggle"><span>Play zones</span>${icon('down')}</summary>
    ${exploreMenu}
  </details>
  ${navItem('Birthdays','/birthday/','cake')}
  ${navItem('Events','/events/','spark')}
  ${navItem('Visit','/contact-us/','pin','Plan your visit')}
  ${navItem('About','/about-us/','info','About the park')}
  ${navItem('Café','/cafe/','cup','Jungle Café')}
  ${navItem('Guides',guideUrl(),'book','Family guides')}
 </nav>
 <a class="ticket-link" href="/tickets/" aria-label="Tickets and passes"><span>${icon('ticket')}Tickets</span></a>
 </div></header><div class="nav-scrim" aria-hidden="true"></div>`;
const phone='tel:+97142299989';
const mobile='tel:+971565114800';
const whatsapp='https://wa.me/97142299989';
const waiver=domain+'/rsg-park-waiver/';
const mail='mailto:info@readysetgo.ae';
const instagram='https://www.instagram.com/readysetgouae/';
const facebook='https://www.facebook.com/readysetgouae/';
const youtube='https://www.youtube.com/@readysetgouae';
const tiktok='https://www.tiktok.com/@readysetgouae';
function parkFooter(showPlanner) {
 return `<footer class="park-footer" id="park-footer">
  ${showPlanner ? footerVisit : ''}
  <div class="wrap footer-directory" id="park-contact" data-reveal-group>
    <div class="footer-contact">
      <div class="footer-brand">
        ${logo}
        <div><h2>Get in touch</h2><p>Al Quoz, Dubai</p></div>
      </div>
      <address aria-label="Contact Ready Set Go">
        <a class="footer-whatsapp" href="${whatsapp}" aria-label="Message the park on WhatsApp">${icon('chat')}WhatsApp</a>
        ${a(icon('phone')+'+971 4 229 9989',phone,'footer-phone')}
        ${a(icon('mail')+'info@readysetgo.ae',mail,'footer-email')}
      </address>
      <nav class="footer-follow" aria-label="Follow Ready Set Go">
        <h3>Follow us</h3>
        <div class="footer-social">${[['Instagram',instagram],['Facebook',facebook],['YouTube',youtube],['TikTok',tiktok]].map(([name,url])=>
          `<a href="${url}" aria-label="${name}" title="${name}">${icon(name.toLowerCase())}</a>`).join('')}</div>
      </nav>
    </div>
    <nav class="footer-nav" aria-label="Footer navigation">
      <details><summary>${icon('compass')}The park${icon('down')}</summary><div class="footer-links"><ul>
        <li>${a('Play zones','/play-zones/')}</li><li>${a('Events','/events/')}</li>
        <li>${a('Jungle Café','/cafe/')}</li><li>${a('About us','/about-us/')}</li>
        ${showPlanner ? '' : `<li>${a('Birthday parties','/birthday/')}</li>`}
      </ul></div></details>
      <details><summary>${icon('ticket')}Your visit${icon('down')}</summary><div class="footer-links"><ul>
        <li>${showPlanner ? a('Visit guide','/contact-us/') : a('Get directions',map)}</li><li>${a('Opening hours','/contact-us/#hours-and-directions')}</li>
        <li>${a('Family guides',guideUrl())}</li><li>${a('Day pass prices','/tickets/#day-passes')}</li><li>${a('Park waiver',waiver)}</li>
        ${showPlanner ? '' : `<li>${a('Tickets &amp; passes','/tickets/')}</li>`}
      </ul></div></details>
    </nav>
  </div>
  <div class="footer-colophon"><div class="wrap footer-legal">
    <small>Ready Set Go Kids Amusement Arcade</small>
    ${a('Privacy policy',domain+'/privacy-policy/','footer-privacy')}
    <a class="footer-top" href="#top" aria-label="Back to top" title="Back to top"><span>Back to top</span>${icon('arrow')}</a>
  </div></div>
</footer>`;
}
const widths = JSON.parse(await readFile(new URL('./image-widths.json', import.meta.url),'utf8'));
function sourceSet(file) {
 const full = widths[file];
 const candidates = file === 'jump' ? [360,720,960] : [360,720];
 return candidates.filter(w=>w<full).map(w=>'/assets/'+file+'-'+w+'.webp '+w+'w').concat('/assets/'+file+'.webp '+full+'w').join(', ');
}
function photo(file,alt,extra='',sizes='(max-width:760px) 90vw, 45vw',[width,height]=[880,580]){
 return `<img src="/assets/${file}.webp" srcset="${sourceSet(file)}" sizes="${sizes}" alt="${alt}" width="${width}" height="${height}" loading="lazy" ${extra}>`;
}
const kicker=(text)=>`<p class="kicker">${text}</p>`;
const plain=text=>text.replace(/<[^>]+>/g,'');
const idFor=title=>plain(title).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const textLink=(s,url)=>a(s+' '+icon('arrow'),url,'text-link');
function section(title,body,settings={}){
 const {label='',id=idFor(title),action='',theme=''}=settings;
 return `<section id="${id}" class="block ${theme}"><div class="wrap">${label?kicker(label):''}<div class="section-heading" data-reveal><h2>${title}</h2>${action}</div>${body}</div></section>`;
}
function fieldNotes(title, intro, entries, { id = idFor(title), theme = 'mint', image } = {}) {
 const illustration = image ? photo(image[0], image[1], 'class="field-illustration"', '(max-width:760px) 90vw, 36vw') : '';
 return `<section id="${id}" class="block field-notes ${theme}"><div class="wrap field-layout">
   <div class="field-intro" data-reveal><h2>${title}</h2><p>${intro}</p>${illustration}</div>
   <dl class="field-entries" data-reveal-group>${entries.map(([label, copy]) =>
     '<div><dt>' + label + '</dt><dd>' + copy + '</dd></div>').join('')}</dl>
 </div></section>`;
}
function faq(title,entries){
 return section(title,`<div class="accordions">${entries.map(([q,r])=>`<details><summary>${q}<span aria-hidden="true"></span></summary><p>${r}</p></details>`).join('')}</div>`,{theme:'faq'});
}
function rows(data){return '<dl class="rows">'+data.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')+'</dl>';}
function gridNotes(data){return '<div class="notes" data-reveal-group>'+data.map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join('')+'</div>';}
const zoneStyles = [
 {label:'Climb & slide', symbol:'leaf', tint:'canopy'},
 {label:'Jump & bounce', symbol:'bounce', tint:'sunset'},
 {label:'Make-believe', symbol:'paint', tint:'lagoon'},
 {label:'Neon play', symbol:'spark', tint:'twilight'}
];
function card(zone, index) {
 const [name, description, file, alt, url] = zone;
 const style = zoneStyles[index];
 return a(`<div class="card-image">${photo(file,alt,'','(max-width:950px) 44vw, 23vw')}</div>
   <div class="card-body"><span class="zone-stamp" aria-hidden="true">${icon(style.symbol)}</span>
   <span class="zone-label">${style.label}</span>
   <div class="card-text"><h3>${name}</h3><span class="round-arrow">${icon('diag')}</span></div>
   <p>${description}</p></div>`, url, 'zone-card ' + style.tint);
}
const zoneCards = () => '<div class="cards" data-reveal-group>' + zones.map(card).join('') + '</div>';
function gallery(data){return '<div class="gallery-grid" data-reveal-group>'+data.map(([file,alt,title,desc])=>`<figure>${photo(file,alt)}<figcaption><h3>${title}</h3>${desc?'<p>'+desc+'</p>':''}</figcaption></figure>`).join('')+'</div>';}
const roomPath = room => 'birthday/' + room.slug;
function roomCards() {
 return `<ul class="gallery-grid room-cards" data-reveal-group>${partyRooms.map(room => `
   <li><a class="room-card" href="/${roomPath(room)}/" aria-labelledby="${room.slug}-title ${room.slug}-action">
     ${photo(room.cover, room.alt, '', '(max-width:500px) 90vw, (max-width:760px) 44vw, (max-width:1422px) 30vw, 416px')}
     <div class="room-card-body"><h3 id="${room.slug}-title">${room.name}</h3><p>${room.summary}</p>
       <span class="room-card-action" id="${room.slug}-action">View details ${icon('arrow')}</span>
     </div>
   </a></li>`).join('')}</ul>`;
}
function roomAlbum(room) {
 const pictures = room.photos.map(({file, alt, caption, portrait}) => {
   const sizes = portrait ? '(max-width:760px) 44vw, 30vw' : '(max-width:760px) 90vw, 42vw';
   return `<figure class="${portrait ? 'portrait' : 'landscape'}">
     ${photo('party-rooms/' + file, alt, '', sizes, portrait ? [810,1080] : [1200,800])}
     <figcaption>${caption}</figcaption></figure>`;
 }).join('');
 return `<section id="setting-photos" class="block room-album"><div class="wrap room-album-layout">
   <div class="room-album-copy" data-reveal><h2>${room.albumTitle}</h2><p>${room.albumIntro}</p></div>
   <div class="room-photos" data-reveal-group>${pictures}</div>
 </div></section>`;
}
function feature(label,title,desc,file,alt,cta,url,theme='mint'){
 return `<section id="${idFor(title)}" class="feature ${theme}">
  <div class="wrap feature-grid" data-reveal-group><div class="feature-copy">${kicker(label)}<h2>${title}</h2><p>${desc}</p>${btn(cta,url,'dark')}</div>
  <div class="feature-picture">${photo(file,alt)}</div></div></section>`;
}
const parkHours = [
 { label: 'Monday – Thursday', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday'], opens: '10:00', closes: '20:00' },
 { label: 'Friday &amp; Saturday', dayOfWeek: ['Friday','Saturday'], opens: '10:00', closes: '22:00' },
 { label: 'Sunday', dayOfWeek: ['Sunday'], opens: '09:00', closes: '21:00' }
];
function parkTime(value) {
 const [hours, minutes] = value.split(':');
 const hour = Number(hours);
 return `<time datetime="${value}">${hour % 12 || 12}:${minutes} ${hour < 12 ? 'AM' : 'PM'}</time>`;
}
const hours = rows(parkHours.map(({label, opens, closes}) => [label, `${parkTime(opens)} – ${parkTime(closes)}`]));
const hoursPanel = `<h3 id="opening-hours" tabindex="-1">${icon('clock')}Opening hours</h3>${hours}
  <p class="visit-note">For holiday or private booking hours, ${a('call the park',phone)}.</p>`;
const addressAndMap = `<p>${addr}.</p>${a('Get directions '+icon('diag'),map,'visit-directions')}`;
const visitActions = `<div class="visit-actions">
  ${btn('Tickets &amp; passes','/tickets/','primary','ticket')}
  ${textLink('Birthday parties','/birthday/')}
</div>`;
const visit = `<section id="hours-and-directions" class="visit" aria-label="Hours and directions"><div class="wrap visit-grid" data-reveal>
  <div class="visit-scene">
    <picture class="visit-art">
      <source media="(max-width:600px)" srcset="/assets/story/footer-dusk-mobile.webp">
      <img src="/assets/story/footer-dusk.webp" width="1600" height="800" loading="lazy" decoding="async" alt="">
    </picture>
    <div class="visit-invitation">
      <h2>See you in <em>Al Quoz.</em></h2>
      ${visitActions}
    </div>
  </div>
  <div class="visit-details">
    <div class="visit-hours">${hoursPanel}</div>
    <div class="visit-location">${icon('pin')}<div>${addressAndMap}</div></div>
  </div>
</div></section>`;
const footerVisit = `<section id="hours-and-directions" class="visit footer-visit" aria-label="Hours and directions">
  <div class="lookout">
    <picture class="lookout-art">
      <source media="(max-width:700px)" srcset="/assets/story/lookout-mobile-580.webp 580w, /assets/story/lookout-mobile-1000.webp 1000w" sizes="100vw">
      <img src="/assets/story/lookout-1280.webp" srcset="/assets/story/lookout-1280.webp 1280w, /assets/story/lookout-2172.webp 2172w"
        sizes="100vw" width="2172" height="724" loading="lazy" decoding="async" alt="">
    </picture>
    <div class="lookout-copy" data-reveal>
      <h2><span>See you in</span> <em>Al Quoz.</em></h2>
      ${visitActions}
    </div>
  </div>
  <div class="wrap arrival-guide" data-reveal>
    <div class="visit-hours">${hoursPanel}</div>
    <div class="guide-location">
      <div class="arrival-copy"><h3>${icon('pin')}Getting here</h3>${addressAndMap}</div>
      <figure class="arrival-print">
        <img src="/assets/park-exterior-360.webp" srcset="/assets/park-exterior-360.webp 360w, /assets/park-exterior-720.webp 720w"
          sizes="(max-width:700px) 26vw, 180px" width="1000" height="900" loading="lazy" decoding="async" alt="The Ready Set Go sign on the green warehouse in Al Quoz">
        <figcaption>Look for our sign</figcaption>
      </figure>
    </div>
  </div>
</section>`;
function chapterPanel(key, eyebrow, title, description, actions, extraTitle='') {
 const fullWidth = key === 'party' ? 1882 : 1881;
 const art = '/assets/story/' + key;
 return `<div class="chapter-panel chapter-${key}" data-chapter="${key}">
   <picture class="chapter-art" aria-hidden="true">
     <source type="image/avif" media="(max-width:760px)" srcset="${art}-mobile-520.avif 520w, ${art}-mobile-860.avif 860w" sizes="100vw">
     <source media="(max-width:760px)" srcset="${art}-mobile-520.webp 520w, ${art}-mobile-860.webp 860w" sizes="100vw">
     <img src="${art}-1600.webp" srcset="${art}-1000.webp 1000w, ${art}-1600.webp 1600w, ${art}-${fullWidth}.webp ${fullWidth}w"
       sizes="100vw" width="${fullWidth}" height="836" alt="" fetchpriority="high">
   </picture>
   <div class="wrap chapter-inner"><div class="chapter-copy">
     <div class="chapter-eyebrow">${eyebrow}</div><h1>${title}${extraTitle}</h1>
     <p class="chapter-desc">${description}</p><div class="actions">${actions}</div>
   </div></div>
   <div class="canopy-air" aria-hidden="true"><i></i><i></i><i></i></div>
 </div>`;
}
function subhero(label,title,desc,file,alt,cta,url,chapter){
 const crumbs = `<span class="crumbs">${a('Home','/')} <span>/</span> ${label}</span>`;
 if (chapter) {
   return '<section class="story-stage sub-story">' +
     chapterPanel(chapter, crumbs, title, desc, btn(cta,url,'dark')) + '</section>';
 }
 return `<section class="subhero"><div class="wrap sub-grid">
  <div>${crumbs}<h1>${title}</h1><p>${desc}</p>${btn(cta,url,'dark')}</div>
  <figure class="field-photo">${photo(file,alt,'fetchpriority="high"').replace('loading="lazy"','loading="eager"')}</figure>
 </div></section>`;
}
const parkPhotos = [
 ['jump','Trampoline park','A child jumping with arms outstretched on a trampoline'],
 ['soft-play','Jungle soft play','Bridges and slides inside the jungle play frames'],
 ['birthday','Tropical party room','A decorated birthday table in the tropical room']
];
const tourFile = '/assets/park-tour.mp4?v=1080p';
const tour = `<dialog id="park-film" aria-labelledby="film-title">
 <button type="button" class="film-close" aria-label="Close park tour" autofocus>${icon('close')}</button>
 <div id="tour-player" class="tour-film">
   <header class="tour-intro">
     <p class="tour-place">${icon('pin')} Al Quoz, Dubai</p>
     <h2 id="film-title">Inside <em>Ready Set Go</em></h2>
     <p class="tour-meta">${icon('clock')} 31 seconds <span>1080p</span></p>
     <p id="tour-description">Fly through the jungle play frames, around the spiral slide and over the trampolines.</p>
   </header>
   <div class="tour-screen">
     <video width="1080" height="1920" controls playsinline muted preload="none" data-poster="/assets/park-tour-poster.webp" aria-label="Ready Set Go park tour" aria-describedby="tour-description"></video>
     <p class="tour-error" role="status" hidden>The film couldn’t load. ${a('Open the video',tourFile)}</p>
   </div>
   <button type="button" class="tour-album" data-media="photos" aria-controls="park-photos">
     ${photo(parkPhotos[0][0],'','','(max-width:640px) 70px, 350px')}
     <span>${icon('camera')} Park photos ${icon('arrow')}</span>
   </button>
 </div>
 <div id="park-photos" class="tour-gallery" hidden>
   <header><h2 id="tour-gallery-title">Park photos</h2>
     <button type="button" class="tour-back" data-media="film" aria-controls="tour-player">${icon('play')} Park film</button>
   </header>
   ${parkPhotos.map(([file,caption,alt],index)=>
     `<figure data-park-photo ${index?'hidden':''}>${photo(file,alt,'','(max-width:640px) 94vw, (max-width:900px) 82vw, 850px')}<figcaption>${caption}</figcaption></figure>`).join('')}
   <div class="gallery-controls"><button type="button" id="prev" aria-label="Previous park photo">${icon('prev')}</button>
     <span id="photo-count" aria-live="polite" aria-atomic="true">01 / ${String(parkPhotos.length).padStart(2,'0')}</span>
     <button type="button" id="next" aria-label="Next park photo">${icon('next')}</button></div>
 </div></dialog>`;
const chapterChoices = [
 {key:'jungle', name:'Jungle play', symbol:'leaf', title:'Welcome to <em>the jungle!</em>',
   desc:'Soft play, big bounces and birthday adventures for little explorers in Dubai.',
   actions:btn('Explore play zones','#play-zones','dark') + `<a class="film-link" href="${tourFile}" data-film aria-haspopup="dialog"><span>${icon('play')}</span> Watch park tour</a>`},
 {key:'party', name:'Birthdays', symbol:'cake', title:'Make a wish. <em>Go wild!</em>',
   desc:'Gather the birthday crew for a themed room, a kids’ meal and playtime after the party.',
   actions:btn('Explore birthdays','/birthday/','dark') + textLink('Party enquiry',book)},
 {key:'glow', name:'Glow room', symbol:'spark', title:'Ready Set <em>Glow!</em>',
   desc:'Discover jungle animals in neon colour and games under the blacklights.',
   actions:btn('Inside the glow room','/ready-set-glow/','dark') + textLink('View tickets','/tickets/')}
];
const chapterLocation = icon('pin') + ' Al Quoz, Dubai';
function homeChapter(choice) {
 return chapterPanel(choice.key,chapterLocation,choice.title,choice.desc,choice.actions,
   '<span class="sr"> at Ready Set Go indoor playground in Dubai</span>');
}
const hero = `<section class="story-stage" data-story aria-label="Featured park experiences">
 ${homeChapter(chapterChoices[0])}
 ${chapterChoices.slice(1).map(c=>`<template data-chapter-template="${c.key}">${homeChapter(c)}</template>`).join('')}
 <div class="chapter-picker" role="group" aria-label="Choose a featured experience" hidden>
 ${chapterChoices.map((c,i)=>`<button type="button" data-choice="${c.key}" aria-pressed="${i===0}">${icon(c.symbol)} ${c.name}</button>`).join('')}
 </div><span class="sr" id="chapter-status" aria-live="polite"></span>
 </section>${tour}`;
const facts=`<div class="facts"><div class="wrap facts-grid">${[
 ['ticket','Day passes','From AED 80','/tickets/'],
 ['clock','Opening hours',`Open daily ${icon('down')}`,'#opening-hours','hours-shortcut'],
 ['cake','Birthday parties','From AED 150 / child','/birthday/'],
 ['pin','Find the park','Al Quoz, Dubai',map]
].map(([symbol,label,value,href,css])=>a(`<span class="fact-icon">${icon(symbol)}</span><span><small>${label}</small><strong>${value}</strong></span>`,href,css)).join('')}</div></div>`;
const passOptions = [
 {name:'Day pass', price:'80', unit:'from', info:'All-day admission for a child 89 cm and below. Day passes for children 90 cm and above are AED 169.', link:'Compare day passes', hash:'day-passes'},
 {name:'Group visit', price:'699', unit:'for 5 children', info:'Bring five children of any height for AED 699, or ten children for AED 1,299.', link:'See group prices', hash:'coming-with-a-group'},
 {name:'Membership', price:'399', unit:'from', info:'One month of play from AED 399 for a child 89 cm and below. Three- and twelve-month options are also available.', link:'Compare memberships', hash:'memberships'}
];
const ticketShelf = '<div class="ticket-shelf" data-reveal-group>' + passOptions.map(pass=>
 `<article class="pass-ticket"><div class="pass-top">${icon('ticket')}<h3>${pass.name}</h3></div>
 <p class="pass-price"><span>AED</span> ${pass.price} <small>${pass.unit}</small></p><p>${pass.info}</p>
 <div class="pass-stub">${textLink(pass.link, '/tickets/#'+pass.hash)}</div></article>`).join('') + '</div>';
const firstVisit=section('Your first visit',gridNotes([
 ['Choose a day pass','Entry is priced by your child’s height. '+textLink('Compare passes','/tickets/')],
 ['Come together','Each child needs an accompanying adult. You can read the park waiver before you arrive. '+textLink('Park waiver',waiver)],
 ['Find Block D','Head to the Al Ghurair Warehouse Complex on 4th Street. '+textLink('Map and hours','/contact-us/')]
]),{label:'Before you go',theme:'sand',action:textLink('Browse family guides',guideUrl())});
const familyVisits = `<section id="family-visits" class="block family-visits">
  <div class="wrap family-spread" data-reveal-group>
    <div class="family-quote">
      ${kicker('From visiting families')}
      <h2>Through a <em>parent’s eyes.</em></h2>
      <blockquote><p>“My child especially enjoyed the Role Play area where imagination runs wild and creativity is encouraged.”</p>
        <footer>Alimath Sahanaz</footer></blockquote>
      ${textLink('Step inside role play town','/role-play/')}
    </div>
    <div class="facility-sheet">
      <h3>Between play zones</h3>
      <ul>
        <li>${icon('cup')}<div><strong>Jungle Café</strong><p>Stop for a family meal or coffee. ${a('Browse the menu','/cafe/#full-menu')}.</p></div></li>
        <li>${icon('wifi')}<div><strong>Wi-Fi</strong><p>Ask the team how to connect during your visit.</p></div></li>
        <li>${icon('firstAid')}<div><strong>First aid room</strong><p>A park team member can show you the way.</p></div></li>
      </ul>
    </div>
  </div>
</section>`;
const partyRates = [
 ['Explore', 150, 170, 'compass', 'Room, meal, entertainers and play'],
 ['Adventure', 170, 190, 'leaf', 'Adds decoration, water and a piñata'],
 ['Wild', 200, 220, 'paws', 'Popcorn, balloons and confetti'],
 ['VIP Jungle', 250, 275, 'spark', 'Includes Sky Rider access'],
 ['VIP Exclusive', 279, 299, 'cake', 'Includes a scheduled creative activity']
];
const topics = parkSections({ a, section, fieldNotes, priceTable, textLink, partyRates, map, waiver, phone, parkHours, parkTime });
const home=hero+facts+section('Pick your <em>play zone.</em>',zoneCards(),{label:'Inside the park',action:textLink('All play zones','/play-zones/'),id:'play-zones',theme:'zone-trail'})+
 topics.morning+
 feature('Birthday parties','Make a wish.<br><em>Make it wild.</em>','A private room, a kids’ meal, entertainers and playtime after the party. Compare six themed settings and see what each package includes.','birthday','A decorated tropical birthday table at Ready Set Go','Explore birthday parties','/birthday/','apricot')+
 section('A pass for your <em>family.</em>',ticketShelf,{label:'Tickets & memberships',action:textLink('See all prices','/tickets/'),theme:'pass-section'})+
 feature('Jungle Café','Time for a <em>pit stop.</em>','Pull up a chair for eggs on toast, pizza or a kids’ meal. The café menu includes coffee and fresh juices for a break between play zones.','park-seating','Tables beside the indoor jungle play area','View café menu','/cafe/#full-menu')+
 familyVisits+topics.holidays+firstVisit+faq('Families often ask',[
 ['Can we stay all day?','The day pass covers all-day admission. Check the opening hours for your chosen day.'],
 ['Are there activities besides climbing?','Visit the role play town for creative activities or step into the blacklight glow room. The Sky Rider has its own ride prices and a 107 cm minimum height.'],
 ['How do I check birthday availability?','Use the '+a('birthday enquiry form',book)+' to send your preferred date and your child’s details to the party team.']
 ]);
const pages=[];
function add(path,title,desc,body,image='story/jungle-1600',crumb=''){pages.push({path,title,desc,body,image,crumb});}
add('','Indoor Jungle Playground in Dubai | Ready Set Go','Explore soft play, trampolines, role play and kids’ birthday parties in Al Quoz. Compare day passes, see the park and plan your family’s visit.',home);
const playStyles=[
 ['For a climb','Follow the bridges and take a slide down in jungle soft play.'],
 ['For a story','Choose a role at the fire station, police station or beauty salon.'],
 ['For colour and music','Look for illuminated jungle animals and colourful crafts in Ready Set Glow.']
];
add('play-zones','Kids’ Play Zones in Al Quoz, Dubai | Ready Set Go','Explore four indoor play zones in Al Quoz, find games siblings can play together and compare prices for crafts, face painting and Sky Rider.',
 subhero('Play zones','Find their <em>kind of play.</em>','Take a look around the jungle. Choose a starting point by what your child wants to do today.','soft-play',zones[0][3],'See the zones','#zones')+
 section('Explore the play zones',zoneCards(),{id:'zones'})+
 section('Where to start',gridNotes(playStyles),{label:'Pick a play style',theme:'sand'})+topics.siblings+
 section('Build a playday',rows([['Start with movement','Climb through soft play or head to the trampoline floor.'],['Switch the pace','Take a seated craft break in role play or share a meal at the café.'],['Try an extra','Compare '+a('Sky Rider and day pass prices','/tickets/')+' before adding a ride to your visit.']]),{action:textLink('Follow the two-hour play itinerary',guideUrl('indoor-play-itinerary'))})+topics.activityPrices+firstVisit,'soft-play');
const salonMenu = `<section id="jungle-beauty-salon" class="block salon-section">
  <div class="wrap salon-layout" data-reveal-group>
    <figure class="salon-photo">${photo('salon','Round mirrors, styling stations and a dress-up rail in the purple salon')}</figure>
    <div>${kicker('Role play town')}<h2>Jungle <em>Beauty Salon.</em></h2>
      <p class="salon-intro">Choose a little colour or a full character makeover. Salon activities are priced separately from park entry.</p>
      ${rows([['Mini face painting','AED 20'],['Full face painting','AED 40'],['Manicure','AED 25'],['Pedicure','AED 25'],['Princess makeover','AED 150'],['Superhero makeover','AED 150']])}
    </div>
  </div>
</section>`;
const zoneContent=[
 {title:'Jungle <em>soft play.</em>',intro:'A maze of climbing frames, bridges and slides, with a new route to try each time your explorer reaches the top.',lead:'Through the climbing frames',images:[['soft-play',zones[0][3],'Explore the levels','Spot bridges and slides from the floor before choosing a route.'],['jungle-hangout','A child hanging from the climbing frame','Climb at your own pace','There are places to climb up, hang out and take another turn.']],plan:'A first lap around the jungle',action:textLink('Visiting with a toddler',guideUrl('toddler-play')),steps:[['Look for a starting point','Walk around the outside together and let your child point out a slide or bridge they want to reach.'],['Follow the route','Choose one stretch of the frame, then meet back at floor level before trying another.'],['Make time for a break','The Jungle Café is an option for lunch or a drink between climbs.']],qa:[['How is admission priced?','Day pass prices depend on height. Children 89 cm and below are AED 80, and children 90 cm and above are AED 169.'],['Is Sky Rider a separate activity?','Yes. It has separate ride prices and a minimum height of 107 cm.']],next:1},
 {title:'Trampoline <em>park.</em>',intro:'An interconnected floor of trampolines beside the jungle frames. Stop by for a first bounce or make it the main event of your day.',lead:'On the trampoline floor',images:[['bounce-floor','The linked red and black trampoline beds','Connected jump beds','See how the trampoline beds fit together across the floor.'],['jump','A jumper in the air at Ready Set Go','Room to bounce','Ask the floor team where your child should start.']],plan:'Before the first bounce',steps:[['Find the floor team','Check in with the team at the trampoline entrance for the current instructions.'],['Ask about equipment','Contact the park before your visit if you need details about footwear or suitability for your child.'],['Pick the next stop','Soft play offers climbing and slides. Role play gives children time to draw or dress up.']],qa:[['Can a grown-up leave a child at the park?','Each child needs an accompanying adult during the visit.'],['Where can we take a break?','The Jungle Café serves kids’ meals, breakfast and drinks.']],next:0},
 {title:'Role play <em>town.</em>',intro:'Trade the climbing frame for a fire engine, a police uniform or a paintbrush. Children can choose the part they want to play.',lead:'Around the town',images:[['fire-station','Miniature fire engine in the fire station','Fire station','Find the firetruck and imagine the next rescue.'],['police-station','Children’s police station play area','Police station','Use the props to act out a detective story.'],['role-play','Supplies at the role play art counter','Art studio','Choose a craft and pick your colours at the activity counter.']],plan:'At the craft tables',extra:salonMenu,action:textLink('Compare all craft prices',guideUrl('arts-and-crafts')),steps:[['Ceramic colouring','From AED 15. Pick a ceramic piece and choose the colours.'],['Canvas painting','From AED 20. Start with a blank canvas at the art table.'],['Plush making','Plush toys and plush bags each start at AED 30. Ask which materials are available that day.']],qa:[['Are all creative activities included in admission?','Some art and salon activities have their own prices. Confirm your selection at the activity counter.'],['Is there another creative room?','Ready Set Glow has blacklight artwork, games and music.']],next:3},
 {chapter:'glow',title:'Ready Set <em>Glow!</em>',intro:'Step into a blacklight room of glowing jungle art, neon colours and music. Ask the team what’s happening inside on your visit.',lead:'Under the blacklights',images:[['glow-art','Glowing jungle outlines on the walls','Neon jungle','See the animal outlines glow against the dark walls.'],['glow-table','Tables arranged inside the glow room','Creative space','Look for the activity tables beneath the blacklights.']],plan:'Choosing a glow-room visit',steps:[['Preview the setting','The photographs show the dim room and brightly lit artwork. Share them with your child before you go.'],['Check the activity','Ask the team which games or creative activities are available on the day.'],['Explore in daylight','The role play town offers a different setting for children who enjoy painting and making things.']],qa:[['Is the glow room the same as a Glow Party?','The room is a park play space. A themed event has its own date and booking details, which the events team can confirm.'],['Who can answer questions about the lighting or sound?','Call the park team on '+a('+971 4 229 9989',phone)+' before your visit to discuss your child’s preferences.']],next:2}
];
zones.forEach((z,i)=>{
 const d=zoneContent[i],next=zones[d.next];
 const path = z[4].slice(1,-1);
 add(path,z[0]+' in Dubai | Ready Set Go',d.intro,
 subhero('Play zones',d.title,d.intro,z[2],z[3],'View tickets','/tickets/',d.chapter)+
 section(d.lead,gallery(d.images),{label:'Inside this zone'})+topics[path].activity+
 section(d.plan,gridNotes(d.steps),{theme:'sand',action:d.action})+(d.extra || '')+topics[path].planning+faq('Before you visit',d.qa)+
 feature('Explore another zone',next[0],next[1],next[2],next[3],'Explore this zone',next[4]),z[2]);
});
function priceTable(headers,records,label=headers.join(', ')){
 return '<div class="table-scroll" tabindex="0" role="region" aria-label="'+label+'"><table><thead><tr>'+headers.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+records.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function estimator(kind,fields,initial,note){
 return `<form hidden novalidate class="estimator" data-estimator="${kind}"><div class="estimator-fields">${fields}</div><div class="estimate-total"><span>Estimated total</span><output aria-live="polite">AED ${initial}</output></div><p class="small">${note}</p></form><noscript><p>Use the per-child prices above to calculate your group total, or call the park.</p></noscript>`;
}
const quantity=(name,label,initial,min,price)=>`<label>${label}<input type="number" name="${name}" value="${initial}" min="${min}" placeholder="${min}" step="1" inputmode="numeric"${price === undefined ? '' : ' data-price="'+price+'"'}></label>`;
const ticketsCalc=estimator('tickets',quantity('short','Children 89 cm and below',1,0,dayPass.short)+quantity('tall','Children 90 cm and above',0,0,dayPass.tall),dayPass.short,'Base admission for children. Discounts and optional activities are excluded. Ask the park about adult entry.');
const initialGuests = 10;
const packageChoices = partyRates.map(([name, weekday, weekend, symbol], index) => `
  <label class="package-choice">
    <input type="radio" name="package" value="${weekday},${weekend}" ${index === 0 ? 'checked' : ''}>
    <span class="package-face">
      <span class="package-symbol">${icon(symbol)}</span>
      <span class="package-name">${name}</span>
      <span class="package-price"><span class="weekday-rate">${aed(weekday)}</span><span class="weekend-rate">${aed(weekend)}</span></span>
      <span class="package-check" aria-hidden="true"></span>
    </span>
  </label>`).join('');
const partyCalc = `<form hidden novalidate class="estimator party-planner" data-estimator="party" aria-label="Birthday party budget">
  <div class="party-controls">
    <fieldset class="package-picker"><legend>Party package <small>Price per child</small></legend>
      <div class="package-choices">${packageChoices}</div>
    </fieldset>
    <div class="party-settings">
      <fieldset class="party-days"><legend>Party day</legend>
        <div class="day-choices">
          <label><input type="radio" name="day" value="0" checked><span><span class="day-full">Monday – Thursday</span><abbr class="day-short" title="Monday to Thursday">Mon – Thu</abbr></span></label>
          <label><input type="radio" name="day" value="1"><span><span class="day-full">Friday – Sunday</span><abbr class="day-short" title="Friday to Sunday">Fri – Sun</abbr></span></label>
        </div>
      </fieldset>
      <div class="party-guests">
        <label for="party-guests">Number of children</label>
        <div class="guest-stepper">
          <button type="button" data-guest-step="-1" aria-label="Remove one child">−</button>
          <input id="party-guests" name="guests" type="number" inputmode="numeric" min="1" step="1" placeholder="1" value="${initialGuests}">
          <button type="button" data-guest-step="1" aria-label="Add one child">+</button>
        </div>
      </div>
    </div>
    <p class="party-note">The party team can confirm minimum guest numbers, extras and availability.</p>
  </div>
  <div class="party-receipt">
    <img class="receipt-art" src="/assets/story/party-mobile-520.webp" width="520" height="308" loading="lazy" decoding="async" alt="">
    <div class="receipt-body">
      <p id="party-total-label">Estimated total</p>
      <output aria-labelledby="party-total-label" aria-live="polite" aria-atomic="true">${aed(partyRates[0][1] * initialGuests)}</output>
      <p class="receipt-breakdown" data-party-breakdown>${initialGuests} children × ${aed(partyRates[0][1])}</p>
      ${a('Enquire about a party '+icon('diag'), book, 'receipt-enquiry')}
    </div>
  </div>
</form><noscript><p>Multiply the rate in the ${a('party package table','#party-packages')} by your guest count to estimate your total.</p></noscript>`;
add('tickets','Day Passes, Group Tickets & Memberships | Ready Set Go Dubai','Compare height-based day pass prices, estimate family admission and find group, Sky Rider and membership rates for Ready Set Go Dubai.',
 subhero('Tickets & passes','A day in <em>the jungle.</em>','Admission is based on your child’s height. Compare an all-day visit with group tickets and memberships.','trike-track','Children riding trikes in the park','Compare day passes','#day-passes')+
 section('Day passes',priceTable(['Child’s height','All-day admission'],[['89 cm and below',aed(dayPass.short)],['90 cm and above',aed(dayPass.tall)]])+'<p class="table-note">Each child must be accompanied by an adult. The park lists a '+siblingDiscountPercent+'% sibling discount on day passes.</p>',{label:'Admission'})+
 section('Estimate your day pass total',ticketsCalc,{theme:'sand'})+topics.discount+
 section('Sky Rider prices',priceTable(['Option','Standard','Member'],[['One ride',aed(skyRider.single),aed(skyRider.memberSingle)],['Two rides',aed(skyRider.double),aed(skyRider.memberDouble)]])+'<p class="table-note">Minimum height is '+skyRider.minHeight+' cm. The combined entrance and Sky Rider pass costs '+aed(skyRider.combined)+'.</p>',{action:textLink('Sky Rider height and ticket guide',guideUrl('sky-rider'))})+
 section('Memberships',priceTable(['Pass','Duration','89 cm and below','90 cm and above'],memberships.map(pass=>[pass.name,pass.duration,aed(pass.short),aed(pass.tall)])),{theme:'sand',action:textLink('Compare the cost per visit',guideUrl('play-memberships'))})+
 section('Coming with a group?',rows(groupPasses.map(pass=>[pass.children+' children',aed(pass.price)+', all heights']))+'<p class="table-note">For five children 90 cm and above, individual day passes total AED 845. For five children 89 cm and below, they total AED 400. See '+a('worked examples for mixed-height groups',guideUrl('group-tickets'))+' before choosing a pass.</p>',{action:textLink('Call about group tickets',phone)})+
 topics.spending+faq('Ticket questions',[['Does the day pass have a time limit?','It covers the day of the visit within park opening hours.'],['Can I book a birthday with a group pass?','Birthday packages include party services and have separate prices. '+a('Compare party packages','/birthday/#party-packages')+'.'],['How do I confirm admission or a discount?','Call '+a('+971 4 229 9989',phone)+' for the current terms and any adult admission charges.']]),'trike-track');
const birthdayCoverage = `<section id="what-every-package-includes" class="block birthday-coverage">
  <div class="wrap birthday-spread" data-reveal-group>
    <div class="birthday-intro">
      ${kicker('Birthday parties')}<h2>What every <em>package includes.</em></h2>
      ${textLink('Plan shows and party extras',guideUrl('birthday-party-extras'))}
    </div>
    <figure class="birthday-film">
      <video controls playsinline preload="none" width="480" height="854" poster="/assets/birthday-film-poster.webp"
        aria-label="A birthday at Ready Set Go" aria-describedby="birthday-film-caption" src="/assets/birthday-highlights.mp4">
        ${a('Open the birthday film','/assets/birthday-highlights.mp4')}
      </video>
      <figcaption id="birthday-film-caption"><strong>Birthday highlights</strong><span>28 seconds · Silent film</span>
        Children play, meet the mascots and gather around the birthday cake.</figcaption>
    </figure>
    <dl class="birthday-inclusions">
      <div><dt>${icon('cake')}A room of their own</dt><dd>A private room with lights and sound, digital invitations and a visit from a jungle mascot.</dd></div>
      <div><dt>${icon('spark')}Two party entertainers</dt><dd>The hosts lead a programme of activities for the children.</dd></div>
      <div><dt>${icon('paws')}Food and playtime</dt><dd>Each child gets a kids’ meal and time to explore the park after the party.</dd></div>
    </dl>
  </div>
</section>`;
add('birthday','Kids’ Birthday Parties & Package Prices in Dubai | Ready Set Go','Compare six party settings and five birthday packages, estimate the cost per group and enquire about your preferred date in Al Quoz.',
 subhero('Birthday parties','Birthday <em>adventures!</em>','Pick a party room, compare the weekday and weekend rates, then send your date to the birthday team. Packages start at AED 150 per child.','birthday','Tropical party setting with balloons','Enquire about a party',book,'party')+
 section('Choose a party setting',roomCards(),{label:'Party rooms & settings',action:textLink('Compare the six settings',guideUrl('birthday-party-rooms'))})+
 birthdayCoverage+
 section('Party packages',priceTable(['Per child','Mon – Thu','Fri – Sun','Package details'],partyRates.map(([name,weekday,weekend,,details])=>[name,aed(weekday),aed(weekend),details])),{action:textLink('Compare package inclusions','#birthday-package-inclusions')})+
 section('Estimate your <em>party budget.</em>',partyCalc,{id:'estimate-your-party-budget',theme:'party-budget',action:textLink('Compare package inclusions','#birthday-package-inclusions')})+
 topics.packageDetails+topics.partyMeal+section('Send a party enquiry',gridNotes([['Choose your date','The enquiry form asks when you would like to celebrate. Have a second date in mind if you are flexible.'],['Share your details','Enter the birthday child’s name and age, plus a phone number and email for the organiser.'],['Plan with the team','Ask about your chosen room, guest numbers, timings and any extra activities.']]),{action:textLink('Open enquiry form',book)})+
 faq('Party questions',[['Do rates change at the weekend?','Yes. Friday through Sunday use the weekend rates shown in the package table.'],['Which package includes arts and crafts?','VIP Exclusive lists a choice of ceramic painting, slime making or canvas painting. Ask about the activity schedule for your date.'],['Does an enquiry reserve my date?','The form sends a request to the party team. Contact the team to confirm the room and date.']]),'birthday','Birthday parties');

for (const room of partyRooms) {
 const message = `Hello Ready Set Go, I’m interested in the ${room.name} for a birthday. ${room.question}`;
 const chat = whatsapp + '?text=' + encodeURIComponent(message);
 const crumbs = a('Birthday parties', '/birthday/') + ' <span>/</span> ' + room.name;
 const pricing = room.outdoor
   ? `<h3>What to include in your quote</h3><p>Give the team your preferred outdoor location and guest count. Ask for the cost of the lawn setup, children’s meals, entertainers and any mascot appearance you’d like.</p>
      <p>If you’re also considering an indoor room, you can ${a('compare the park’s indoor package prices','/birthday/#party-packages')}.</p>`
   : `<h3>Indoor package rates per child</h3><p>Each package includes a private room, two entertainers, a kids’ meal and playtime after the party.</p>
      ${priceTable(['Package','Mon – Thu','Fri – Sun'], partyRates.map(([name,weekday,weekend]) => [name,aed(weekday),aed(weekend)]), 'Indoor birthday package rates per child')}
      <p>${a('Compare package inclusions','/birthday/#birthday-package-inclusions')} or ${a('estimate your group total','/birthday/#estimate-your-party-budget')}.</p>`;
 const enquiry = section(room.outdoor ? 'Your outdoor party quote' : 'Package prices and availability',
   `<div class="room-booking">
     <div class="room-prices">${pricing}</div>
     <div class="room-contact"><h3>Discuss the ${room.name}</h3>
       <p>Share your preferred date, the birthday child’s age and how many children and adults are coming. The team can confirm availability, guest limits, timings and the final price.</p>
       <div class="actions">${btn('Ask on WhatsApp', chat, 'dark', 'chat')}${textLink('Birthday enquiry form', book)}</div>
     </div>
   </div>`, {id: 'party-enquiry', theme: 'sand', action: textLink('Compare all six settings',guideUrl('birthday-party-rooms') + '#look-inside-the-party-settings')});
 add(roomPath(room), room.title + ' | Ready Set Go', room.description,
   subhero(crumbs,room.name,room.description,room.cover,room.alt,'Ask on WhatsApp',chat) +
   roomAlbum(room) +
   fieldNotes(room.planTitle,room.planIntro,room.notes,{id:'party-planning'}) +
   enquiry, room.cover, room.name);
}
add('about-us','About the Ready Set Go Indoor Playground | Al Quoz, Dubai','Meet the indoor jungle playground in Al Quoz and explore its play spaces, family facilities, themed birthdays and café.',
 subhero('About us','A jungle in <em>Al Quoz.</em>','Ready Set Go brings climbing, jumping and imaginative play together in a jungle-themed warehouse on 4th Street.','park-families','Families gathered in the indoor jungle playground','Explore the zones','/play-zones/')+
 section('A look around',gallery([['soft-play',zones[0][3],'The play floor','Bridges, climbing routes and slides wind around the jungle.'],['mascots','Children greeting a Ready Set Go mascot','The jungle crew','Mascot appearances are part of the birthday packages.']]))+
 topics.parkStory+section('For the whole family',gridNotes([['Jungle Café','Kids’ meals, full breakfasts, fresh juices and coffee are on the menu.'],['Wi-Fi','The park lists Wi-Fi among its visitor facilities.'],['First aid room','The park has a first aid room. Speak to a team member if you need assistance.']]),{theme:'sand'})+
 feature('Celebrate together','A place for <em>parties.</em>','Party settings range from a tropical jungle to an underwater room. Each birthday package combines the celebration with time to explore.','underwater-party','Underwater-themed birthday room','See party rooms','/birthday/#choose-a-party-setting')+topics.characters+firstVisit,'park-families');
const eventAlbum = [
 ['fourth-anniversary','Guests and staff around the anniversary cake on a confetti-covered floor','Fourth anniversary','Families gathered around the cake to celebrate four years of Ready Set Go.'],
 ['national-day','Performers in a wooden boat on stage with a fishing net and UAE-coloured balloons','UAE National Day 2025','A boat and fishing net set the scene for a performance on the park stage.'],
 ['eid-celebration','Crescent moon, lanterns and green and gold balloons around an Eid Al Adha greeting','Eid Al Adha 2025','A crescent moon and balloon arch welcomed families to the Eid celebration.']
];
const pastShows = [
 ['Magic show','5Lr0YbC1u5U'],['Bubble show','1t0w2a7ahYA'],['Science show','5w9NtgihfUc'],
 ['Puppet show','zlxJGH4rAME'],['Juggling show','rHqJNFe2O9Q'],['Tanoura show','0_AumDfPmJw']
];
function stageRecordings(shows) {
 const embed = id => 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
 const watch = id => 'https://www.youtube.com/shorts/' + id;
 const thumbnail = name => '/assets/stage-shows/' + idFor(name) + '.webp';
 const [first, firstId] = shows[0];
 return `<section id="on-the-park-stage" class="block stage-recordings"><div class="wrap stage-layout">
  <div class="stage-programme"><div data-reveal><h2>On the park <em>stage.</em></h2>
   <p>Watch six performances from our Al Quoz stage.</p></div>
   <ul class="stage-films" aria-label="Recorded shows">${shows.map(([name, id]) =>
    `<li><a href="${attr(embed(id))}" target="stage-player" aria-controls="stage-player" data-watch-url="${watch(id)}" referrerpolicy="strict-origin-when-cross-origin">
     <img src="${thumbnail(name)}" width="64" height="64" loading="lazy" alt=""><span>${name}</span>${icon('play')}</a></li>`
   ).join('')}</ul>
  </div>
  <figure class="stage-reel">
   <div class="stage-screen">
    <img class="stage-poster" src="${thumbnail(first)}" width="648" height="1152" loading="lazy" alt="">
    <iframe id="stage-player" name="stage-player" title="Ready Set Go stage recordings" width="315" height="560"
     allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
    <button type="button" class="stage-play" aria-label="Play ${first}" aria-controls="stage-player" hidden>${icon('play')}</button>
   </div>
   <figcaption hidden><strong aria-live="polite">${first}</strong>
    <a href="${watch(firstId)}">Watch on YouTube ${icon('diag')}</a></figcaption>
  </figure>
 </div></section>`;
}
add('events','Kids’ Events, Camps & Shows in Dubai | Ready Set Go','See photos from past school holiday camps in Al Quoz, watch the park’s stage shows and ask about dates and fees for the next programme.',
 subhero('What’s on','Beyond the <em>playground.</em>','The park has hosted holiday camps, themed parties and family shows. Get the latest dates and session details directly from the events team.','events','Children gathered around a colourful play parachute','Ask about dates',mail+'?subject=Event%20dates')+
 section('Ask about themed events',gridNotes([['Glow Party','Ask about the next glow-themed session, its admission price and activities.'],['K-Pop','Contact the team for dates, timings and availability for the K-Pop event.']]),{label:'From the park’s event listings',action:textLink('Call for availability',phone)})+
 topics.camps+section('From past camps',gallery([['camp-crafts','Children doing crafts at a camp table','Creative sessions','Seasonal camps have included hands-on group activities.'],['sensory','A sensory play activity in the indoor jungle','Sensory play','The park’s event archive includes nature-inspired sensory sessions.']]),{theme:'sand',action:textLink('Read the toddler and sensory play guide',guideUrl('toddler-play'))})+
 section('Celebrations at <em>the park.</em>',gallery(eventAlbum),{id:'celebrations-at-the-park',label:'From the photo archive',theme:'event-album'})+
 stageRecordings(pastShows)+
 topics.performances+faq('Planning an event visit',[['What should I ask before booking?','Confirm the date, start and finish times, age guidance, price and whether park admission is included.'],['Can I organise a private birthday instead?','Yes. See the '+a('birthday packages','/birthday/')+' for themed rooms and per-child prices.']]),'events');
add('cafe','Jungle Café Menu, Kids’ Meals & Prices | Ready Set Go Dubai','Browse the Jungle Café menu in Al Quoz, Dubai. See AED prices for breakfast and coffee, lunch for two children, fresh juices and milkshakes.',
 subhero('Jungle Café','A break between <em>adventures.</em>','Take a seat for a family meal or stop for a coffee between play zones.','park-seating','Seating beside the play structures','Browse the full menu','#full-menu')+
 section('Jungle Café <em>menu.</em>',cafeMenu(icon),{id:'full-menu',theme:'cafe-menu-section'})+
 topics.cafeBreakfast+topics.cafeLunch+topics.cafeDrinks+faq('Café questions',[['Where can I check ingredients or allergies?','Speak with the café team about the ingredients and preparation of your chosen dish before ordering.'],['Is a meal included at a birthday party?','Each birthday package includes a kids’ meal. Ask the party team about menu choices when planning your celebration.']]),'park-seating');
add('contact-us','Plan Your Visit, Opening Hours & Directions | Ready Set Go Dubai','Get directions to Block D on 4th Street in Al Quoz, check daily opening hours and find the participant details to have ready for the park waiver.',
 subhero('Plan your visit','Visit <em>Ready Set Go.</em>','Look for the Ready Set Go sign at Block D in the Al Ghurair Warehouse Complex. The entrance is on 4th Street in Al Quoz Industrial Area 3.','park-exterior','The Ready Set Go sign along the warehouse exterior','Open in Maps',map)+visit+
 topics.directions+firstVisit+
 section('Contact the right team',rows([['Park reception',a('+971 4 229 9989',phone)],['Park mobile',a('+971 56 511 4800',mobile)],['WhatsApp',a('Message Ready Set Go ↗',whatsapp)],['Events and general enquiries',a('info@readysetgo.ae',mail)],['Birthday availability',a('Send your date to the party team ↗',book)]]))+
 section('At the park',gridNotes([['Time for lunch','Review the '+a('Jungle Café menu','/cafe/#full-menu')+' for meals, drinks and kids’ options.'],['Help during your visit','The team can direct you to the first aid room and answer questions about each play zone.'],['Things to do','Browse the '+a('play zone guide','/play-zones/')+' to choose where to start with your child.']]),{theme:'sand'})+
 topics.checkIn+faq('Before setting off',[['Can hours change?','Holidays and private bookings can affect hours. Call the park before visiting on those dates.'],['Can I check access arrangements in advance?','Call the park with questions about arrival, step-free access or specific requirements so the team can advise for your visit.']]),'park-exterior');
addFamilyGuides({add,a,section,fieldNotes,subhero,gridNotes,priceTable,roomCards,photo,textLink,icon,phone,book,waiver,partyRates,parkHours,parkTime});

const location={'@type':'EntertainmentBusiness','@id':domain+'/#park',name:'Ready Set Go',url:domain+'/',image:domain+'/assets/soft-play.webp',telephone:'+97142299989',email:'info@readysetgo.ae',address:{'@type':'PostalAddress',streetAddress:'4th Street, Al Ghurair Warehouse Complex, Block D, Al Quoz Industrial Area 3',addressLocality:'Dubai',addressCountry:'AE'},hasMap:map,openingHoursSpecification:parkHours.map(({dayOfWeek,opens,closes})=>({'@type':'OpeningHoursSpecification',dayOfWeek,opens,closes})),sameAs:[instagram,facebook,youtube,tiktok]};
// Warm a local HTML destination only after the browser detects intent to follow its link.
const navHints = '<script type="speculationrules">'+JSON.stringify({
 prefetch:[{where:{selector_matches:"a[href^='/']:not([href^='//']):not([href^='/assets/']):not([download])"},eagerness:'moderate'}]
})+'</script>';
function sectionNavigation(body) {
 const links = [];
 for (const [, id, content] of body.matchAll(/<section id="([^"]+)"[^>]*>(.*?)<\/section>/gs)) {
   const heading = content.match(/<h2>(.*?)<\/h2>/s);
   if (heading) links.push(a(plain(heading[1].replace(/<br\s*\/?>/gi, ' ')), '#' + id));
 }
 if (!links.length) return '';
 return `<nav class="page-links" aria-label="On this page"><div class="wrap">
  <details class="page-contents"><summary>${icon('book')}On this page${icon('down')}</summary>
   <ul>${links.map(link => '<li>' + link + '</li>').join('')}</ul>
  </details>
  <div class="section-shortcuts">${links.slice(0, 3).join('')}</div>
 </div></nav>`;
}
function render(p,missing=false){
 const path='/'+(p.path?p.path+'/':''),url=domain+path;
 const web={'@type':p.path==='family-guides'?'CollectionPage':'WebPage','@id':url+'#page',url,name:p.title,description:p.desc,about:{'@id':location['@id']}};
 const meta=attr(p.title),description=attr(p.desc);
 const pageNav=nav.replace(/href="([^"]+)"/g,(attribute,href)=>{
  if(path===href) return attribute+' aria-current="page"';
  if(href!=='/' && path.startsWith(href)) return attribute+' aria-current="location"';
  return attribute;
 });
 const guide=p.path && !missing ? sectionNavigation(p.body) : '';
 const body=guide?p.body.replace('</section>','</section>'+guide):p.body;
 const graph=[location,web];
 if(p.path && !missing) {
   const trail=[['Home',domain+'/']];
   const parentPath=p.path.split('/').slice(0,-1).join('/');
   const parent=parentPath && pages.find(page=>page.path===parentPath);
   if(parent) {
     const parentUrl=domain+'/'+parent.path+'/';
     web.isPartOf={'@id':parentUrl+'#page'};
     trail.push([parent.crumb || parent.title.split('|')[0].trim(),parentUrl]);
   }
   const name=p.crumb || p.title.split('|')[0].trim();
   trail.push([name,url]);
   web.breadcrumb={'@id':url+'#breadcrumb'};
   graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:trail.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
 }
 return `<!doctype html>
<html lang="en-AE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }</style>
<title>${meta}</title><meta name="description" content="${description}"><meta name="theme-color" content="#51381f">${missing?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">`}<meta property="og:type" content="website"><meta property="og:site_name" content="Ready Set Go Dubai"><meta property="og:title" content="${meta}"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:image" content="${domain}/assets/${p.image || "trampolines"}.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/logo.webp"><link rel="preload" href="/assets/grandstander.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/dm.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" as="image" type="image/webp" href="/assets/story/entrance-sign.webp"><link rel="preload" as="image" type="image/webp" href="/assets/story/entrance-beam.webp"><link rel="stylesheet" href="/style.css"><script defer src="/site.js"></script>${navHints}${missing?'':'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph})+'</script>'}</head><body id="top" data-page="${p.path || 'home'}"><a class="skip" href="#main">Skip to content</a>${pageNav}<main id="main">${body}</main>${parkFooter(p.path !== 'contact-us')}</body></html>`;
}
await mkdir('dist',{recursive:true});
await cp('assets','dist/assets',{recursive:true});
for(const file of ['style.css','site.js']) await copyFile('src/'+file,'dist/'+file);
for(const p of pages){await mkdir('dist/'+p.path,{recursive:true});await writeFile('dist/'+(p.path?p.path+'/':'')+'index.html',render(p));}
await writeFile('dist/404.html',render({path:'404',title:'Page not found | Ready Set Go',desc:'Return to the Ready Set Go homepage.',body:section('Page not found',btn('Back to the park','/'))},true));
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+domain+'/'+(p.path?p.path+'/':'')+'</loc></url>').join('')+'</urlset>');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n');
console.log('Built '+pages.length+' pages in dist/');
