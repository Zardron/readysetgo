import { aed } from './admission.mjs';

// The park's illustrated menu supplies the dishes, prices and image references. See ARTWORK.md for the restored plates.
const food = [
  {
    id: 'breakfast', title: 'Breakfast',
    formerAnchor: 'breakfast-lunch-and-a-coffee',
    items: [
      { name: 'Eggs Your Way', price: 35, detail: 'Two eggs with sourdough bread and mixed greens.',
        photo: 'eggs-your-way', alt: 'Scrambled eggs with sourdough and a side salad.' },
      { name: 'Smoked Salmon & Avocado Croissant', price: 40, detail: 'A butter croissant with smoked salmon, avocado cream, cream cheese, capers and dill.' },
      { name: 'Chef English Breakfast', price: 45, detail: 'Two sunny-side-up eggs, a hash brown, sourdough, chicken sausage, turkey bacon, cherry tomatoes, mushrooms and red beans. Add two extra eggs for AED 10.',
        photo: 'english-breakfast', alt: 'Fried eggs, sausages, beans and toast on a breakfast plate.' },
      { name: 'French Toast', price: 40, detail: 'Brioche with maple syrup, blueberries, strawberries, icing sugar and mascarpone.',
        photo: 'french-toast', alt: 'Berry-topped brioche with mascarpone on the side.' },
      { name: 'Avocado Toast', price: 40, detail: 'Mashed avocado on sourdough with mixed greens on the side.' }
    ]
  },
  {
    id: 'kids-meals', title: 'Kids’ meals',
    formerAnchor: 'for-little-appetites',
    items: [
      { name: 'Jungle Adventure Combo', price: 45, detail: 'Four nuggets and a mini pizza with fries and juice.',
        photo: 'jungle-adventure-combo', alt: 'Mini pizza, nuggets and fries with a pot of ketchup.' },
      { name: 'Monkey Munch Nuggets', price: 40, detail: 'Six chicken nuggets with fries and juice.' },
      { name: 'Mighty Gorilla Pizza', price: 35, detail: 'Mini pizza with fries and juice.' },
      { name: 'Panda Power Slider', price: 40, detail: 'Chicken or beef slider with fries and juice.',
        photo: 'panda-power-slider', alt: 'Two small sliders with sesame buns and fries.' },
      { name: 'Sleepy Safari Dog', price: 30, detail: 'Chicken or beef hot dog with fries and juice.' },
      { name: 'Tiger Claws', price: 40, detail: 'Four chicken fingers with fries and juice.' },
      { name: 'Sloth’s Creamy Pasta', price: 30, detail: 'Your choice of pasta with pink sauce.',
        photo: 'sloths-creamy-pasta', alt: 'A bowl of penne in pink sauce with cherry tomatoes.' },
      { name: 'Chichi’s Pasta', price: 30, detail: 'Your choice of pasta with Alfredo sauce.' },
      { name: 'Rocky’s Pasta', price: 30, detail: 'Your choice of pasta with pomodoro sauce.' },
      { name: 'Tiger’s Pasta', price: 30, detail: 'Your choice of pasta with Bolognese sauce.' },
      { name: 'Panda Cheesy Mac', price: 30, detail: 'Macaroni and cheese.' }
    ]
  },
  {
    id: 'appetizers', title: 'Appetizers',
    items: [
      { name: 'Truffle & Parmesan Fries', price: 35,
        photo: 'truffle-fries', alt: 'A plate of fries topped with Parmesan.' },
      { name: 'Plain French Fries', price: 18 },
      { name: 'Sweet Potato Fries', price: 30 },
      { name: 'Potato Wedges', price: 30 },
      { name: 'Buffalo Chicken Wings', price: 40, detail: 'Marinated chicken wings in Buffalo sauce.',
        photo: 'buffalo-wings', alt: 'Sauced wings with carrot and celery sticks and a dip.' },
      { name: 'BBQ Chicken Wings', price: 40, detail: 'Marinated chicken wings in barbecue sauce.' },
      { name: 'Dynamite Shrimps', price: 35, detail: 'Tiger prawns coated in a sweet and spicy sauce.' },
      { name: 'Loaded Nachos', price: 25,
        photo: 'loaded-nachos', alt: 'Tortilla chips piled with toppings and a dollop of sour cream.' },
      { name: 'Mozzarella Sticks', price: 30, detail: 'Six pieces.' },
      { name: 'Vegetable Spring Rolls', price: 30, detail: 'Six pieces.' }
    ]
  },
  {
    id: 'salads', title: 'Salads',
    items: [
      { name: 'Teriyaki Salad', price: 50, detail: 'Salmon or chicken with mixed greens, red cabbage, snow peas, cherry tomatoes, carrot, sesame seeds and ginger sesame dressing.',
        photo: 'teriyaki-salad', alt: 'A sesame-topped fillet over mixed leaves and tomatoes.' },
      { name: 'Caesar Salad', price: 50, detail: 'Shrimp or chicken with romaine, Parmesan shavings, croutons, cherry tomatoes and Caesar dressing.' },
      { name: 'Mediterranean Salmon Salad', price: 50, detail: 'Salmon fillet, feta, olives, cucumber, mixed lettuce and cherry tomatoes with lemon vinaigrette.' },
      { name: 'Halloumi & Quinoa Fattoush Salad', price: 45, detail: 'Grilled halloumi, white quinoa, romaine, cucumber, radish, cherry tomatoes, red onion and parsley with lemon vinaigrette.',
        photo: 'halloumi-quinoa', alt: 'Grilled halloumi slices over a bowl of greens.' },
      { name: 'Greek Salad', price: 40, detail: 'Romaine, black olives, feta and cherry tomatoes with lemon vinaigrette.' },
      { name: 'Sunshine Salad', price: 40, detail: 'Mixed greens, flaked almonds, edamame, mango, orange and strawberries with sunshine dressing.',
        photo: 'sunshine-salad', alt: 'A green salad dotted with almonds, mango and strawberries.' },
      { name: 'Mexican Bean Salad', price: 30, detail: 'Black beans, red kidney beans, avocado, red onion, sweetcorn, red capsicum and coriander with lemon vinaigrette.' }
    ]
  },
  {
    id: 'burgers', title: 'Burgers',
    items: [
      { name: 'Ready Set Burger', price: 55, detail: 'A burger bun with sliced cheese, tomato, lettuce and chipotle sauce.',
        photo: 'ready-set-burger', alt: 'A cheeseburger stacked with lettuce and tomato, served with fries.' },
      { name: 'Crunchy Chicken Burger', price: 40, detail: 'Crispy chicken breast in a bun with lettuce, tomato and burger sauce.' },
      { name: 'Tricolor Mini Burger', price: 50, detail: 'Red, yellow and green buns with Angus beef, caramelised onion, Gorgonzola and burger sauce.',
        photo: 'tricolor-mini-burger', alt: 'Three mini burgers in green, yellow and red buns.' },
      { name: 'Katsu Chicken Burger', price: 40, detail: 'Chicken in a bun with lettuce, carrot, shredded cabbage, red onion, pickled gherkins and tonkatsu sauce.',
        photo: 'katsu-chicken-burger', alt: 'A crunchy chicken patty over shredded vegetables, with fries and a dip.' },
      { name: 'Smashed Burger', price: 45, detail: 'Angus beef in a bun with pickles, sliced cheese, red onion and burger sauce.' }
    ]
  },
  {
    id: 'wraps', title: 'Wraps',
    items: [
      { name: 'Chicken Fajita', price: 35, detail: 'Grilled chicken strips, capsicum, sliced cheese, avocado and truffle mayonnaise.',
        photo: 'chicken-fajita', alt: 'Two halves of a grilled chicken fajita wrap with fries.' },
      { name: 'Chicken Zinger', price: 35, detail: 'Chicken strips, lettuce, tomato and chipotle sauce.',
        photo: 'chicken-zinger', alt: 'A toasted wrap cut open to show the chicken filling.' },
      { name: 'Chicken Shawarma', price: 35, detail: 'Six pieces of pita bread with marinated chicken, romaine lettuce and shawarma sauce.',
        photo: 'chicken-shawarma', alt: 'Pieces of filled pita arranged around a pot of dip.' }
    ]
  },
  {
    id: 'mains', title: 'Mains',
    items: [
      { name: 'Shish Tawook', price: 45, detail: 'Grilled chicken with pita bread and fries.',
        photo: 'shish-tawook', alt: 'Grilled chicken skewers with pita and fries.' },
      { name: 'Beef Teriyaki', price: 65, detail: 'Beef tenderloin with carrot, cucumber and rice.',
        photo: 'beef-teriyaki', alt: 'Teriyaki beef beside rice, carrot and curled vegetables.' },
      { name: 'Stir Fry Vege', price: 45, detail: 'Grilled chicken with broccoli, carrot, snow peas, sweetcorn and rice.',
        photo: 'stir-fry-vege', alt: 'Chicken strips, greens and a mound of rice.' },
      { name: 'Sweet & Sour Chicken', price: 40, detail: 'Chicken breast, pineapple and red, green and yellow capsicum, served with rice.',
        photo: 'sweet-and-sour-chicken', alt: 'Sweet and sour chicken with peppers and a side of rice.' },
      { name: 'Dynamite Chicken', price: 40, detail: 'Chicken breast in a sweet and spicy sauce with rice.' },
      { name: 'Chicken Milanese', price: 40, detail: 'Chicken breast with grated Parmesan, mixed greens, cherry tomatoes and olives.',
        photo: 'chicken-milanese', alt: 'Breaded chicken with Parmesan and mixed greens.' },
      { name: 'Chicken Hot Dog', price: 35, detail: 'In a roll with pickled gherkins, red onion, Lollo Biondo lettuce and sliced cheese. Served with fries.',
        photo: 'hot-dog', alt: 'A hot dog served with fries and two dips.' },
      { name: 'Beef Hot Dog', price: 35, detail: 'In a roll with pickled gherkins, red onion, Lollo Biondo lettuce and sliced cheese. Served with fries.' }
    ]
  },
  {
    id: 'pizzas', title: 'Pizzas',
    items: [
      { name: '4 Formaggi', price: 55, detail: 'Mozzarella, Parmesan, Gorgonzola and Fontina on an oil base.',
        photo: 'four-formaggi', alt: 'A four-cheese pizza on a wooden serving board.' },
      { name: 'Chicken', price: 55, detail: 'Diced chicken breast, capsicum and tomato sauce.' },
      { name: 'Hawaiian', price: 60, detail: 'Turkey bacon, pineapple, mozzarella and tomato sauce.',
        photo: 'hawaiian-pizza', alt: 'Pizza topped with turkey bacon and pineapple.' },
      { name: 'Pepperoni', price: 60, detail: 'Beef pepperoni, mozzarella and tomato sauce.' },
      { name: 'Margarita', price: 50, detail: 'Tomato sauce, mozzarella and Parmesan.' },
      { name: 'Truffle Mushroom', price: 55, detail: 'Button mushrooms, truffle paste, truffle oil, garlic, mozzarella and tomato sauce.',
        photo: 'truffle-mushroom-pizza', alt: 'A thin pizza covered with sliced mushrooms.' },
      { name: 'Vegetarian', price: 55, detail: 'Button mushrooms, red and green capsicum, mozzarella and tomato sauce.' }
    ]
  },
  {
    id: 'pastas', title: 'Pastas',
    note: 'Chicken or salmon can be added for an extra charge.',
    items: [
      { name: 'Bolognese', price: 35, detail: 'Your choice of pasta with tomato sauce, minced Angus beef, carrot and garlic.',
        photo: 'bolognese', alt: 'Spaghetti tossed with Bolognese sauce.' },
      { name: 'Arrabiatta', price: 35, detail: 'Your choice of pasta with tomato sauce, cherry tomatoes, parsley, basil, garlic and chilli flakes.' },
      { name: 'Cajun', price: 45, detail: 'Rigatoni with chicken, Cajun sauce, cream, Parmesan, cherry tomatoes and garlic.',
        photo: 'cajun-pasta', alt: 'Grilled chicken slices over rigatoni in Cajun sauce.' },
      { name: 'Truffle Mushroom', price: 30, detail: 'Rigatoni with truffle paste, truffle oil, button mushrooms and Parmesan.' },
      { name: 'Pesto', price: 40, detail: 'Your choice of pasta with basil, Parmesan, pine nuts and garlic.' },
      { name: 'Alfredo', price: 35, detail: 'Your choice of pasta with cream, Parmesan, butter and garlic.',
        photo: 'alfredo', alt: 'Penne coated in creamy Alfredo sauce.' },
      { name: 'Pink Sauce', price: 35, detail: 'Your choice of pasta with tomato sauce, cream, Parmesan, Italian seasoning and garlic.' }
    ]
  }
];

const drinks = [
  {
    id: 'milkshakes', title: 'Milkshakes',
    items: [
      { name: 'Shake It Pandi', price: 39, detail: 'Vanilla milkshake.',
        photo: 'shake-it-pandi', alt: 'Vanilla shake with whipped cream and a sprinkle-covered doughnut.' },
      { name: 'Chill With Chi Chi', price: 39, detail: 'Chocolate milkshake.',
        photo: 'chill-with-chi-chi', alt: 'Chocolate shake with a chocolate doughnut.' },
      { name: 'Sleepy Delight', price: 39, detail: 'Strawberry milkshake.',
        photo: 'sleepy-delight', alt: 'Pink strawberry shake with a pink doughnut.' },
      { name: 'Cheeky Champ', price: 25, detail: 'Banana milkshake.',
        photo: 'cheeky-champ', alt: 'Banana shake with sliced banana.' },
      { name: 'Tiger Treat', price: 35, detail: 'Mango milkshake.',
        photo: 'tiger-treat', alt: 'Golden milkshake with mango pieces.' },
      { name: 'Lions Roar', price: 35, detail: 'Avocado milkshake.',
        photo: 'lions-roar', alt: 'Pale green shake with avocado.' }
    ]
  },
  {
    id: 'fresh-juices', title: 'Fresh juices',
    formerAnchor: 'juices-smoothies-and-shakes',
    items: [
      { name: 'Apple Juice', price: 25,
        photo: 'apple-juice', alt: 'A glass of apple juice with a red apple.' },
      { name: 'Carrot Juice', price: 25,
        photo: 'carrot-juice', alt: 'Carrot juice with fresh carrots.' },
      { name: 'Orange Juice', price: 25,
        photo: 'orange-juice', alt: 'Orange juice with fresh orange wedges.' },
      { name: 'Mint Lemonade', price: 20,
        photo: 'mint-lemonade', alt: 'A tall glass with mint and citrus slices.' }
    ]
  },
  {
    id: 'smoothies', title: 'Smoothies',
    items: [
      { name: 'Açaí Kicks', price: 30,
        photo: 'acai-kicks', alt: 'A purple smoothie topped with berries.' },
      { name: 'Mango Paradise', price: 30,
        photo: 'mango-paradise', alt: 'A golden smoothie with mango cubes.' },
      { name: 'Caribbean Kiss', price: 30,
        photo: 'caribbean-kiss', alt: 'A pink smoothie with pineapple, coconut and strawberry.' }
    ]
  },
  {
    id: 'hot-drinks', title: 'Hot drinks',
    items: [
      { name: 'Latte', price: 20,
        photo: 'latte', alt: 'Latte art in the café’s leopard cup.' },
      { name: 'Cappuccino', price: 20,
        photo: 'cappuccino', alt: 'Cappuccino topped with a dusting of cocoa.' },
      { name: 'Flat White', price: 20,
        photo: 'flat-white', alt: 'A flat white with milk art.' },
      { name: 'Americano', price: 18,
        photo: 'americano', alt: 'Black coffee in the café’s leopard cup.' },
      { name: 'Espresso', price: 14,
        photo: 'espresso', alt: 'Espresso with a layer of crema.' },
      { name: 'Spanish Latte', price: 25,
        photo: 'spanish-latte', alt: 'A foamy Spanish latte in a café cup.' },
      { name: 'Tea', price: 10,
        photo: 'tea', alt: 'Tea served in the café’s leopard cup.' }
    ]
  },
  {
    id: 'water-soft-drinks', title: 'Water & soft drinks',
    items: [
      { name: 'Still Water', price: 5,
        photo: 'still-water', alt: 'A blue-capped bottle of still water.' },
      { name: 'Sparkling Water', price: 12,
        photo: 'sparkling-water', alt: 'A green glass bottle of sparkling water.' },
      { name: 'Assorted Sodas', price: 6,
        photo: 'assorted-sodas', alt: 'Three assorted soft drink cans.' },
      { name: 'Assorted Vimto', price: 6,
        photo: 'assorted-vimto', alt: 'A selection of Vimto bottles.' }
    ]
  }
];

const text = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

const menuCategories = [...food, ...drinks];

export function cafePrice(category, name) {
  const course = menuCategories.find(group => group.id === category);
  const item = course?.items.find(dish => dish.name === name);
  if (!item) throw new Error('Unknown café menu item: ' + category + ' / ' + name);
  return item.price;
}

function categoryLinks(group, categories) {
  return `<div class="menu-index-group"><h4>${group}</h4><ul>${categories.map(({id, title}) =>
    `<li><a href="#menu-${id}">${text(title)}</a></li>`).join('')}</ul></div>`;
}

function menuPage(course, icon, placeholder) {
  const {id, title, formerAnchor, note, items} = course;
  const isDrink = drinks.includes(course);
  const headingId = formerAnchor || `heading-${id}`;
  const firstPhoto = items.findIndex(item => item.photo);
  const entries = items.map(({name, price, detail, photo, alt}, index) => {
    const photoId = `photo-${id}-${index + 1}`;
    const dishName = text(name);
    const amount = aed(price);
    const label = photo ? `<label>
      <input class="sr dish-selector" type="radio" name="photos-${id}" aria-controls="${photoId}"${index === firstPhoto ? ' checked' : ''}>
      ${dishName} ${icon('camera')}<span class="sr">, view photo</span>
    </label>` : dishName;
    return `<li class="menu-dish" style="--dish-row:${index + 1}">
      <div class="dish-entry">
        <h4 class="dish-name">${label}</h4><span class="dish-price">${amount}</span>
        ${detail ? `<p class="dish-description">${text(detail)}</p>` : ''}
        ${photo ? '' : placeholder}
      </div>
      ${photo ? `<figure class="dish-photo" id="${photoId}">
        <div class="dish-media"><img src="/assets/cafe-menu/${isDrink ? 'dishes' : 'plates'}/${photo}.webp"
          width="${isDrink ? 480 : 800}" height="${isDrink ? 400 : 600}" alt="${text(alt)}" loading="lazy" decoding="async"></div>
        <figcaption><span class="dish-caption-name">${dishName}</span><span class="dish-caption-price">${amount}</span>
          ${isDrink ? '' : '<small class="dish-credit">AI-restored menu image</small>'}</figcaption>
      </figure>` : ''}
    </li>`;
  }).join('');
  return `<article class="cafe-menu-page${isDrink ? ' drink-menu' : ''}" id="menu-${id}" tabindex="-1" aria-labelledby="${headingId}">
    <header class="cafe-menu-heading">
      <div><h3 id="${headingId}">${text(title)}</h3>${note ? `<p>${text(note)}</p>` : ''}</div>
      ${firstPhoto >= 0 ? `<span class="dish-guide">${icon('camera')} Select a camera to view a photo</span>` : ''}
    </header>
    <ul class="cafe-dishes" role="list" style="--dish-count:${items.length}">${entries}</ul>
  </article>`;
}

export function cafeMenu(icon) {
  const placeholder = '<span class="dish-placeholder">No photo available</span>';
  return `<div class="cafe-menu">
    <nav class="cafe-index" id="menu-categories" aria-label="Café menu categories" tabindex="-1">
      <h3 class="menu-index-heading"><span>${icon('book')} Categories</span>
        <button type="button" class="menu-index-toggle" aria-expanded="false" aria-controls="cafe-category-links">${icon('book')} Categories ${icon('down')}</button>
      </h3>
      <div class="menu-index-list" id="cafe-category-links">${categoryLinks('Food', food)}${categoryLinks('Drinks', drinks)}</div>
    </nav>
    <div class="cafe-menu-pages">${menuCategories.map(course => menuPage(course, icon, placeholder)).join('')}
      <a class="menu-index-return" href="#menu-categories">All categories ${icon('down')}</a>
    </div>
    <template id="cafe-photo-fallback">${placeholder}</template>
  </div>`;
}
