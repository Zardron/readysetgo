import { aed } from './admission.mjs';

// Photos and dish groupings follow the park’s illustrated menu at https://readysetgo.ae/cafe/.
function plate(photo, alt, ...items) {
  return { photo, alt, items };
}

const food = [
  {
    id: 'breakfast', title: 'Breakfast',
    formerAnchor: 'breakfast-lunch-and-a-coffee',
    plates: [
      plate('eggs-your-way', 'Scrambled eggs with sourdough and a side salad.',
        ['Eggs Your Way', 35, 'Two eggs with sourdough bread and mixed greens.'],
        ['Smoked Salmon & Avocado Croissant', 40, 'A butter croissant with smoked salmon, avocado cream, cream cheese, capers and dill.']),
      plate('english-breakfast', 'Fried eggs, sausages, beans and toast on a breakfast plate.',
        ['Chef English Breakfast', 45, 'Two sunny-side-up eggs, a hash brown, sourdough, chicken sausage, turkey bacon, cherry tomatoes, mushrooms and red beans. Add two extra eggs for AED 10.']),
      plate('french-toast', 'Berry-topped brioche with mascarpone on the side.',
        ['French Toast', 40, 'Brioche with maple syrup, blueberries, strawberries, icing sugar and mascarpone.'],
        ['Avocado Toast', 40, 'Mashed avocado on sourdough with mixed greens on the side.'])
    ]
  },
  {
    id: 'kids-meals', title: 'Kids’ meals',
    formerAnchor: 'for-little-appetites',
    plates: [
      plate('jungle-adventure-combo', 'Mini pizza, nuggets and fries with a pot of ketchup.',
        ['Jungle Adventure Combo', 45, 'Four nuggets and a mini pizza with fries and juice.'],
        ['Monkey Munch Nuggets', 40, 'Six chicken nuggets with fries and juice.'],
        ['Mighty Gorilla Pizza', 35, 'Mini pizza with fries and juice.']),
      plate('panda-power-slider', 'Two small sliders with sesame buns and fries.',
        ['Panda Power Slider', 40, 'Chicken or beef slider with fries and juice.'],
        ['Sleepy Safari Dog', 30, 'Chicken or beef hot dog with fries and juice.'],
        ['Tiger Claws', 40, 'Four chicken fingers with fries and juice.']),
      plate('sloths-creamy-pasta', 'A bowl of penne in pink sauce with cherry tomatoes.',
        ['Sloth’s Creamy Pasta', 30, 'Your choice of pasta with pink sauce.'],
        ['Chichi’s Pasta', 30, 'Your choice of pasta with Alfredo sauce.'],
        ['Rocky’s Pasta', 30, 'Your choice of pasta with pomodoro sauce.'],
        ['Tiger’s Pasta', 30, 'Your choice of pasta with Bolognese sauce.'],
        ['Panda Cheesy Mac', 30, 'Macaroni and cheese.'])
    ]
  },
  {
    id: 'appetizers', title: 'Appetizers',
    plates: [
      plate('truffle-fries', 'A plate of fries topped with Parmesan.',
        ['Truffle & Parmesan Fries', 35],
        ['Plain French Fries', 18],
        ['Sweet Potato Fries', 30],
        ['Potato Wedges', 30]),
      plate('buffalo-wings', 'Sauced wings with carrot and celery sticks and a dip.',
        ['Buffalo Chicken Wings', 40, 'Marinated chicken wings in Buffalo sauce.'],
        ['BBQ Chicken Wings', 40, 'Marinated chicken wings in barbecue sauce.'],
        ['Dynamite Shrimps', 35, 'Tiger prawns coated in a sweet and spicy sauce.']),
      plate('loaded-nachos', 'Tortilla chips piled with toppings and a dollop of sour cream.',
        ['Loaded Nachos', 25],
        ['Mozzarella Sticks', 30, 'Six pieces.'],
        ['Vegetable Spring Rolls', 30, 'Six pieces.'])
    ]
  },
  {
    id: 'salads', title: 'Salads',
    plates: [
      plate('teriyaki-salad', 'A sesame-topped fillet over mixed leaves and tomatoes.',
        ['Teriyaki Salad', 50, 'Salmon or chicken with mixed greens, red cabbage, snow peas, cherry tomatoes, carrot, sesame seeds and ginger sesame dressing.'],
        ['Caesar Salad', 50, 'Shrimp or chicken with romaine, Parmesan shavings, croutons, cherry tomatoes and Caesar dressing.'],
        ['Mediterranean Salmon Salad', 50, 'Salmon fillet, feta, olives, cucumber, mixed lettuce and cherry tomatoes with lemon vinaigrette.']),
      plate('halloumi-quinoa', 'Grilled halloumi slices over a bowl of greens.',
        ['Halloumi & Quinoa Fattoush Salad', 45, 'Grilled halloumi, white quinoa, romaine, cucumber, radish, cherry tomatoes, red onion and parsley with lemon vinaigrette.'],
        ['Greek Salad', 40, 'Romaine, black olives, feta and cherry tomatoes with lemon vinaigrette.']),
      plate('sunshine-salad', 'A green salad dotted with almonds, mango and strawberries.',
        ['Sunshine Salad', 40, 'Mixed greens, flaked almonds, edamame, mango, orange and strawberries with sunshine dressing.'],
        ['Mexican Bean Salad', 30, 'Black beans, red kidney beans, avocado, red onion, sweetcorn, red capsicum and coriander with lemon vinaigrette.'])
    ]
  },
  {
    id: 'burgers', title: 'Burgers',
    plates: [
      plate('ready-set-burger', 'A cheeseburger stacked with lettuce and tomato, served with fries.',
        ['Ready Set Burger', 55, 'A burger bun with sliced cheese, tomato, lettuce and chipotle sauce.'],
        ['Crunchy Chicken Burger', 40, 'Crispy chicken breast in a bun with lettuce, tomato and burger sauce.']),
      plate('tricolor-mini-burger', 'Three mini burgers in green, yellow and red buns.',
        ['Tricolor Mini Burger', 50, 'Red, yellow and green buns with Angus beef, caramelised onion, Gorgonzola and burger sauce.']),
      plate('katsu-chicken-burger', 'A crunchy chicken patty over shredded vegetables, with fries and a dip.',
        ['Katsu Chicken Burger', 40, 'Chicken in a bun with lettuce, carrot, shredded cabbage, red onion, pickled gherkins and tonkatsu sauce.'],
        ['Smashed Burger', 45, 'Angus beef in a bun with pickles, sliced cheese, red onion and burger sauce.'])
    ]
  },
  {
    id: 'wraps', title: 'Wraps',
    plates: [
      plate('chicken-fajita', 'Two halves of a grilled chicken fajita wrap with fries.',
        ['Chicken Fajita', 35, 'Grilled chicken strips, capsicum, sliced cheese, avocado and truffle mayonnaise.']),
      plate('chicken-zinger', 'A toasted wrap cut open to show the chicken filling.',
        ['Chicken Zinger', 35, 'Chicken strips, lettuce, tomato and chipotle sauce.']),
      plate('chicken-shawarma', 'Pieces of filled pita arranged around a pot of dip.',
        ['Chicken Shawarma', 35, 'Six pieces of pita bread with marinated chicken, romaine lettuce and shawarma sauce.'])
    ]
  },
  {
    id: 'mains', title: 'Mains',
    plates: [
      plate('shish-tawook', 'Grilled chicken skewers with pita and fries.',
        ['Shish Tawook', 45, 'Grilled chicken with pita bread and fries.']),
      plate('beef-teriyaki', 'Teriyaki beef beside rice, carrot and curled vegetables.',
        ['Beef Teriyaki', 65, 'Beef tenderloin with carrot, cucumber and rice.']),
      plate('stir-fry-vege', 'Chicken strips, greens and a mound of rice.',
        ['Stir Fry Vege', 45, 'Grilled chicken with broccoli, carrot, snow peas, sweetcorn and rice.']),
      plate('sweet-and-sour-chicken', 'Sweet and sour chicken with peppers and a side of rice.',
        ['Sweet & Sour Chicken', 40, 'Chicken breast, pineapple and red, green and yellow capsicum, served with rice.'],
        ['Dynamite Chicken', 40, 'Chicken breast in a sweet and spicy sauce with rice.']),
      plate('chicken-milanese', 'Breaded chicken with Parmesan and mixed greens.',
        ['Chicken Milanese', 40, 'Chicken breast with grated Parmesan, mixed greens, cherry tomatoes and olives.']),
      plate('hot-dog', 'A hot dog served with fries and two dips.',
        ['Chicken Hot Dog', 35, 'In a roll with pickled gherkins, red onion, Lollo Biondo lettuce and sliced cheese. Served with fries.'],
        ['Beef Hot Dog', 35, 'In a roll with pickled gherkins, red onion, Lollo Biondo lettuce and sliced cheese. Served with fries.'])
    ]
  },
  {
    id: 'pizzas', title: 'Pizzas',
    plates: [
      plate('four-formaggi', 'A four-cheese pizza on a wooden serving board.',
        ['4 Formaggi', 55, 'Mozzarella, Parmesan, Gorgonzola and Fontina on an oil base.'],
        ['Chicken', 55, 'Diced chicken breast, capsicum and tomato sauce.']),
      plate('hawaiian-pizza', 'Pizza topped with turkey bacon and pineapple.',
        ['Hawaiian', 60, 'Turkey bacon, pineapple, mozzarella and tomato sauce.'],
        ['Pepperoni', 60, 'Beef pepperoni, mozzarella and tomato sauce.'],
        ['Margarita', 50, 'Tomato sauce, mozzarella and Parmesan.']),
      plate('truffle-mushroom-pizza', 'A thin pizza covered with sliced mushrooms.',
        ['Truffle Mushroom', 55, 'Button mushrooms, truffle paste, truffle oil, garlic, mozzarella and tomato sauce.'],
        ['Vegetarian', 55, 'Button mushrooms, red and green capsicum, mozzarella and tomato sauce.'])
    ]
  },
  {
    id: 'pastas', title: 'Pastas',
    note: 'Chicken or salmon can be added for an extra charge.',
    plates: [
      plate('bolognese', 'Spaghetti tossed with Bolognese sauce.',
        ['Bolognese', 35, 'Your choice of pasta with tomato sauce, minced Angus beef, carrot and garlic.'],
        ['Arrabiatta', 35, 'Your choice of pasta with tomato sauce, cherry tomatoes, parsley, basil, garlic and chilli flakes.']),
      plate('cajun-pasta', 'Grilled chicken slices over rigatoni in Cajun sauce.',
        ['Cajun', 45, 'Rigatoni with chicken, Cajun sauce, cream, Parmesan, cherry tomatoes and garlic.'],
        ['Truffle Mushroom', 30, 'Rigatoni with truffle paste, truffle oil, button mushrooms and Parmesan.'],
        ['Pesto', 40, 'Your choice of pasta with basil, Parmesan, pine nuts and garlic.']),
      plate('alfredo', 'Penne coated in creamy Alfredo sauce.',
        ['Alfredo', 35, 'Your choice of pasta with cream, Parmesan, butter and garlic.'],
        ['Pink Sauce', 35, 'Your choice of pasta with tomato sauce, cream, Parmesan, Italian seasoning and garlic.'])
    ]
  }
];

const drinks = [
  {
    id: 'milkshakes', title: 'Milkshakes',
    plates: [
      plate('shake-it-pandi', 'Vanilla shake with whipped cream and a sprinkle-covered doughnut.',
        ['Shake It Pandi', 39, 'Vanilla milkshake.']),
      plate('chill-with-chi-chi', 'Chocolate shake with a chocolate doughnut.',
        ['Chill With Chi Chi', 39, 'Chocolate milkshake.']),
      plate('sleepy-delight', 'Pink strawberry shake with a pink doughnut.',
        ['Sleepy Delight', 39, 'Strawberry milkshake.']),
      plate('cheeky-champ', 'Banana shake with sliced banana.',
        ['Cheeky Champ', 25, 'Banana milkshake.']),
      plate('tiger-treat', 'Golden milkshake with mango pieces.',
        ['Tiger Treat', 35, 'Mango milkshake.']),
      plate('lions-roar', 'Pale green shake with avocado.',
        ['Lions Roar', 35, 'Avocado milkshake.'])
    ]
  },
  {
    id: 'fresh-juices', title: 'Fresh juices',
    formerAnchor: 'juices-smoothies-and-shakes',
    plates: [
      plate('apple-juice', 'A glass of apple juice with a red apple.',
        ['Apple Juice', 25]),
      plate('carrot-juice', 'Carrot juice with fresh carrots.',
        ['Carrot Juice', 25]),
      plate('orange-juice', 'Orange juice with fresh orange wedges.',
        ['Orange Juice', 25]),
      plate('mint-lemonade', 'A tall glass with mint and citrus slices.',
        ['Mint Lemonade', 20])
    ]
  },
  {
    id: 'smoothies', title: 'Smoothies',
    plates: [
      plate('acai-kicks', 'A purple smoothie topped with berries.',
        ['Açaí Kicks', 30]),
      plate('mango-paradise', 'A golden smoothie with mango cubes.',
        ['Mango Paradise', 30]),
      plate('caribbean-kiss', 'A pink smoothie with pineapple, coconut and strawberry.',
        ['Caribbean Kiss', 30])
    ]
  },
  {
    id: 'hot-drinks', title: 'Hot drinks',
    plates: [
      plate('latte', 'Latte art in the café’s leopard cup.',
        ['Latte', 20]),
      plate('cappuccino', 'Cappuccino topped with a dusting of cocoa.',
        ['Cappuccino', 20]),
      plate('flat-white', 'A flat white with milk art.',
        ['Flat White', 20]),
      plate('americano', 'Black coffee in the café’s leopard cup.',
        ['Americano', 18]),
      plate('espresso', 'Espresso with a layer of crema.',
        ['Espresso', 14]),
      plate('spanish-latte', 'A foamy Spanish latte in a café cup.',
        ['Spanish Latte', 25]),
      plate('tea', 'Tea served in the café’s leopard cup.',
        ['Tea', 10])
    ]
  },
  {
    id: 'water-soft-drinks', title: 'Water & soft drinks',
    plates: [
      plate('still-water', 'A blue-capped bottle of still water.',
        ['Still Water', 5]),
      plate('sparkling-water', 'A green glass bottle of sparkling water.',
        ['Sparkling Water', 12]),
      plate('assorted-sodas', 'Three assorted soft drink cans.',
        ['Assorted Sodas', 6]),
      plate('assorted-vimto', 'A selection of Vimto bottles.',
        ['Assorted Vimto', 6])
    ]
  }
];

const text = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

const menuCategories = [...food, ...drinks];

export function cafePrice(category, name) {
  const course = menuCategories.find(group => group.id === category);
  const item = course?.plates.flatMap(plate => plate.items).find(([dish]) => dish === name);
  if (!item) throw new Error('Unknown café menu item: ' + category + ' / ' + name);
  return item[1];
}

function categoryLinks(group, categories) {
  return `<div class="menu-index-group"><h3>${group}</h3><ul>${categories.map(({id, title}) =>
    `<li><a href="#menu-${id}">${text(title)}</a></li>`).join('')}</ul></div>`;
}

function menuPlate({photo, alt, items}, isDrink) {
  const [width, height] = isDrink ? [480, 400] : [720, 480];
  return `<div class="cafe-plate">
    <div class="plate-art"><img src="/assets/cafe-menu/dishes/${photo}.webp" width="${width}" height="${height}" alt="${text(alt)}" loading="lazy" decoding="async"></div>
    <dl class="cafe-dishes">${items.map(([name, price, detail]) =>
      `<div><dt>${text(name)}</dt><dd class="dish-price">${aed(price)}</dd>${detail ? `<dd class="dish-description">${text(detail)}</dd>` : ''}</div>`).join('')}</dl>
  </div>`;
}

function menuPage(course) {
  const {id, title, formerAnchor, note, plates} = course;
  const isDrink = drinks.includes(course);
  const headingId = formerAnchor || `heading-${id}`;
  return `<article class="cafe-menu-page${isDrink ? ' drink-menu' : ''}" id="menu-${id}" tabindex="-1" aria-labelledby="${headingId}">
    <header class="cafe-menu-heading">
      <h3 id="${headingId}">${text(title)}</h3>${note ? `<p>${text(note)}</p>` : ''}
    </header>
    <div class="menu-spread">${plates.map(plate => menuPlate(plate, isDrink)).join('')}</div>
  </article>`;
}

export function cafeMenu(icon) {
  return `<div class="cafe-menu">
    <nav class="cafe-index" aria-label="Café menu categories">
      <details><summary id="menu-categories">${icon('book')}<span>Categories</span>${icon('down')}</summary>
        <div class="menu-index-list">${categoryLinks('Food', food)}${categoryLinks('Drinks', drinks)}</div>
      </details>
    </nav>
    <div class="cafe-menu-pages">${menuCategories.map(menuPage).join('')}</div>
    <a class="menu-index-return" href="#menu-categories">All categories ${icon('down')}</a>
  </div>`;
}
