import { aed, dayPass, siblingDiscountPercent, skyRider } from './admission.mjs';
import { cafePrice } from './cafe-menu.mjs';
import { guideUrl } from './family-guides.mjs';

export function parkSections({ a, fieldNotes, section, priceTable, textLink, partyRates, map, waiver, phone, parkHours, parkTime }) {
  const kidsMeal = name => cafePrice('kids-meals', name);
  const lunchPizza = kidsMeal('Mighty Gorilla Pizza');
  const coffee = cafePrice('hot-drinks', 'Latte');
  const intro = text => '<p class="comparison-intro">' + text + '</p>';
  const weekday = partyRates[0][1];
  const weekend = partyRates[0][2];
  const sunday = parkHours.find(hours => hours.dayOfWeek.includes('Sunday'));
  const menu = (label, category) => a(label, '/cafe/#menu-' + category);

  return {
    morning: fieldNotes('A morning at the indoor playground in Al Quoz',
      'Meet inside Block D on 4th Street. The café, climbing frames and role play town are in the same venue, so a family can have breakfast and play in one stop.', [
        ['Sunday breakfast and play', 'The park opens at ' + parkTime(sunday.opens) + ' on Sundays. Eggs Your Way and a latte come to ' + aed(cafePrice('breakfast', 'Eggs Your Way') + coffee) + ' at the café. See the ' + menu('breakfast menu', 'breakfast') + ' to choose before you go.'],
        ['Meeting another family', 'Share the ' + a('Block D map pin', map) + ' with the other parent. Pick a first stop together, like the fire engine in role play town, so the children know where to meet after check-in.']
      ], { theme: 'mint', id: 'indoor-playground-al-quoz' }),

    holidays: fieldNotes('School holiday activities for families in Dubai',
      'Some families want a day they can plan as they go. Others are looking for an organised camp. Ready Set Go has hosted both kinds of visit.', [
        ['A day on your own schedule', 'For a single outing, try the ' + a('two-hour indoor play route', guideUrl('indoor-play-itinerary')) + '. It builds in a lunch break and leaves room to stay longer within opening hours.'],
        ['A school-break programme', 'The park’s event archive includes a summer camp, winter camp and themed shows. Check the ' + a('school holiday camp information', '/events/#school-holiday-camps') + ' when you have a particular week in mind.']
      ], { theme: 'sand', image: ['camp-crafts', 'Children working on colourful projects at a Ready Set Go camp'] }),

    siblings: fieldNotes('Indoor activities for siblings to try together',
      'Let each child choose a turn as the leader. One can pick the story, the other the next place to play. These two games work with things you can actually find in the park.', [
        ['A two-person rescue', 'In ' + a('role play town', '/role-play/') + ', let one child report a pretend call while the other takes the fire engine. Swap jobs on the next call.'],
        ['Find the jungle landmark', 'Stand together outside the ' + a('soft play frames', '/soft-play/') + ' and point out a bridge or slide. Let each child choose which landmark to look for next. Stay with the children as they explore.']
      ], { theme: 'mint', image: ['fire-station', 'A miniature fire engine waiting inside the role play fire station'] }),

    activityPrices: section('Which play zone activities cost extra?',
      intro('Set aside a separate amount if your child wants to make something, visit the salon or try Sky Rider. These are activity prices alongside park admission.') +
      priceTable(['Activity', 'Price', 'Where to check'], [
        ['Colour a ceramic piece', 'From AED 15', a('Craft counter menu', guideUrl('arts-and-crafts') + '#at-the-craft-counter')],
        ['Mini face painting', 'AED 20', a('Jungle Beauty Salon', '/role-play/#jungle-beauty-salon')],
        ['One standard Sky Rider ride', aed(skyRider.single), a('Ride prices and the ' + skyRider.minHeight + ' cm minimum', guideUrl('sky-rider'))]
      ]), { id: 'play-zone-activity-prices', theme: 'sand' }),

    'soft-play': {
      activity: fieldNotes('Jungle games for a second lap',
        'When the first trip down the slide is over, use a different game for the next lap through the soft play area. A familiar climbing frame can become a new route.', [
          ['Draw a route in the air', 'From the floor, trace a path towards a green slide with your finger. Let your child show you which bridge they think connects to it. Look again together when they come back down.'],
          ['Turn a hideaway into a story', 'Let your child name a space in the frame and decide who lives there. Carry the story over to the ' + a('fire or police station', '/role-play/#around-the-town') + ' when they are ready to change activities.']
        ], { theme: 'mint' }),
      planning: fieldNotes('What does a soft play morning cost?',
        'For a first visit, budget for your child’s height band and the food you actually expect to order. A shorter morning uses the same all-day child ticket.', [
          ['A small lunch after a climb', 'For a child 89 cm or below, admission and a Mighty Gorilla Pizza kids’ meal come to ' + aed(dayPass.short + lunchPizza) + ' before discounts or adult entry. The meal comes with fries and juice.'],
          ['Staying through lunch with a taller child', 'For a child 90 cm or above, the same ticket-and-meal combination is ' + aed(dayPass.tall + lunchPizza) + '. Compare the ' + a('day pass prices', '/tickets/#day-passes') + ' or pick a different ' + menu('kids’ meal', 'kids-meals') + '.']
        ], { theme: 'sand' })
    },

    trampoline: {
      activity: fieldNotes('Planning a trampoline park visit in Dubai',
        'Ready Set Go’s trampoline floor is inside the Al Quoz indoor playground. The park publishes an all-day child admission price, which gives you room to plan other stops around the bounce.', [
          ['Work out the entry price', 'One child in each admission band comes to ' + aed(dayPass.short + dayPass.tall) + ' at full price. Use the ' + a('child admission estimator', '/tickets/#estimate-your-day-pass-total') + ' for a different group. Each child needs an accompanying adult.'],
          ['Make a meeting point', 'The trampoline beds connect across the floor. Before the children start, agree where to meet when someone wants a drink or a turn in the climbing frames. The floor team can explain how to enter and leave the jumping area.']
        ], { theme: 'mint', id: 'trampoline-park-visit' }),
      planning: fieldNotes('A birthday for a child who loves to bounce',
        'A private birthday room gives everyone a place to meet for the meal and cake. After the party, children have playtime in the park.', [
          ['Put playtime on the invitation', 'Guests may want to stay and bounce after the room celebration. Check the play arrangements and collection time with the party hosts before sending the digital invitations.'],
          ['Budget for the celebration', 'The Explore package starts at ' + aed(weekday) + ' per child Monday to Thursday and ' + aed(weekend) + ' Friday to Sunday. The ' + a('birthday package comparison', '/birthday/#party-packages') + ' shows what is included at each level.']
        ], { theme: 'sand', image: ['jungle-party', 'A projection screen and seating framed by greenery in the Jungle party room'] })
    },

    'role-play': {
      activity: fieldNotes('Pretend-play ideas for two children',
        'Use the uniforms, props and miniature fire engine to give each child a part. A grown-up can start the story with one question and let the children decide what happens next.', [
          ['Who called the fire station?', 'One child pretends to phone in a rescue. The other collects the next detail from the caller, picks a pretend crew and sets off in the mini fire engine. Then the caller becomes the driver.'],
          ['A mystery at the police station', 'Pick a jungle animal for a pretend missing-animal report. One child describes its colours or tracks and the detective asks questions. Let them sketch a clue before they swap roles.']
        ], { theme: 'mint' }),
      planning: fieldNotes('Face painting and crafts on one budget',
        'A small design and a seated art project can cost the same as a full face paint. Comparing the two works well when siblings want different activities.', [
          ['Two small designs', 'Two mini face paints total AED 40, the price of one full design. A manicure and a pedicure together total AED 50. The ' + a('salon menu', '#jungle-beauty-salon') + ' lists individual services.'],
          ['A canvas and a mini face paint', 'Canvas painting starts at AED 20 and a mini design costs AED 20. Budget from AED 40 for the pair, plus park entry. Check the ' + a('craft materials and starting prices', guideUrl('arts-and-crafts')) + ' before choosing a canvas.']
        ], { theme: 'sand' })
    },

    'ready-set-glow': {
      activity: fieldNotes('What does blacklight play look like?',
        'Step up to the doorway and look at the painted jungle animals with your child. The outlines glow against dark walls. A table activity gives children a closer view of the colours.', [
          ['Look for a colour together', 'Pick one bright outline and trace it in the air. Let your child find the same colour elsewhere on the wall. The ' + a('glow room photos', '#under-the-blacklights') + ' give you a preview to look at before coming.'],
          ['Choose the activity on the day', 'The park describes music, glowing games, neon painting and bubbles. Ask which activity is running during your visit. If your child prefers ordinary lighting, the ' + a('role play craft counter', '/role-play/#at-the-craft-tables') + ' offers another place to make things.']
        ], { theme: 'mint' }),
      planning: fieldNotes('Glow room visits and glow parties',
        'The everyday room, a separately advertised Glow Party and a private birthday each have a different booking route.', [
          ['For the advertised Glow Party', 'Check the ' + a('themed event listings', '/events/#ask-about-themed-events') + ' with your preferred date. The team can confirm the session time, ticket price and activities planned for that event.'],
          ['For a private birthday', 'The party team lists a neon paper show among its premium extras. Ask for a quote for your guest list and room. The ' + a('birthday entertainment guide', guideUrl('birthday-party-extras') + '#premium-entertainment') + ' covers the show choices.']
        ], { theme: 'sand' })
    },

    discount: fieldNotes('How the sibling discount works on day passes',
      'The park advertises a ' + siblingDiscountPercent + '% sibling discount on day pass tickets. Confirm which children in your family qualify before comparing a discounted total with a group pass.', [
        ['A ticket in the lower height band', 'On an eligible ' + aed(dayPass.short) + ' ticket, the discount is ' + aed(dayPass.short * siblingDiscountPercent / 100) + '. That brings that child’s admission to ' + aed(dayPass.short * (100 - siblingDiscountPercent) / 100) + '.'],
        ['A ticket in the taller height band', 'An eligible ' + aed(dayPass.tall) + ' ticket drops to ' + aed(dayPass.tall * (100 - siblingDiscountPercent) / 100) + ', a saving of ' + aed(dayPass.tall * siblingDiscountPercent / 100) + '. Use the ' + a('day pass estimator', '#estimate-your-day-pass-total') + ' to see your family’s full-price total.']
      ], { theme: 'mint', id: 'sibling-discount' }),

    spending: section('Budget for lunch and activities with a day pass',
      intro('For one child 90 cm or above, these examples start with the full-price ' + aed(dayPass.tall) + ' day pass. They cover the child’s listed purchases. Adult charges and discounts are separate.') +
      priceTable(['Example visit', 'Added to admission', 'Child’s total'], [
        ['Play and a kids’ pizza meal', menu('Mighty Gorilla Pizza', 'kids-meals') + ' · ' + aed(lunchPizza), aed(dayPass.tall + lunchPizza)],
        ['Play and a slime project', a('Slime making', guideUrl('arts-and-crafts')) + ' · AED 35', aed(dayPass.tall + 35)],
        ['Play, pizza and slime', 'Kids’ meal and one craft', aed(dayPass.tall + lunchPizza + 35)]
      ]), { theme: 'sand' }),

    packageDetails: section('Birthday decorations and mascot visits',
      intro('Every package comes with two entertainers, digital invitations, a kids’ meal and playtime after the party. Adventure, Wild and both VIP packages also include a water bottle per child and a piñata supplied without sweets.') +
      priceTable(['Package', 'Mascot appearances', 'Room setup and extras'], [
        ['Explore', 'One', 'Private room with lights and sound.'],
        ['Adventure', 'One', 'Themed screen banner, two balloon columns, four balloon centrepieces and cutlery to match the room colours.'],
        ['Wild', 'Two', 'Themed screen banner, four centrepieces, matching cutlery, water bottle labels, piñata and backdrop. A popcorn cup and helium balloon per child, plus two confetti blasts.'],
        ['VIP Jungle', 'Two', 'The Wild decorations and party items, plus Sky Rider access for eligible guests.'],
        ['VIP Exclusive', 'Two', 'The VIP Jungle inclusions and a scheduled choice of ceramic painting, slime making or canvas painting.']
      ]), { id: 'birthday-package-inclusions', theme: 'mint' }),

    partyMeal: fieldNotes('What comes with a kids’ birthday meal?',
      'Each birthday package includes one side, one main, one dessert and one drink per child. The party team can confirm the dishes available for your date when you choose the room.', [
        ['Plan the meal around the cake', 'Tell the hosts when you would like everyone seated and when you want to cut the cake. A cake parade is a separately listed option in the ' + a('birthday extras guide', guideUrl('birthday-party-extras')) + '.'],
        ['Send one set of guest requirements', 'Give the team the final child count and any food questions before the celebration. For accompanying adults choosing their own lunch, the ' + a('Jungle Café menu', '/cafe/#full-menu') + ' shows the regular dishes and prices.']
      ], { theme: 'sand' }),

    parkStory: fieldNotes('Inside the Al Quoz indoor play centre',
      'What looks like a warehouse from 4th Street opens onto several kinds of play. Look up at the bridges crossing the soft play frame, then down at the miniature streets where children invent their own stories.', [
        ['The jungle at different scales', 'The climbing frames give children a view across the play floor. In the role play town the details are closer to hand, from the mini fire engine to the paint on the craft table. The ' + a('play zone directory', '/play-zones/') + ' has photographs of each area.'],
        ['Choose a place to regroup', 'Café tables sit alongside the indoor play space. Families can meet there between activities, take a look at the ' + a('café menu', '/cafe/#full-menu') + ' and decide where to go together next.']
      ], { theme: 'mint' }),

    characters: fieldNotes('Meet the jungle characters',
      'The jungle animals follow families from the playground to the party room and the café. Children can spot a favourite even during a lunch break.', [
        ['At the café table', 'Monkey Munch Nuggets, Sloth’s Creamy Pasta and Tiger Claws each put an animal on the ' + menu('kids’ menu', 'kids-meals') + '. Tiger Claws are chicken fingers with fries and juice.'],
        ['At a birthday celebration', 'Explore and Adventure each include one mascot appearance. Wild, VIP Jungle and VIP Exclusive list two. Check the ' + a('mascot and decoration comparison', '/birthday/#birthday-package-inclusions') + ' when choosing a party.']
      ], { theme: 'sand' }),

    camps: fieldNotes('School holiday camps in Dubai',
      'Ready Set Go has run holiday programmes at its Al Quoz playground across three school breaks. Its archive includes Summer Camp 2025, Spooktober Camp 2025 and Winter Camp.', [
        ['At the camp craft table', 'Children decorated pumpkin pictures with markers, glue and coloured pieces at a shared table. See the ' + a('camp photographs', '#from-past-camps') + ' with your child. For a shorter activity with a toddler, explore the ' + a('Play on Tray sensory session', guideUrl('toddler-play') + '#play-on-tray-sensory-session') + '.'],
        ['Ask about your school break', 'Give the events team your preferred week, the children’s ages and the days you need. Ask for the daily activities, drop-off and collection times, meals and fees. ' + a('Email the events team', 'mailto:info@readysetgo.ae?subject=School%20holiday%20camps') + '.']
      ], { theme: 'sand', id: 'school-holiday-camps' }),

    performances: fieldNotes('Kids’ shows for a private celebration',
      'The stage recordings can help a child pick the kind of live entertainment they enjoy. If they like a particular act, use it as a reference when you speak to the birthday team.', [
        ['Watch before choosing', 'Try a ' + a('bubble, magic or puppet show recording', '#on-the-park-stage') + ' together. Talk about whether your child wants to watch with the whole group or would prefer an activity where they make something.'],
        ['Put a performance on the party schedule', 'The birthday entertainment menu includes a 20-minute science show. Give the team your preferred room, guest count and cake time so they can quote a suitable act. See the ' + a('shows and party stations', guideUrl('birthday-party-extras')) + '.']
      ], { theme: 'mint' }),

    cafeBreakfast: fieldNotes('Breakfast and coffee in Al Quoz',
      'The Jungle Café serves breakfast beside the indoor play area. These pairings use the dishes and drinks from the café counter, so you can see the cost of a breakfast stop before ordering.', [
        ['Eggs and a latte', 'Eggs Your Way comes with sourdough and mixed greens. Add a latte for a breakfast total of ' + aed(cafePrice('breakfast', 'Eggs Your Way') + coffee) + '. See all ' + menu('breakfast dishes', 'breakfast') + '.'],
        ['French toast and an Americano', 'Brioche, berries, mascarpone and maple syrup come with the French toast. Paired with an Americano the total is ' + aed(cafePrice('breakfast', 'French Toast') + cafePrice('hot-drinks', 'Americano')) + '. You can also browse ' + menu('tea and coffee prices', 'hot-drinks') + '.']
      ], { id: 'breakfast-and-coffee', theme: 'mint' }),

    cafeLunch: section('Lunch for two children at the Jungle Café',
      intro('The nuggets, pizza and slider meals below each include fries and juice. The kids’ pasta bowls list their own sauces. These totals cover the two meals.') +
      priceTable(['Two orders', 'What the children get', 'Together'], [
        ['Monkey Munch Nuggets + Mighty Gorilla Pizza', 'Six nuggets for one child and a mini pizza for the other, each with fries and juice.', aed(kidsMeal('Monkey Munch Nuggets') + lunchPizza)],
        ['Panda Power Slider + Tiger Claws', 'One chicken or beef slider meal and one four-piece chicken finger meal.', aed(kidsMeal('Panda Power Slider') + kidsMeal('Tiger Claws'))],
        ['Panda Cheesy Mac + Rocky’s Pasta', 'Macaroni and cheese, plus a choice of pasta with pomodoro sauce.', aed(kidsMeal('Panda Cheesy Mac') + kidsMeal('Rocky’s Pasta'))]
      ]), { id: 'kids-cafe-lunch', theme: 'sand', action: textLink('Browse all kids’ meals', '#menu-kids-meals') }),

    cafeDrinks: fieldNotes('Fresh juices, smoothies and milkshakes',
      'The children’s milkshakes are named after jungle characters. If your child asks for mango, there is both a Tiger Treat milkshake and a Mango Paradise smoothie on the menu.', [
        ['Fruit and lemonade', 'Carrot, apple and orange juice are ' + aed(cafePrice('fresh-juices', 'Orange Juice')) + ' each. Mint lemonade is ' + aed(cafePrice('fresh-juices', 'Mint Lemonade')) + '. On the ' + menu('smoothies list', 'smoothies') + ', Mango Paradise is ' + aed(cafePrice('smoothies', 'Mango Paradise')) + '.'],
        ['Find a favourite shake', 'The banana Cheeky Champ costs ' + aed(cafePrice('milkshakes', 'Cheeky Champ')) + ', the mango Tiger Treat is ' + aed(cafePrice('milkshakes', 'Tiger Treat')) + ' and the chocolate Chill With Chi Chi is ' + aed(cafePrice('milkshakes', 'Chill With Chi Chi')) + '. See all six ' + menu('milkshake flavours', 'milkshakes') + '.']
      ], { theme: 'mint' }),

    directions: fieldNotes('Finding Block D on 4th Street',
      'For a taxi or a shared car, use Ready Set Go, Block D, Al Ghurair Warehouse Complex, Al Quoz Industrial Area 3, Dubai. The street name is 4th Street.', [
        ['Send the entrance to another adult', 'Share the ' + a('Ready Set Go map pin', map) + ' with the driver or the adult collecting your child. Look for the Ready Set Go sign on the warehouse exterior.'],
        ['Arriving with a birthday group', 'Give guests the same pin and put the party time from your confirmation on the invitation. A room reservation has its own start time within the ' + a('park opening hours', '#hours-and-directions') + '.']
      ], { id: 'find-block-d', theme: 'mint' }),

    checkIn: fieldNotes('What to have ready for the park waiver',
      'The ' + a('Ready Set Go park waiver', waiver) + ' asks for the participant’s name, date of birth and age. A parent or guardian supplies contact details and a signature.', [
        ['Visiting with more than one child', 'The form has spaces for up to four participants. Have each child’s birthday to hand. For a larger group, ' + a('call park reception', phone) + ' to confirm how each family should complete its paperwork.'],
        ['Before you reach reception', 'Have the emergency contact number and an email address available. Admission is priced by height, so check the ' + a('child ticket bands', '/tickets/#day-passes') + ' separately when budgeting.']
      ], { id: 'park-waiver-check-in', theme: 'sand' })
  };
}
