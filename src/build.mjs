import { mkdir, writeFile, readFile, cp, copyFile } from 'node:fs/promises';
const domain='https://readysetgo.ae';
const book='https://form.jotform.com/252362857505461';
const map='https://goo.gl/maps/WvzEYbcYLCAgRKxQ9';
const addr='Block D, Al Ghurair Warehouse Complex, 4th Street, Al Quoz Industrial Area 3, Dubai';
const shapes={
 play:'<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 cake:'<path d="M3 12h18v8H3zm0 3q3 3 6 0 3 3 6 0 3 3 6 0M7 12V8m5 4V7m5 5V8M7 5l1-2m4 1 1-2m4 3 1-2"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',

 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 diag:'<path d="M6 18 18 6M6 6h12v12"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 ticket:'<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Z"/><path d="M15 6v2m0 3v2m0 3v2"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-3 6-6 3 3-6z"/>',
 camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="3.5"/>',
 menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
 spark:'<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2Z"/>',
 leaf:'<path d="M4 19C0 9 10 4 21 3c-1 12-6 19-15 15m-3 3L15 9"/>',
 prev:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>'
};
function icon(name){return '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+shapes[name]+'</svg>';}
const a=(label,href,css='')=>`<a class="${css}" href="${href}">${label}</a>`;
const btn=(label,href,kind='primary',sym='arrow')=>a(label+' '+icon(sym),href,'btn '+kind);
const logo=a('<img width="245" height="200" alt="Ready Set Go! Home" src="/assets/logo.webp">','/','logo');
const footer=`<footer><div class="wrap foot"><div>${logo}<p>Indoor jungle playground<br>Al Quoz, Dubai</p></div><div><strong>The park</strong>${a('About us','/about-us/')}${a('Play zones','/play-zones/')}${a('Events','/events/')}${a('Jungle Café','/cafe/')}</div><div><strong>Your visit</strong>${a('Tickets & passes','/tickets/')}${a('Birthday parties','/birthday/')}${a('Plan your visit','/contact-us/')}${a('Park waiver',domain+'/rsg-park-waiver/')}</div><div><strong>Get in touch</strong>${a('+971 4 229 9989','tel:+97142299989')}${a('info@readysetgo.ae','mailto:info@readysetgo.ae')}${a('Instagram ↗','https://www.instagram.com/readysetgouae/')}</div></div><div class="wrap copyright">Ready Set Go Kids Amusement Arcade ${a('Privacy policy',domain+'/privacy-policy/')}</div></footer>`;
const zones=[
 ['Jungle soft play','Climb, crawl and find a new route through the jungle.','soft-play','Jungle play frames with bridges and green slides','/soft-play/'],
 ['Trampoline park','Find your bounce on a whole floor of trampolines.','trampolines','Children jumping on the red and black trampolines','/trampoline/'],
 ['Role play town','Dress up, make things and try a new role for the day.','role-play','Art supplies and activity tables in the role play area','/role-play/'],
 ['Ready Set Glow','See your colours light up under the blacklights.','glow-room','Neon jungle drawings on the walls of the glow room','/ready-set-glow/']
];
const nav=`<header class="masthead"><div class="wrap topbar">${logo}<nav id="main-nav" aria-label="Main navigation"><details class="dropdown"><summary>Explore ${icon('down')}</summary><div>${[['All play zones','/play-zones/'],['About the park','/about-us/'],['Jungle Café','/cafe/']].map(x=>a(...x)).join('')}</div></details>${a('Birthday parties','/birthday/')}${a('What’s on','/events/')}${a('Plan your visit','/contact-us/')}</nav><div class="nav-actions">${btn('Tickets & passes','/tickets/','primary','ticket')}<button class="menu-toggle" aria-controls="main-nav" aria-expanded="false" aria-label="Open navigation">${icon('menu')}</button></div></div></header>`;
const phone='tel:+97142299989';
const waiver=domain+'/rsg-park-waiver/';
const mail='mailto:info@readysetgo.ae';
const widths = JSON.parse(await readFile(new URL('./image-widths.json', import.meta.url),'utf8'));
function sourceSet(file) {
 const full = widths[file];
 const candidates = file === 'jump' ? [360,720,960] : [360,720];
 return candidates.filter(w=>w<full).map(w=>'/assets/'+file+'-'+w+'.webp '+w+'w').concat('/assets/'+file+'.webp '+full+'w').join(', ');
}
function photo(file,alt,extra='',sizes='(max-width:760px) 90vw, 45vw'){
 return `<img src="/assets/${file}.webp" srcset="${sourceSet(file)}" sizes="${sizes}" alt="${alt}" width="880" height="580" loading="lazy" ${extra}>`;
}
const kicker=(text)=>`<p class="kicker">${text}</p>`;
const plain=text=>text.replace(/<[^>]+>/g,'');
const idFor=title=>plain(title).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const textLink=(s,url)=>a(s+' '+icon('arrow'),url,'text-link');
function section(title,body,settings={}){
 const {label='',id=idFor(title),action='',theme=''}=settings;
 return `<section id="${id}" class="block ${theme}"><div class="wrap">${label?kicker(label):''}<div class="section-heading"><h2>${title}</h2>${action}</div>${body}</div></section>`;
}
function faq(title,entries){
 return section(title,`<div class="accordions">${entries.map(([q,r])=>`<details><summary>${q}<span aria-hidden="true"></span></summary><p>${r}</p></details>`).join('')}</div>`,{theme:'faq'});
}
function rows(data){return '<dl class="rows">'+data.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')+'</dl>';}
function gridNotes(data){return '<div class="notes">'+data.map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join('')+'</div>';}
const zoneTags=['Climb & slide','Jump & bounce','Make-believe','Neon play'];
const card=z=>a(`<div class="card-image">${photo(z[2],z[3],'','(max-width:950px) 44vw, 22vw')}<span class="zone-label">${zoneTags[zones.indexOf(z)]}</span></div><div class="card-text"><h3>${z[0]}</h3><span class="round-arrow">${icon('diag')}</span></div><p>${z[1]}</p>`,z[4],'zone-card');
const zoneCards=(set=zones)=>'<div class="cards">'+set.map(card).join('')+'</div>';
function gallery(data){return '<div class="gallery-grid">'+data.map(([file,alt,title,desc])=>`<figure>${photo(file,alt)}<figcaption><h3>${title}</h3>${desc?'<p>'+desc+'</p>':''}</figcaption></figure>`).join('')+'</div>';}
function feature(label,title,desc,file,alt,cta,url,theme='mint'){
 return `<section id="${idFor(title)}" class="feature ${theme}"><div class="wrap feature-grid"><div class="feature-copy">${kicker(label)}<h2>${title}</h2><p>${desc}</p>${btn(cta,url,'dark')}</div>${photo(file,alt)}</div></section>`;
}
const hours=rows([['Monday – Thursday','10am – 8pm'],['Friday','10am – 10pm'],['Saturday','Closes 10pm · '+a('Confirm opening time',phone)],['Sunday','9am – 9pm']]);
const visit=`<section id="hours-and-directions" class="visit"><div class="wrap visit-grid"><div>${kicker('Visit us')}<h2>Find us in <em>Al Quoz.</em></h2><p>${addr}.</p>${btn('Get directions',map,'primary','diag')}</div><div><h3>Opening hours</h3>${hours}<p class="small">Holiday and private booking hours may vary. ${a('Call the park',phone)}.</p></div></div></section>`;
function subhero(label,title,desc,file,alt,cta,url){
 return `<section class="subhero"><div class="wrap sub-grid"><div><div class="crumbs">${a('Home','/')} <span>/</span> ${label}</div><h1>${title}</h1><p>${desc}</p>${btn(cta,url,'dark')}</div><figure>${photo(file,alt,'fetchpriority="high"').replace('loading="lazy"','loading="eager"')}</figure></div></section>`;
}
const tour= `<dialog id="park-film" aria-labelledby="film-title"><div class="film-head"><strong id="film-title">Inside Ready Set Go</strong><button class="film-close" aria-label="Close park film">${icon('close')}</button></div><video controls playsinline muted preload="none" aria-label="A visual tour through the play frames, slides and seating area"><source src="/assets/park-tour.mp4" type="video/mp4"></video><p>A 31-second walk through the jungle play frames, slides and seating area.</p></dialog>`;
const hero=`<section class="cover" aria-label="Welcome to Ready Set Go"><img id="hero-photo" src="/assets/jump.webp" srcset="${sourceSet('jump')}" sizes="(max-width:760px) 100vw, 79vw" fetchpriority="high" width="1440" height="900" alt="A child jumping with arms outstretched in the trampoline park"><div class="shade"></div><div class="wrap cover-inner"><div class="cover-copy"><p class="location-pill">${icon('pin')} Al Quoz, Dubai</p><h1>Let them<br><em>run wild.</em><span class="sr"> at Ready Set Go indoor playground in Dubai</span></h1><p class="cover-desc">An indoor jungle for big jumps, little discoveries and birthdays worth roaring about.</p><div class="actions">${btn('Explore the park','#play-zones','primary')}<a class="film-link" href="/assets/park-tour.mp4" data-film><span>${icon('play')}</span> Watch park tour</a></div></div><div class="scene-control"><div class="scene-info"><span class="scene-count" id="photo-count">01 / 03</span><span id="photo-caption" aria-live="polite">Trampoline park</span></div><div class="scene-buttons"><button id="prev" aria-label="Previous park photo">${icon('prev')}</button><button id="next" aria-label="Next park photo">${icon('next')}</button></div></div></div></section>${tour}`;
const facts=`<div class="facts"><div class="wrap facts-grid">${[
 ['ticket','Day passes','From AED 80','/tickets/'],
 ['clock','Opening hours','Open daily','/contact-us/#hours-and-directions'],
 ['cake','Birthday parties','From AED 150 / child','/birthday/'],
 ['pin','Find the park','Al Quoz, Dubai',map]
].map(([i,t,s,url])=>a(`<span class="fact-icon">${icon(i)}</span><span><small>${t}</small><strong>${s}</strong></span>`,url)).join('')}</div></div>`;
const passFacts=[['Day passes','AED 80 for children 89 cm and below. AED 169 for children 90 cm and above.'],['Group visits','Five children for AED 699 or ten for AED 1,299.'],['Memberships','Choose one, three or twelve months of play.']];
const firstVisit=section('Your first visit',gridNotes([
 ['Choose a day pass','Entry is priced by your child’s height. '+textLink('Compare passes','/tickets/')],
 ['Come together','Each child needs an accompanying adult. You can read the park waiver before you arrive. '+textLink('Park waiver',waiver)],
 ['Find Block D','Head to the Al Ghurair Warehouse Complex on 4th Street. '+textLink('Map and hours','/contact-us/')]
]),{label:'Before you go',theme:'sand'});
const home=hero+facts+section('Choose your <em>adventure.</em>',zoneCards(),{label:'Inside the park',action:textLink('All play zones','/play-zones/'),id:'play-zones'})+
 feature('Birthday parties','Make a wish.<br><em>Make it wild.</em>','A private room, a kids’ meal, entertainers and playtime after the party. Compare six themed settings and see what each package includes.','birthday','A decorated tropical birthday table at Ready Set Go','Explore birthday parties','/birthday/','apricot')+
 section('A pass for your family',gridNotes(passFacts),{label:'Tickets & memberships',action:textLink('See all prices','/tickets/')})+
 feature('Jungle Café','Time for a <em>pit stop.</em>','Pull up a chair for eggs on toast, pizza or a kids’ meal. The café menu includes coffee and fresh juices for a break between play zones.','park-seating','Tables beside the indoor jungle play area','View café menu','/cafe/')+
 firstVisit+faq('Families often ask',[
 ['Can we stay all day?','The day pass covers all-day admission. Check the opening hours for your chosen day.'],
 ['Are there activities besides climbing?','Visit the role play town for creative activities or step into the blacklight glow room. The Sky Rider has its own ride prices and a 107 cm minimum height.'],
 ['How do I check birthday availability?','Use the '+a('birthday enquiry form',book)+' to send your preferred date and your child’s details to the party team.']
 ])+visit;
const pages=[];
function add(path,title,desc,body,image='jump'){pages.push({path,title,desc,body,image});}
add('','Indoor Jungle Playground in Dubai | Ready Set Go','Explore soft play, trampolines, role play and kids’ birthday parties in Al Quoz. Compare day passes, see the park and plan your family’s visit.',home);
const admissionLink=textLink('See admission prices','/tickets/');
const playStyles=[
 ['For a climb','Follow the bridges and take a slide down in jungle soft play.'],
 ['For a story','Choose a role at the fire station, police station or beauty salon.'],
 ['For colour and music','Look for illuminated jungle animals and colourful crafts in Ready Set Glow.']
];
add('play-zones','Kids’ Play Zones in Al Quoz, Dubai | Ready Set Go','Compare four indoor play zones for climbers, jumpers and imaginative kids at Ready Set Go Dubai.',
 subhero('Play zones','Find their <em>kind of play.</em>','Take a look around the jungle. Choose a starting point by what your child wants to do today.','soft-play',zones[0][3],'See the zones','#zones')+
 section('Explore the play zones',zoneCards(),{id:'zones'})+
 section('Where to start',gridNotes(playStyles),{label:'Pick a play style',theme:'sand'})+
 section('Build a playday',rows([['Start with movement','Climb through soft play or head to the trampoline floor.'],['Switch the pace','Take a seated craft break in role play or share a meal at the café.'],['Try an extra','Ask about Sky Rider tickets and creative activity prices before adding them to your visit.']]),{action:admissionLink})+firstVisit+visit,'soft-play');
const zoneContent=[
 {title:'Jungle <em>soft play.</em>',intro:'A maze of climbing frames, bridges and slides, with a new route to try each time your explorer reaches the top.',lead:'Through the climbing frames',images:[['soft-play',zones[0][3],'Explore the levels','Spot bridges and slides from the floor before choosing a route.'],['jungle-hangout','A child hanging from the climbing frame','Climb at your own pace','There are places to climb up, hang out and take another turn.']],plan:'A first lap around the jungle',steps:[['Look for a starting point','Walk around the outside together and let your child point out a slide or bridge they want to reach.'],['Follow the route','Choose one stretch of the frame, then meet back at floor level before trying another.'],['Make time for a break','The Jungle Café is an option for lunch or a drink between climbs.']],qa:[['How is admission priced?','Day pass prices depend on height. Children 89 cm and below are AED 80, and children 90 cm and above are AED 169.'],['Is Sky Rider a separate activity?','Yes. It has separate ride prices and a minimum height of 107 cm.']],next:1},
 {title:'Trampoline <em>park.</em>',intro:'An interconnected floor of trampolines beside the jungle frames. Stop by for a first bounce or make it the main event of your day.',lead:'On the trampoline floor',images:[['bounce-floor','The linked red and black trampoline beds','Connected jump beds','See how the trampoline beds fit together across the floor.'],['jump','A jumper in the air at Ready Set Go','Room to bounce','Ask the floor team where your child should start.']],plan:'Before the first bounce',steps:[['Find the floor team','Check in with the team at the trampoline entrance for the current instructions.'],['Ask about equipment','Contact the park before your visit if you need details about footwear or suitability for your child.'],['Pick the next stop','Soft play offers climbing and slides. Role play gives children time to draw or dress up.']],qa:[['Can a grown-up leave a child at the park?','Each child needs an accompanying adult during the visit.'],['Where can we take a break?','The Jungle Café serves kids’ meals, breakfast and drinks.']],next:0},
 {title:'Role play <em>town.</em>',intro:'Trade the climbing frame for a fire engine, a police uniform or a paintbrush. Children can choose the part they want to play.',lead:'Around the town',images:[['fire-station','Miniature fire engine in the fire station','Fire station','Find the firetruck and imagine the next rescue.'],['police-station','Children’s police station play area','Police station','Use the props to act out a detective story.'],['salon','Furnishings in the Jungle Beauty Salon','Jungle Beauty Salon','Ask the salon team about face painting and makeovers.']],plan:'At the craft tables',steps:[['Ceramic colouring','From AED 15. Pick a ceramic piece and choose the colours.'],['Canvas painting','From AED 20. Start with a blank canvas at the art table.'],['Plush making','Plush toys and plush bags each start at AED 30. Ask which materials are available that day.']],qa:[['Are all creative activities included in admission?','Some art and salon activities have their own prices. Confirm your selection at the activity counter.'],['Is there another creative room?','Ready Set Glow has blacklight artwork, games and music.']],next:3},
 {title:'Ready Set <em>Glow.</em>',intro:'Step into a blacklight room of glowing jungle art, neon colours and music. Ask the team what’s happening inside on your visit.',lead:'Under the blacklights',images:[['glow-art','Glowing jungle outlines on the walls','Neon jungle','See the animal outlines glow against the dark walls.'],['glow-table','Tables arranged inside the glow room','Creative space','Look for the activity tables beneath the blacklights.']],plan:'Choosing a glow-room visit',steps:[['Preview the setting','The photographs show the dim room and brightly lit artwork. Share them with your child before you go.'],['Check the activity','Ask the team which games or creative activities are available on the day.'],['Explore in daylight','The role play town offers a different setting for children who enjoy painting and making things.']],qa:[['Is the glow room the same as a Glow Party?','The room is a park play space. A themed event has its own date and booking details, which the events team can confirm.'],['Who can answer questions about the lighting or sound?','Call the park team on '+a('+971 4 229 9989',phone)+' before your visit to discuss your child’s preferences.']],next:2}
];
zones.forEach((z,i)=>{
 const d=zoneContent[i],next=zones[d.next];
 add(z[4].slice(1,-1),z[0]+' in Dubai | Ready Set Go',d.intro,
 subhero('Play zones',d.title,d.intro,z[2],z[3],'View tickets','/tickets/')+
 section(d.lead,gallery(d.images),{label:'Inside this zone'})+
 section(d.plan,gridNotes(d.steps),{theme:'sand'})+faq('Before you visit',d.qa)+
 feature('Explore another zone',next[0],next[1],next[2],next[3],'Explore this zone',next[4])+visit,z[2]);
});
function priceTable(headers,records){
 return '<div class="table-scroll" tabindex="0" role="region" aria-label="'+headers.join(', ')+'"><table><thead><tr>'+headers.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+records.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function estimator(kind,fields,initial,note){
 return `<form hidden class="estimator" data-estimator="${kind}"><div class="estimator-fields">${fields}</div><div class="estimate-total"><span>Estimated total</span><output aria-live="polite">AED ${initial}</output></div><p class="small">${note}</p></form><noscript><p>Use the per-child prices above to calculate your group total, or call the park.</p></noscript>`;
}
const quantity=(name,label,initial,min)=>`<label>${label}<input type="number" name="${name}" value="${initial}" min="${min}" step="1" required inputmode="numeric"></label>`;
const ticketsCalc=estimator('tickets',quantity('short','Children 89 cm and below',1,0)+quantity('tall','Children 90 cm and above',0,0),'80','Base admission for children. Discounts and optional activities are excluded. Ask the park about adult entry.');
const partyRates=[['Explore',150,170],['Adventure',170,190],['Wild',200,220],['VIP Jungle',250,275],['VIP Exclusive',279,299]];
const partyCalc=estimator('party',`<label>Package<select name="package">${partyRates.map(([n,w,e])=>`<option value="${w},${e}">${n}</option>`).join('')}</select></label><label>Party day<select name="day"><option value="0">Monday – Thursday</option><option value="1">Friday – Sunday</option></select></label>`+quantity('guests','Number of children',10,1),'1,500','Package rate × number of children. Ask the party team about minimum numbers, extras and availability.');
add('tickets','Day Passes, Group Tickets & Memberships | Ready Set Go Dubai','Compare height-based day pass prices, estimate family admission and find group, Sky Rider and membership rates for Ready Set Go Dubai.',
 subhero('Tickets & passes','A day in <em>the jungle.</em>','Admission is based on your child’s height. Compare an all-day visit with group tickets and memberships.','trike-track','Children riding trikes in the park','Compare day passes','#day-passes')+
 section('Day passes',priceTable(['Child’s height','All-day admission'],[['89 cm and below','AED 80'],['90 cm and above','AED 169']])+'<p class="table-note">Each child must be accompanied by an adult. The park lists a 10% sibling discount on day passes.</p>',{label:'Admission'})+
 section('Estimate your day pass total',ticketsCalc,{theme:'sand'})+
 section('Sky Rider prices',priceTable(['Option','Standard','Member'],[['One ride','AED 20','AED 15'],['Two rides','AED 35','AED 25']])+'<p class="table-note">Minimum height is 107 cm. The combined entrance and Sky Rider pass costs AED 199.</p>')+
 section('Memberships',priceTable(['Pass','Duration','89 cm and below','90 cm and above'],[['Explore','1 month','AED 399','AED 499'],['Adventure','3 months','AED 599','AED 999'],['Wild','12 months','AED 1,599','AED 1,599'],['VIP Jungle','12 months','AED 1,999','AED 1,999']]),{theme:'sand'})+
 section('Coming with a group?',rows([['Five children','AED 699, all heights'],['Ten children','AED 1,299, all heights']])+'<p class="table-note">For five children 90 cm and above, individual day passes total AED 845. For five children 89 cm and below, they total AED 400. Compare your group’s heights before choosing a pass.</p>',{action:textLink('Call about group tickets',phone)})+
 faq('Ticket questions',[['Does the day pass have a time limit?','It covers the day of the visit within park opening hours.'],['Can I book a birthday with a group pass?','Birthday packages include party services and have separate prices. '+a('Compare party packages','/birthday/#party-packages')+'.'],['How do I confirm admission or a discount?','Call '+a('+971 4 229 9989',phone)+' for the current terms and any adult admission charges.']])+visit,'trike-track');
const rooms=[['Jungle','jungle-party'],['Tropical','birthday'],['Underwater','underwater-party'],['Jurassic Jungle','jurassic-party'],['Winter Wonderland','winter-party'],['Wild Outdoor Party','outdoor-party']];
add('birthday','Kids’ Birthday Parties & Package Prices in Dubai | Ready Set Go','Compare six party settings and five birthday packages, estimate the cost per group and enquire about your preferred date in Al Quoz.',
 subhero('Birthday parties','Their day to <em>go wild.</em>','Pick a party room, compare the weekday and weekend rates, then send your date to the birthday team. Packages start at AED 150 per child.','birthday','Tropical party setting with balloons','Enquire about a party',book)+
 section('Choose a party setting',gallery(rooms.map(([n,f])=>[f,n+' party setting at Ready Set Go',n,''])),{label:'Party rooms & settings'})+
 section('What every package includes',gridNotes([['A room of their own','A private party room with lights and sound, digital invitations and a jungle mascot appearance.'],['People to host the fun','Two party entertainers and a planned entertainment programme for the children.'],['Food and playtime','A kids’ meal for each child, followed by playtime in the park after the party.']]),{theme:'sand'})+
 section('Party packages',priceTable(['Per child','Mon – Thu','Fri – Sun','Package details'],partyRates.map(([n,w,e],i)=>[n,'AED '+w,'AED '+e,['Room, meal, entertainers and play','Adds decoration, water and a piñata','Popcorn, balloons and confetti','Includes Sky Rider access','Includes a scheduled creative activity'][i]])),{action:textLink('Full inclusions','/assets/party-packages.webp')})+
 section('Estimate your party budget',partyCalc,{theme:'apricot'})+
 section('Send a party enquiry',gridNotes([['Choose your date','The enquiry form asks when you would like to celebrate. Have a second date in mind if you are flexible.'],['Share your details','Enter the birthday child’s name and age, plus a phone number and email for the organiser.'],['Plan with the team','Ask about your chosen room, guest numbers, timings and any extra activities.']]),{action:textLink('Open enquiry form',book)})+
 faq('Party questions',[['Do rates change at the weekend?','Yes. Friday through Sunday use the weekend rates shown in the package table.'],['Which package includes arts and crafts?','VIP Exclusive lists a choice of ceramic painting, slime making or canvas painting. Ask about the activity schedule for your date.'],['Does an enquiry reserve my date?','The form sends a request to the party team. Contact the team to confirm the room and date.']])+visit,'birthday');
add('about-us','About the Ready Set Go Indoor Playground | Al Quoz, Dubai','Meet the indoor jungle playground in Al Quoz and explore its play spaces, family facilities, themed birthdays and café.',
 subhero('About us','A jungle in <em>Al Quoz.</em>','Ready Set Go brings climbing, jumping and imaginative play together in a jungle-themed warehouse on 4th Street.','park-families','Families gathered in the indoor jungle playground','Explore the zones','/play-zones/')+
 section('A look around',gallery([['soft-play',zones[0][3],'The play floor','Bridges, climbing routes and slides wind around the jungle.'],['mascots','Children greeting a Ready Set Go mascot','The jungle crew','Mascot appearances are part of the birthday packages.']]))+
 section('For the whole family',gridNotes([['Jungle Café','Kids’ meals, full breakfasts, fresh juices and coffee are on the menu.'],['Wi-Fi','The park lists Wi-Fi among its visitor facilities.'],['First aid room','The park has a first aid room. Speak to a team member if you need assistance.']]),{theme:'sand'})+
 feature('Celebrate together','A place for <em>parties.</em>','Party settings range from a tropical jungle to an underwater room. Each birthday package combines the celebration with time to explore.','underwater-party','Underwater-themed birthday room','See party rooms','/birthday/')+firstVisit+visit,'park-families');
add('events','Kids’ Events, Camps & Shows in Dubai | Ready Set Go','Explore the types of camps, shows and special events hosted at Ready Set Go. Contact the park for dates, age guidance and availability.',
 subhero('What’s on','Beyond the <em>playground.</em>','The park has hosted holiday camps, themed parties and family shows. Get the latest dates and session details directly from the events team.','events','Children gathered around a colourful play parachute','Ask about dates',mail+'?subject=Event%20dates')+
 section('Ask about themed events',gridNotes([['Glow Party','Ask about the next glow-themed session, its admission price and activities.'],['K-Pop','Contact the team for dates, timings and availability for the K-Pop event.']]),{label:'From the park’s event listings',action:textLink('Call for availability',phone)})+
 section('From past camps',gallery([['camp-crafts','Children doing crafts at a camp table','Creative sessions','Seasonal camps have included hands-on group activities.'],['sensory','A sensory play activity in the indoor jungle','Sensory play','The park’s event archive includes nature-inspired sensory sessions.']]),{theme:'sand'})+
 section('On the park stage',gridNotes([['Magic and bubbles','Magic and bubble shows feature in the park’s past programme.'],['Science and puppets','Science demonstrations and puppet shows have also been hosted here.'],['Seasonal celebrations','Families have gathered at the park for Eid, UAE National Day and Halloween events.']]))+
 faq('Planning an event visit',[['What should I ask before booking?','Confirm the date, start and finish times, age guidance, price and whether park admission is included.'],['Can I organise a private birthday instead?','Yes. See the '+a('birthday packages','/birthday/')+' for themed rooms and per-child prices.']])+visit,'events');
const menuNames=['Breakfast','Appetizers','Salads','Burgers','Wraps','Mains','Mains-2','Pizzas','Pastas','Kids-Meal','Milkshakes','Fresh-Juices','Hot-Drinks'];
add('cafe','Jungle Café Menu, Kids’ Meals & Prices | Ready Set Go Dubai','Browse kids’ meals, breakfast, pizza and coffee prices at the Jungle Café in Al Quoz. Open the full café menu by category.',
 subhero('Jungle Café','A break between <em>adventures.</em>','Take a seat for a family meal or stop for a coffee between play zones. Browse the kids’ favourites and the full menu below.','park-seating','Seating beside the play structures','Browse the full menu','#full-menu')+
 section('For little appetites',priceTable(['Kids’ meal','On the plate','Price'],[['Jungle Adventure Combo','Nuggets, mini pizza, fries and juice','AED 45'],['Monkey Munch Nuggets','Six nuggets, fries and juice','AED 40'],['Mighty Gorilla Pizza','Mini pizza, fries and juice','AED 35'],['Panda Cheesy Mac','Macaroni and cheese','AED 30']]),{label:'From the kids’ menu'})+
 section('Breakfast, lunch and a coffee',gridNotes([['Breakfast','Eggs on sourdough with greens are AED 35. French toast with berries and mascarpone is AED 40.'],['Pizza to share','The tomato and cheese pizza is AED 50. Chicken and four-cheese pizzas are AED 55 each.'],['At the coffee counter','An espresso is AED 14, an americano is AED 18, and a latte, cappuccino or flat white is AED 20.']]),{theme:'sand'})+
 section('The full menu','<div class="menu-links">'+menuNames.map(n=>textLink(n.replace('-2',' (continued)').replaceAll('-',' '),'/assets/menu-'+n+'.webp')).join('')+'</div>',{id:'full-menu'})+
 faq('Café questions',[['Where can I check ingredients or allergies?','Speak with the café team about the ingredients and preparation of your chosen dish before ordering.'],['Is a meal included at a birthday party?','Each birthday package includes a kids’ meal. Ask the party team about menu choices when planning your celebration.']])+visit,'park-seating');
add('contact-us','Plan Your Visit, Opening Hours & Directions | Ready Set Go Dubai','Find Ready Set Go at Block D in Al Quoz, check opening times, plan a first visit and contact the right team.',
 subhero('Plan your visit','See you in <em>Al Quoz.</em>','Look for the Ready Set Go sign at Block D in the Al Ghurair Warehouse Complex. The entrance is on 4th Street in Al Quoz Industrial Area 3.','park-exterior','The Ready Set Go sign along the warehouse exterior','Open in Maps',map)+visit+
 firstVisit+
 section('Contact the right team',rows([['Tickets and opening hours',a('+971 4 229 9989',phone)],['Events and general enquiries',a('info@readysetgo.ae',mail)],['Birthday availability',a('Send your date to the party team ↗',book)]]))+
 section('At the park',gridNotes([['Time for lunch','Review the '+a('Jungle Café menu','/cafe/')+' for meals, drinks and kids’ options.'],['Help during your visit','The team can direct you to the first aid room and answer questions about each play zone.'],['Things to do','Browse the '+a('play zone guide','/play-zones/')+' to choose where to start with your child.']]),{theme:'sand'})+
 faq('Before setting off',[['Can hours change?','Holidays and private bookings can affect hours. Call before travelling on those dates or for Saturday’s opening time.'],['Can I check access arrangements in advance?','Call the park with questions about arrival, step-free access or specific requirements so the team can advise for your visit.']]),'park-exterior');
const location={'@type':'EntertainmentBusiness','@id':domain+'/#park',name:'Ready Set Go',url:domain+'/',image:domain+'/assets/soft-play.webp',telephone:'+97142299989',email:'info@readysetgo.ae',address:{'@type':'PostalAddress',streetAddress:'4th Street, Al Ghurair Warehouse Complex, Block D, Al Quoz Industrial Area 3',addressLocality:'Dubai',addressCountry:'AE'},hasMap:map,openingHoursSpecification:[[['Monday','Tuesday','Wednesday','Thursday'],'10:00','20:00'],[['Friday'],'10:00','22:00'],[['Sunday'],'09:00','21:00']].map(([dayOfWeek,opens,closes])=>({'@type':'OpeningHoursSpecification',dayOfWeek,opens,closes})),sameAs:['https://www.instagram.com/readysetgouae/','https://www.facebook.com/readysetgouae/']};
function render(p,missing=false){
 const path='/'+(p.path?p.path+'/':''),url=domain+path;
 const web={'@type':'WebPage','@id':url+'#page',url,name:p.title,description:p.desc,about:{'@id':location['@id']}};
 const meta=p.title.replaceAll('&','&amp;');
 const anchors=[...p.body.matchAll(/<section id="([^"]+)"[^>]*>.*?<h2>(.*?)<\/h2>/gs)].slice(0,5);
 const guide=p.path && !missing && anchors.length ? '<nav class="page-links" aria-label="On this page"><div class="wrap"><strong>On this page</strong>'+anchors.map(([,id,name])=>a(plain(name),'#'+id)).join('')+'</div></nav>' : '';
 const body=guide?p.body.replace('</section>','</section>'+guide):p.body;
 const graph=[location,web];
 if(p.path && !missing) graph.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:domain+'/'},{'@type':'ListItem',position:2,name:p.title.split('|')[0].trim(),item:url}]});
 return `<!doctype html>
<html lang="en-AE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${meta}</title><meta name="description" content="${p.desc}"><meta name="theme-color" content="#faf8ee">${missing?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">`}<meta property="og:type" content="website"><meta property="og:site_name" content="Ready Set Go Dubai"><meta property="og:title" content="${meta}"><meta property="og:description" content="${p.desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${domain}/assets/${p.image || "trampolines"}.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/logo.webp"><link rel="preload" href="/assets/bricolage.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css"><script defer src="/site.js"></script>${missing?'':'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph})+'</script>'}</head><body><a class="skip" href="#main">Skip to content</a>${nav}<main id="main">${body}</main>${footer}</body></html>`;
}
await mkdir('dist',{recursive:true});
await cp('assets','dist/assets',{recursive:true});
for(const file of ['style.css','site.js']) await copyFile('src/'+file,'dist/'+file);
for(const p of pages){await mkdir('dist/'+p.path,{recursive:true});await writeFile('dist/'+(p.path?p.path+'/':'')+'index.html',render(p));}
await writeFile('dist/404.html',render({path:'404',title:'Page not found | Ready Set Go',desc:'Return to the Ready Set Go homepage.',body:section('Page not found',btn('Back to the park','/'))},true));
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+domain+'/'+(p.path?p.path+'/':'')+'</loc></url>').join('')+'</urlset>');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n');
console.log('Built '+pages.length+' pages in dist/');
