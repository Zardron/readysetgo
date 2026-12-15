import { aed, dayPass, groupPasses, memberships, skyRider } from './admission.mjs';

export const guideUrl = (slug = '') => '/family-guides/' + (slug ? slug + '/' : '');

export const partyRooms = [
  ['Jungle', 'jungle-party', 'A projection screen framed by greenery in the Jungle room', 'The screen faces a floor surrounded by foliage, with bench seating along the sides. Ask about using the screen if you have a birthday slideshow.'],
  ['Tropical', 'birthday', 'A long table with bright place settings beside a tropical mural', 'Palm murals and bright colours run alongside the long party table. A good room to shortlist if your child wants a jungle theme with a colourful lunch setting.'],
  ['Underwater', 'underwater-party', 'Fish and sea creatures painted on the blue party-room walls', 'Sea creatures surround the room. Show this photo to children who would choose an ocean adventure over a jungle setting.'],
  ['Jurassic Jungle', 'jurassic-party', 'Dinosaur and safari vehicle artwork around the Jurassic Jungle party table', 'Dinosaurs and a painted safari vehicle set the scene. The wall art gives dinosaur fans a ready-made backdrop for family photos.'],
  ['Winter Wonderland', 'winter-party', 'Pale blue walls and a snowy window scene in Winter Wonderland', 'An icy palette and snowy window scene make this an indoor option for a winter-themed party at any time of year.'],
  ['Wild Outdoor Party', 'outdoor-party', 'A party table on the lawn surrounded by trees', 'The table sits on a lawn among trees. Ask about shade at your party time and which indoor option is available if the weather changes.']
];

const play = 'Play at the park';
const tickets = 'Tickets and repeat visits';
const birthdays = 'Birthday planning';
const groupThemes = { [play]: '', [tickets]: 'sand', [birthdays]: 'mint' };

export function addFamilyGuides({ add, a, section, fieldNotes, subhero, gridNotes, priceTable, gallery, photo, textLink, icon, phone, book, waiver, partyRates, parkHours, parkTime }) {
  const parkNumber = a('+971 4 229 9989', phone);
  const note = text => '<p class="table-note guide-note">' + text + '</p>';
  const dayCost = (children, taller) => (children - taller) * dayPass.short + taller * dayPass.tall;
  const [fiveChildPass, tenChildPass] = groupPasses;
  const [monthlyPass, quarterlyPass, wildPass, vipPass] = memberships;
  const groupComparisons = groupPasses.map(({children, price}) => {
    const firstSaving = Math.floor((price - children * dayPass.short) / (dayPass.tall - dayPass.short)) + 1;
    const examples = [0, firstSaving - 1, firstSaving, children].map(taller => {
      const individual = dayCost(children, taller);
      const saving = individual - price;
      const cheaper = saving === 0 ? 'Same price' : (saving > 0 ? 'Group ticket' : 'Day passes') + ' by ' + aed(Math.abs(saving));
      return [taller + ' of ' + children, aed(individual), cheaper];
    });
    const name = 'Group of ' + children;
    return '<article><h3>' + name + '</h3><p class="group-rate">' + aed(price) + ' group ticket</p>' +
      priceTable(['Taller children', 'Day passes', 'Lower total'], examples, name + ' price comparison') +
      '<p>The group ticket costs less with <strong>' + firstSaving + ' or more</strong> children in the taller band.</p></article>';
  }).join('');

  const guides = [
    {
      slug: 'indoor-play-itinerary', group: play, name: 'An indoor play itinerary',
      title: 'Indoor Play Itinerary for Kids in Al Quoz, Dubai',
      heading: 'Your indoor <em>play itinerary.</em>',
      desc: 'Plan a family afternoon in Al Quoz with a suggested two-hour route through soft play, role play and the Jungle Café, plus options for mixed ages.',
      summary: 'A two-hour route with a first climb, a make-believe stop and time for lunch.',
      image: 'jungle-hangout', alt: 'A child hanging upside down inside the jungle climbing frame',
      cta: ['Follow the route', '#two-hours-at-the-park'],
      body: section('Two hours at the park',
        '<ol class="play-route" data-reveal-group>' + [
          ['First 15 minutes', 'Get your bearings', 'Check in together, pick a meeting point and look at the frames from the floor. Let each child choose one thing they want to do before lunch.'],
          ['Next 40 minutes', 'Pick a movement stop', 'Choose the ' + a('jungle climbing frames', '/soft-play/') + ' for bridges and slides or the ' + a('trampoline floor', '/trampoline/') + ' for bouncing. Ask the floor team which area suits each child.'],
          ['Next 30 minutes', 'Let the children lead a story', 'Try the fire station or police station in ' + a('role play town', '/role-play/') + '. For children who like making things, choose one craft and check its price before settling in.'],
          ['Last 35 minutes', 'Break for lunch or go round again', 'Share lunch at the ' + a('Jungle Café', '/cafe/') + ' or spend the time on your favourite zone. The day pass covers your visit until closing, so this suggested route can stretch around your family.']
        ].map(([time, title, text]) => '<li><span>' + time + '</span><div><h3>' + title + '</h3><p>' + text + '</p></div></li>').join('') + '</ol>') +
        section('Adapt the route to your family', gridNotes([
          ['With a toddler', 'Start together at floor level and leave time to repeat one familiar activity. The ' + a('toddler visit guide', guideUrl('toddler-play')) + ' also covers the park’s sensory class.'],
          ['With a maker', 'Swap a movement stop for a craft. The ' + a('craft price guide', guideUrl('arts-and-crafts')) + ' gives starting prices for small projects so you can budget ahead.'],
          ['With different ages', 'Each child needs an accompanying adult. Agree who will stay with each child if your group splits between the trampolines and role play.']
        ]), {theme: 'sand'}) +
        section('Budget for a two-child afternoon', note('For one child 89 cm and below and one 90 cm and above, full-price child admission comes to <strong>' + aed(dayCost(2, 1)) + '</strong>. Meals and paid activities are extra. The park advertises a sibling discount on day passes. Ask the team how it applies to your family.'), {action: textLink('Estimate your admission', '/tickets/#estimate-your-day-pass-total')}) +
        fieldNotes('Only have an hour for indoor play?', 'Keep one main activity and one short stop. This suggested hour works well if your family has lunch plans elsewhere in Al Quoz.', [
          ['First 35 minutes', 'Allow the first ten minutes to check in and choose a landmark. Spend the next 25 at your child’s first choice, whether that is the climbing frames or a story at the miniature fire station.'],
          ['Last 25 minutes', 'Let your child repeat their favourite part, then leave time for a drink, collecting your things and meeting your lift. If they want to start a craft, ask how long the project needs before choosing it.']
        ], {theme: 'mint', id:'one-hour-indoor-play'}) +
        section('When to start a two-hour evening visit', priceTable(['Visiting day', 'Start playing by', 'Regular closing time'], parkHours.map(({label, closes}) => {
          const [hour, minutes] = closes.split(':');
          return [label, parkTime(String(Number(hour) - 2).padStart(2, '0') + ':' + minutes), parkTime(closes)];
        })) + note('These times count back two hours from regular closing. Arrive earlier for check-in. Confirm the ' + a('day’s hours with reception', '/contact-us/#hours-and-directions') + ' for a holiday or a private booking.'), {theme:'sand'})
    },
    {
      slug: 'toddler-play', group: play, name: 'Visiting with a toddler',
      title: 'Toddler Activities & Sensory Play in Dubai',
      heading: 'A toddler’s <em>first visit.</em>',
      desc: 'Visit Ready Set Go in Al Quoz with a toddler. See height-based day pass prices, what the Play on Tray sensory class costs and what to ask before coming.',
      summary: 'Compare a regular play visit with a Play on Tray sensory session.',
      image: 'sensory', alt: 'A miniature garden arranged on a sensory activity tray at the park',
      cta: ['Compare visit options', '#choose-your-visit'],
      body: section('Choose your visit', priceTable(['Visit option', 'Price', 'What to plan for'], [
        ['Day pass, 89 cm and below', aed(dayPass.short), 'All-day admission within park hours. You can plan a short first visit around your child’s routine.'],
        ['Day pass, 90 cm and above', aed(dayPass.tall), 'The park uses height for the ticket price. Ask the team which activities suit your child.'],
        ['Play on Tray sensory class', 'AED 99 per child', 'The class poster lists 10:00 AM to 1:00 PM and coffee for mums. Call for the next session date and ask whether the fee covers park entry.']
      ]) + note('Have a date in mind for sensory play? Call ' + parkNumber + ' before travelling.')) +
        section('A gentle first lap', gridNotes([
          ['Start side by side', 'Walk around the outside of the play frames with your toddler. Ask the floor team to point out a suitable place to begin, then try a short stretch together.'],
          ['Follow their attention', 'A child who likes make-believe might enjoy watching the fire station or exploring a familiar role with you. A child who likes textures may prefer a scheduled sensory session.'],
          ['Plan a stopping point', 'Pick a time for a drink or meal before moving on. Check the ' + a('Jungle Café menu', '/cafe/#full-menu') + ' if you want to plan lunch around a favourite dish.']
        ]), {theme: 'mint'}) +
        fieldNotes('Inside a Play on Tray sensory session', 'The park has photographed a miniature garden laid out on a tray. It gives parents an idea of the scale of a sensory activity their toddler can explore with them.', [
          ['Follow one detail', 'With a garden-themed tray, for example, let your child point to a leaf or a tiny plant. Name what they notice and give them time to choose the next thing. Materials and themes can vary between sessions.'],
          ['Check the session for your child', 'The advertised class window is 10 AM to 1 PM. Ask which ages the next tray suits, when families should arrive and whether you can join for just part of the session. The ' + a('park events page', '/events/') + ' has the events team’s contact link.']
        ], {id:'play-on-tray-sensory-session',theme:'sand'}) +
        section('Before you leave home', note('Measure your child for the day pass, read the ' + a('park waiver', waiver) + ' and plan for an adult to accompany each child. For a morning visit, check the ' + a('opening hours for your day', '/contact-us/#hours-and-directions') + '. Sunday opens at 9:00 AM. A class has its own start time.'), {action: textLink('Find the Al Quoz entrance', '/contact-us/')}) +
        fieldNotes('Visiting with a toddler and an older sibling', 'Choose a shared first stop, then plan how each child will spend the rest of the morning. A pretend call at the fire station gives one child a speaking part and the other something to watch.', [
          ['If both children have day passes', 'A child in each height band comes to ' + aed(dayCost(2,1)) + ' at full price. Ask which ticket qualifies for the ' + a('sibling discount', '/tickets/#sibling-discount') + '.'],
          ['If one child attends sensory play', 'Ask the organiser where the accompanying adult stays during class. If the older child will play elsewhere, arrange who will accompany them and confirm their entry charge when you book.']
        ], {theme:'mint'})
    },
    {
      slug: 'arts-and-crafts', group: play, name: 'Arts and crafts prices',
      title: 'Kids’ Arts and Crafts in Al Quoz, Dubai',
      heading: 'Arts and crafts <em>for kids.</em>',
      desc: 'Compare ceramic colouring, canvas painting, slime and plush making for kids in Al Quoz. See craft prices and worked examples with park admission.',
      summary: 'Choose a painting, slime or plush project and work out the cost with admission.',
      image: 'role-play', alt: 'A child and adult working at the park’s craft counter',
      cta: ['See the craft prices', '#at-the-craft-counter'],
      body: section('At the craft counter', priceTable(['Project', 'Activity price', 'What your child can choose'], [
        ['Ceramic colouring', 'From AED 15', 'Pick a ceramic piece to colour.'],
        ['Canvas painting', 'From AED 20', 'Choose a canvas project to paint.'],
        ['Plush toy or plush bag', 'From AED 30 each', 'Decide between a soft toy and a bag.'],
        ['Slime making', 'AED 35', 'Try a hands-on mixing activity.'],
        ['Foam bead colouring', 'AED 35', 'Choose a bead-colouring project.'],
        ['Acrylic drip painting', 'From AED 150', 'Check the size and price of the piece at the counter.']
      ]) + note('For projects with a starting price, the final cost depends on the piece you choose. If your child prefers face paint or a makeover, see the ' + a('Jungle Beauty Salon price list', '/role-play/#jungle-beauty-salon') + '.')) +
        section('Three ways to budget', gridNotes([
          ['A small first project', 'For a child 89 cm and below, a day pass plus the least expensive ceramic option starts at ' + aed(dayPass.short + 15) + '.'],
          ['A canvas after play', 'For a child 90 cm and above, a day pass plus canvas painting starts at ' + aed(dayPass.tall + 20) + '.'],
          ['Two children making plush toys', 'Two starting-price plush projects come to AED 60 for crafts alone. Add a day pass for each child using their height.']
        ]) + note('Examples use full-price child admission. Ask the counter which materials are available that day.'), {theme: 'sand', action: textLink('Check your day pass total', '/tickets/#estimate-your-day-pass-total')}) +
        fieldNotes('Choosing between ceramic, canvas and drip painting', 'Start with the surface your child wants to paint. A ceramic shape gives them an outline to colour, a canvas leaves the picture up to them, and drip painting lets the poured colour make the pattern.', [
          ['If they like to draw their own picture', 'Choose a canvas, then agree on its size and price at the counter. For a first painting, a single subject such as one of the jungle animals is an easy place to begin.'],
          ['If they want to paint an object', 'Look at the ceramic pieces and the objects offered for acrylic drip painting. Ask how the finished piece dries and travels before choosing it, especially if you are heading straight home afterwards.']
        ], {theme:'mint'}) +
        section('Making things at a birthday', note('For a planned group activity, the VIP Exclusive birthday package lists a scheduled choice of ceramic painting, slime making or canvas painting. If you want a craft with another package, ask for a station quote with your guest count. See the ' + a('birthday extras guide', guideUrl('birthday-party-extras')) + ' for what to ask.'), {action: textLink('Explore role play town', '/role-play/')}) +
        section('A craft budget for two children', priceTable(['One project per child', 'Combined activity price'], [
          ['One ceramic and one canvas', 'From AED 35'],
          ['One plush bag and one slime project', 'From AED 65'],
          ['Slime making and foam bead colouring', 'AED 70']
        ]) + note('These examples cover the projects. A larger ceramic, canvas or plush piece may change the price. Add each child’s ' + a('park admission by height', '/tickets/#day-passes') + ' to work out the visit total.'), {theme:'sand'})
    },
    {
      slug: 'sky-rider', group: play, name: 'Sky Rider tickets and height',
      title: 'Sky Rider Height Requirement & Ride Prices in Dubai',
      heading: 'Sky Rider <em>tickets.</em>',
      desc: 'Check the 107 cm Sky Rider height requirement at Ready Set Go Dubai and compare single rides, two-ride prices, member rates and the combined entry pass.',
      summary: 'Check the 107 cm minimum and compare ride tickets with the combined pass.',
      image: 'soft-play', alt: 'A view across the indoor jungle play floor in Al Quoz',
      cta: ['Compare ride tickets', '#choose-a-ride-ticket'],
      body: section('Measure before you buy', note('The minimum height for Sky Rider is <strong>' + skyRider.minHeight + ' cm</strong>, including on the combined pass. A child who is 100 cm tall pays the 90 cm and above day rate and is still below the ride minimum. At 107 cm, ask the ride team about the remaining participation requirements.')) +
        section('Choose a ride ticket', priceTable(['Ride option', 'Standard price', 'Member price'], [
          ['One ride', aed(skyRider.single), aed(skyRider.memberSingle)],
          ['Two rides', aed(skyRider.double), aed(skyRider.memberDouble)]
        ]) + note('Have entrance already? Two standard rides bought together save ' + aed(2 * skyRider.single - skyRider.double) + ' compared with buying two single rides. The separate entrance and Sky Rider bundle is ' + aed(skyRider.combined) + '. Confirm how many rides it includes when choosing your ticket.'), {theme: 'sand'}) +
        section('Work out a day at the park', gridNotes([
          ['Entry plus one ride', 'For a child who meets the ride minimum, the ' + aed(dayPass.tall) + ' day pass and a single standard ride come to ' + aed(dayPass.tall + skyRider.single) + '.'],
          ['Entry plus two rides', 'The same day pass with a standard two-ride ticket comes to ' + aed(dayPass.tall + skyRider.double) + '. Compare this with the ride count quoted for the bundle.'],
          ['Visiting with a member', 'Use the member ride rates if your pass qualifies. For a group with different heights, decide which children can ride before adding ride tickets.']
        ]), {action: textLink('See all admission options', '/tickets/')}) +
        section('What does a second Sky Rider ride cost?', priceTable(['Ticket type', 'Extra cost to choose two rides upfront', 'Saving against two single rides'], [
          ['Standard', aed(skyRider.double - skyRider.single), aed(2 * skyRider.single - skyRider.double)],
          ['Member', aed(skyRider.memberDouble - skyRider.memberSingle), aed(2 * skyRider.memberSingle - skyRider.memberDouble)]
        ]) + note('Compare tickets for the same rider before paying. If two eligible members each buy a two-ride ticket, their combined ride cost is ' + aed(2 * skyRider.memberDouble) + '.'), {theme:'mint'}) +
        fieldNotes('Sky Rider at a kids’ birthday party', 'VIP Jungle and VIP Exclusive list Sky Rider access. The ride has the same ' + skyRider.minHeight + ' cm minimum when it is part of a birthday visit.', [
          ['Before choosing the package', 'Count the children who meet the ride height and the ones who would prefer to stay in the room. The ' + a('birthday inclusions by package', '/birthday/#birthday-package-inclusions') + ' show what else each tier offers.'],
          ['When agreeing the programme', 'Ask the hosts when eligible guests will visit the ride and where the rest of the group can spend that time. Let families know when everyone will meet again for the meal or cake.']
        ], {theme:'sand'})
    },
    {
      slug: 'group-tickets', group: tickets, name: 'Group ticket savings',
      title: 'Kids’ Group Tickets in Dubai for 5 or 10 Children',
      heading: 'Group tickets <em>for a playday.</em>',
      desc: 'Compare five- and ten-child group tickets in Al Quoz against individual day passes. See how many children in each height band make a group pass cost less.',
      summary: 'Compare five or ten children by height to find the lower ticket total.',
      image: 'park-families', alt: 'Families gathering for a group photograph at Ready Set Go',
      cta: ['Compare group totals', '#when-the-group-pass-costs-less'],
      body: section('When the group pass costs less',
        note('Count how many children are 90 cm and above. Their individual day rate is ' + aed(dayPass.tall) + '. Each child 89 cm and below pays ' + aed(dayPass.short) + '. The examples use full-price admission for children.') +
        '<div class="guide-comparisons">' + groupComparisons + '</div>') +
        section('Count your group', gridNotes([
          ['Count each height band', 'Count the children 89 cm and below separately from those 90 cm and above. Group passes accept all heights, but the individual total depends on the mix.'],
          ['Check a family discount', 'The advertised sibling discount applies to day passes. Ask which children qualify and compare the discounted individual total with the group price.'],
          ['Allow for accompanying adults', 'Each child must be accompanied by an adult. Call ' + parkNumber + ' with your group size to confirm adult entry terms and availability.']
        ]), {theme: 'sand', action: textLink('Estimate individual day passes', '/tickets/#estimate-your-day-pass-total')}) +
        section('Ten children as one group or two groups of five?', priceTable(['Booking option', 'Child admission total'], [
          ['Two five-child tickets', aed(2 * fiveChildPass.price)],
          ['One ten-child ticket', aed(tenChildPass.price)]
        ]) + note('One ten-child ticket costs ' + aed(2 * fiveChildPass.price - tenChildPass.price) + ' less than two five-child tickets. For a group arriving in separate cars, ask reception how everyone should check in under the same booking.'), {theme:'mint'}) +
        section('Planning a celebration?', note('If your group wants a private room, entertainers and a kids’ meal, the ' + a('birthday packages', '/birthday/#party-packages') + ' price those services per child. Compare them with admission for a play-only outing before sending a party enquiry.'), {action: textLink('Compare birthday settings', guideUrl('birthday-party-rooms'))}) +
        fieldNotes('If the guest count changes before you buy', 'Make the comparison again once you know who is coming. One fewer guest can change the lower-cost option even when the other children are all in the same height band.', [
          ['Four children 90 cm and above', 'Four full-price day passes total ' + aed(dayCost(4,4)) + '. That is ' + aed(fiveChildPass.price - dayCost(4,4)) + ' below the advertised five-child ticket.'],
          ['Five children 90 cm and above', 'With the fifth child attending, the individual total becomes ' + aed(dayCost(5,5)) + '. The five-child ticket now saves ' + aed(dayCost(5,5) - fiveChildPass.price) + ' at full rates. Use the ' + a('admission estimator', '/tickets/#estimate-your-day-pass-total') + ' if the children are in different bands.']
        ], {theme:'sand'})
    },
    {
      slug: 'play-memberships', group: tickets, name: 'Is a play membership worth it?',
      title: 'Dubai Indoor Play Membership vs Day Pass Costs',
      heading: 'Is a play membership <em>worth it?</em>',
      desc: 'See how many full-price visits match a Ready Set Go membership for each child height. Compare one-month, three-month and annual passes in Dubai.',
      summary: 'See the visit count that covers the cost of a monthly or annual pass.',
      image: 'trike-track', alt: 'Children riding red trikes around the park track',
      cta: ['Check the visit counts', '#visits-to-cover-a-membership'],
      body: section('Visits to cover a membership', priceTable(['Pass and duration', '89 cm and below', '90 cm and above'], memberships.map(pass => [
        pass.name + ' · ' + pass.duration,
        aed(pass.short) + ' · ' + Math.ceil(pass.short / dayPass.short) + ' visits',
        aed(pass.tall) + ' · ' + Math.ceil(pass.tall / dayPass.tall) + ' visits'
      ])) + note('The visit count is the first whole number of full-price day passes that would cost at least as much as the membership. Count only visits you expect to make within that pass’s validity. The park lists access seven days a week.')) +
        section('Take one month as an example', gridNotes([
          ['A child 89 cm and below', 'Four day visits cost ' + aed(4 * dayPass.short) + '. Five cost ' + aed(5 * dayPass.short) + ', compared with ' + aed(memberships[0].short) + ' for one month of Explore.'],
          ['A child 90 cm and above', 'Two day visits cost ' + aed(2 * dayPass.tall) + '. Three cost ' + aed(3 * dayPass.tall) + ', compared with ' + aed(memberships[0].tall) + ' for one month of Explore.'],
          ['Siblings visiting together', 'A day-pass discount can change the comparison. Use the amount your family would actually pay per child when counting visits.']
        ]), {theme: 'mint'}) +
        section('Three monthly passes or one three-month membership?', priceTable(['Child’s height', 'Three Explore passes', 'One Adventure pass', 'Difference'], [
          ['89 cm and below', aed(3 * monthlyPass.short), aed(quarterlyPass.short), aed(3 * monthlyPass.short - quarterlyPass.short)],
          ['90 cm and above', aed(3 * monthlyPass.tall), aed(quarterlyPass.tall), aed(3 * monthlyPass.tall - quarterlyPass.tall)]
        ]) + note('This compares one child visiting in three consecutive months at the published rates. If you expect a gap between visits, count the months you would actually buy separately.'), {theme:'sand'}) +
        section('Choosing between the annual passes', note('Wild and VIP Jungle both run for 12 months. Wild costs ' + aed(wildPass.tall) + ' and VIP Jungle costs ' + aed(vipPass.tall) + ' in either height band. Ask which benefits your family would use before paying the ' + aed(vipPass.tall - wildPass.tall) + ' difference. If your child likes Sky Rider, check the ' + a('member ride prices', guideUrl('sky-rider')) + ' as part of your budget.'), {action: textLink('Ask about membership benefits', phone)}) +
        fieldNotes('What an annual pass costs per visit', 'Divide the annual fee by the visits your family expects to use. Both annual passes have a single price per child across the two height bands.', [
          ['One visit a month', 'Across 12 visits, Wild works out to ' + aed(wildPass.tall / 12) + ' per visit and VIP Jungle to ' + aed(vipPass.tall / 12) + '. Compare that with your child’s ' + a('usual day rate', '/tickets/#day-passes') + '.'],
          ['Two visits a month', 'Across 24 visits those amounts fall to ' + aed(wildPass.tall / 24) + ' and ' + aed(vipPass.tall / 24) + ' per visit respectively. Meals and separately purchased activities add to your day’s spend.']
        ], {theme:'mint'})
    },
    {
      slug: 'birthday-party-rooms', group: birthdays, name: 'Six birthday party settings',
      title: 'Six Themed Kids’ Birthday Party Rooms in Dubai',
      heading: 'Pick a birthday <em>party room.</em>',
      desc: 'Compare photos of six birthday settings at Ready Set Go in Al Quoz, from dinosaur and underwater rooms to an outdoor lawn, and shortlist a room for your date.',
      summary: 'Look inside all six settings and shortlist a room for your guest list.',
      image: 'jurassic-party', alt: 'A long birthday table beside dinosaur and safari murals in the Jurassic Jungle room',
      cta: ['See all six settings', '#look-inside-the-party-settings'],
      body: section('Look inside the party settings', gallery(partyRooms.map(([name, file, alt, copy]) => [file, alt, name, copy]))) +
        section('Shortlist a room for your guests', gridNotes([
          ['Start with two favourites', 'Show your child the photos and keep a second choice for your date. Ask which rooms are available at the time you hope to eat or cut the cake.'],
          ['Count adults as well', 'Tell the team how many children and adults you expect. Ask how the tables will be arranged, how many guests can sit together and where accompanying adults can stay.'],
          ['Check what will be set up', 'Use the pictures to describe the look you want. Ask which decorations and table settings come with your package and whether an extra setup charge applies.']
        ]), {theme: 'sand'}) +
        fieldNotes('An indoor birthday room or the outdoor lawn?', 'Five settings put guests inside a themed room. The Wild Outdoor Party setting puts the table on a lawn. Compare what everyone will be doing when the group comes together.', [
          ['For a slideshow or seated show', 'The Jungle room photograph shows a projection screen facing the floor and benches. Give the team your slideshow format or performer’s space requirements and ask what equipment comes with your booking.'],
          ['For an outdoor table and cake', 'Tell the hosts when you want to serve the meal and ask which part of the lawn will be shaded then. Agree where guests, gifts and cake could move if the weather changes before sharing the invitations.']
        ], {theme:'mint'}) +
        section('Pair the setting with a package', note('The room is one part of the birthday plan. Compare the ' + a('five package prices', '/birthday/#party-packages') + ' for your weekday or weekend, then decide whether to add a ' + a('show or craft station', guideUrl('birthday-party-extras')) + '. Include both room choices and the guest count when you send your date.'), {action: textLink('Enquire about a room', book)}) +
        fieldNotes('Matching party decorations to the room', 'The underwater murals, dinosaurs and winter scenery in the photographs describe the setting. The package you buy determines which decorations the team adds for the celebration.', [
          ['For balloon decorations', 'Adventure lists two balloon columns and four balloon centrepieces. Tell the host the room and colours you have in mind so they can explain which options are available.'],
          ['For a themed cake photograph', 'Wild and the two VIP tiers list a themed backdrop, centrepieces and a screen banner. Ask where the cake table will sit in relation to the backdrop. See the ' + a('decoration and mascot comparison', '/birthday/#birthday-package-inclusions') + ' for the full breakdown.']
        ], {theme:'sand'})
    },
    {
      slug: 'birthday-party-extras', group: birthdays, name: 'Birthday shows and extras',
      title: 'Kids’ Birthday Shows, Crafts & Party Extras in Dubai',
      heading: 'Birthday shows <em>and extras.</em>',
      desc: 'Plan a kids’ birthday in Al Quoz with magic, bubbles, craft stations or a cake parade. Check which extras your Ready Set Go package already includes.',
      summary: 'Compare shows, activity stations and cake-time extras with your package.',
      image: 'mascots', alt: 'Children meeting a costumed jungle mascot at Ready Set Go',
      cta: ['Explore the extras', '#choose-a-party-moment'],
      body: section('Choose a party moment', gridNotes([
        ['A show to watch together', 'The park lists magic, bubbles, dancing, clown and character appearances. Its science show is listed at 20 minutes. Ask the team how a show fits around the meal and cake.'],
        ['A station for making things', 'Options include jewellery making, slime, hair braiding and face painting. Give the team your guest count and ask how many children can take part at once.'],
        ['A birthday entrance or finale', 'The extras list includes a grand entrance, cake parade, bubble machine, confetti and a piñata with candy. Pick the moment you want the team to coordinate.']
      ])) +
        section('Check what your package covers', priceTable(['Package', 'What to check before adding extras'], [
          ['Explore and above', 'All packages include two entertainers, a mascot appearance, a private room and a kids’ meal. Ask how another show fits the programme.'],
          ['Adventure and above', 'Adventure includes decorations and a piñata without candy. Confirm the filling if that is part of your plan.'],
          ['Wild and above', 'Wild adds popcorn and a balloon per child plus two confetti bursts. Check quantities before requesting more.'],
          ['VIP Jungle and VIP Exclusive', 'Sky Rider is included at these levels. Ask how the 107 cm minimum affects your guest list.'],
          ['VIP Exclusive', 'A scheduled ceramic painting, slime or canvas painting activity is listed. Pick the included project before requesting another station.']
        ]), {theme: 'sand', action: textLink('See all birthday package inclusions', '/birthday/#birthday-package-inclusions')}) +
        section('Premium entertainment', gridNotes([
          ['An experiment or an illusion', 'The party team lists science, Tesla, bubble and illusion shows. Ask how much time the performance needs in your chosen room.'],
          ['Colour and movement', 'Neon paper, soft cubes and balloon shows are three more options. Check setup space and whether children can join in.'],
          ['A character at the party', 'Singing princesses are on the premium entertainment menu. Ask which characters are available for your date and request a separate quote.']
        ]), {theme: 'mint'}) +
        fieldNotes('Which party station suits your guest list?', 'A station gives children something to do in smaller groups. Pick the type of activity first, then ask the party team how many places can run at the same time.', [
          ['Something to make', 'The station menu includes jewellery, bath bomb making and slime. Ask what each guest will make, which materials the host supplies and how the finished items will be packed at the end.'],
          ['A party look', 'Face painting, temporary tattoos, clip-in hair braiding and nail polish are other station choices. Tell the host the child count and the time between arrival and the meal so everyone who wants a turn can fit.']
        ], {theme:'sand'}) +
        section('Build a quote for ten children', note('For ten children on Monday to Thursday, Explore starts at ' + aed(partyRates[0][1] * 10) + ' and Adventure at ' + aed(partyRates[1][1] * 10) + ' before optional extras. Ask for the price of your preferred show or craft alongside each package, any guest minimum and the room time. Include your date, guest count and first-choice ' + a('party room', guideUrl('birthday-party-rooms')) + ' in the enquiry.'), {action: textLink('Request a birthday quote', book)}) +
        fieldNotes('Fitting a birthday show around the cake', 'Plan the moment when you want all the children in the room together. Work backwards from it with the two entertainers included in your package.', [
          ['If the children will watch a show', 'For the listed 20-minute science show, reserve the performance time and allow a few minutes each side for children to gather and return to the tables. Confirm the actual running order with the host.'],
          ['If the cake is the finale', 'Agree who will gather guests from any open stations and who will cue the cake entrance. If you want a parade, bubble machine or confetti, have each choice itemised on the quote alongside the ' + a('included party decorations', '/birthday/#birthday-package-inclusions') + '.']
        ], {theme:'mint'})
    }
  ];

  function cards(group) {
    return '<ul class="guide-cards" data-reveal-group>' + guides.filter(guide => guide.group === group).map(guide =>
      '<li>' + a(photo(guide.image, '', '', '(max-width:500px) 76px, 108px') +
        '<div><h3>' + guide.name + '</h3><p>' + guide.summary + '</p></div>' + icon('next'), guideUrl(guide.slug), 'guide-card') + '</li>'
    ).join('') + '</ul>';
  }

  add('family-guides', 'Dubai Indoor Play & Birthday Planning Guides | Ready Set Go',
    'Plan a family visit to Ready Set Go Dubai. Find toddler activities, compare group tickets and memberships, and choose birthday rooms and extras in Al Quoz.',
    subhero('Family guides', 'Family <em>field guides.</em>', 'Find a play route for your children, work out which ticket costs less or pick a room for their next birthday in Al Quoz.',
      'park-families', 'Families gathered inside the Al Quoz jungle playground', 'Browse the guides', '#play-at-the-park') +
      Object.entries(groupThemes).map(([group, theme]) => section(group, cards(group), {theme})).join('') +
      fieldNotes('Planning for children of different heights', 'Measure each child before looking at ticket types. Two numbers matter for different parts of a family day in Al Quoz.', [
        ['90 cm for the higher day pass rate', 'An 89 cm child and a 90 cm child fall into different admission bands. The ' + a('toddler visit guide', guideUrl('toddler-play')) + ' helps plan a shared morning, and the ' + a('group ticket examples', guideUrl('group-tickets')) + ' show what changes if friends join.'],
        [skyRider.minHeight + ' cm for Sky Rider', 'A taller-band ticket alone does not establish ride eligibility. Use the ' + a('Sky Rider guide', guideUrl('sky-rider')) + ' to check ride costs for the children who meet the height requirement.']
      ], {theme:'sand'}) +
      fieldNotes('Planning a playdate or a hosted birthday?', 'Start with what you would like the children to do together. A group that wants to tour the play zones needs a different plan from one gathering around a birthday cake.', [
        ['For friends meeting on the play floor', 'Pick a first activity and a place to meet for food. The ' + a('indoor itinerary', guideUrl('indoor-play-itinerary')) + ' includes a route to follow, and the ' + a('café’s two-child lunch examples', '/cafe/#kids-cafe-lunch') + ' help families plan the meal.'],
        ['For a room and a hosted programme', 'Shortlist two ' + a('birthday rooms', guideUrl('birthday-party-rooms')) + ' with your child. Choose one shared activity or show, then give the birthday team the date and headcount so they can price the package and any ' + a('party extras', guideUrl('birthday-party-extras')) + '.']
      ], {theme:'mint'}), 'park-families');

  for (const guide of guides) {
    const crumbs = a('Family guides', guideUrl()) + ' <span>/</span> ' + guide.name;
    add('family-guides/' + guide.slug, guide.title + ' | Ready Set Go', guide.desc,
      subhero(crumbs, guide.heading, guide.desc, guide.image, guide.alt, ...guide.cta) + guide.body, guide.image, guide.name);
  }
}
