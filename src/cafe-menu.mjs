import { aed } from './admission.mjs';

// Prices and options come from the café’s thirteen illustrated menu sheets in assets/.
const food = [
  {
    id: 'breakfast', title: 'Breakfast',
    formerAnchor: 'breakfast-lunch-and-a-coffee',
    items: [
      ['Eggs Your Way', 35, 'Two eggs with sourdough bread and mixed greens.'],
      ['Smoked Salmon & Avocado Croissant', 40, 'A butter croissant with smoked salmon, avocado cream, cream cheese, capers and dill.'],
      ['Chef English Breakfast', 45, 'Two sunny-side-up eggs, a hash brown, sourdough, chicken sausage, turkey bacon, cherry tomatoes, mushrooms and red beans. Add two extra eggs for AED 10.'],
      ['French Toast', 40, 'Brioche with maple syrup, blueberries, strawberries, icing sugar and mascarpone.'],
      ['Avocado Toast', 40, 'Mashed avocado on sourdough with mixed greens on the side.']
    ]
  },
  {
    id: 'kids-meals', title: 'Kids’ meals',
    formerAnchor: 'for-little-appetites',
    items: [
      ['Jungle Adventure Combo', 45, 'Four nuggets and a mini pizza with fries and juice.'],
      ['Monkey Munch Nuggets', 40, 'Six chicken nuggets with fries and juice.'],
      ['Mighty Gorilla Pizza', 35, 'Mini pizza with fries and juice.'],
      ['Panda Power Slider', 40, 'Chicken or beef slider with fries and juice.'],
      ['Sleepy Safari Dog', 30, 'Chicken or beef hot dog with fries and juice.'],
      ['Tiger Claws', 40, 'Four chicken fingers with fries and juice.'],
      ['Sloth’s Creamy Pasta', 30, 'Your choice of pasta with pink sauce.'],
      ['Chichi’s Pasta', 30, 'Your choice of pasta with Alfredo sauce.'],
      ['Rocky’s Pasta', 30, 'Your choice of pasta with pomodoro sauce.'],
      ['Tiger’s Pasta', 30, 'Your choice of pasta with Bolognese sauce.'],
      ['Panda Cheesy Mac', 30, 'Macaroni and cheese.']
    ]
  },
  {
    id: 'appetizers', title: 'Appetizers',
    items: [
      ['Truffle & Parmesan Fries', 35],
      ['Plain French Fries', 18],
      ['Sweet Potato Fries', 30],
      ['Potato Wedges', 30],
      ['Buffalo Chicken Wings', 40, 'Marinated chicken wings in Buffalo sauce.'],
      ['BBQ Chicken Wings', 40, 'Marinated chicken wings in barbecue sauce.'],
      ['Dynamite Shrimps', 35, 'Tiger prawns coated in a sweet and spicy sauce.'],
      ['Loaded Nachos', 25],
      ['Mozzarella Sticks', 30, 'Six pieces.'],
      ['Vegetable Spring Rolls', 30, 'Six pieces.']
    ]
  },
  {
    id: 'salads', title: 'Salads',
    items: [
      ['Teriyaki Salad', 50, 'Salmon or chicken with mixed greens, red cabbage, snow peas, cherry tomatoes, carrot, sesame seeds and ginger sesame dressing.'],
      ['Caesar Salad', 50, 'Shrimp or chicken with romaine, Parmesan shavings, croutons, cherry tomatoes and Caesar dressing.'],
      ['Mediterranean Salmon Salad', 50, 'Salmon fillet, feta, olives, cucumber, mixed lettuce and cherry tomatoes with lemon vinaigrette.'],
      ['Halloumi & Quinoa Fattoush Salad', 45, 'Grilled halloumi, white quinoa, romaine, cucumber, radish, cherry tomatoes, red onion and parsley with lemon vinaigrette.'],
      ['Greek Salad', 40, 'Romaine, black olives, feta and cherry tomatoes with lemon vinaigrette.'],
      ['Sunshine Salad', 40, 'Mixed greens, flaked almonds, edamame, mango, orange and strawberries with sunshine dressing.'],
      ['Mexican Bean Salad', 30, 'Black beans, red kidney beans, avocado, red onion, sweetcorn, red capsicum and coriander with lemon vinaigrette.']
    ]
  },
  {
    id: 'burgers', title: 'Burgers',
    items: [
      ['Ready Set Burger', 55, 'A burger bun with sliced cheese, tomato, lettuce and chipotle sauce.'],
      ['Crunchy Chicken Burger', 40, 'Crispy chicken breast in a bun with lettuce, tomato and burger sauce.'],
      ['Tricolor Mini Burger', 50, 'Red, yellow and green buns with Angus beef, caramelised onion, Gorgonzola and burger sauce.'],
      ['Katsu Chicken Burger', 40, 'Chicken in a bun with lettuce, carrot, shredded cabbage, red onion, pickled gherkins and tonkatsu sauce.'],
      ['Smashed Burger', 45, 'Angus beef in a bun with pickles, sliced cheese, red onion and burger sauce.']
    ]
  },
  {
    id: 'wraps', title: 'Wraps',
    items: [
      ['Chicken Fajita', 35, 'Grilled chicken strips, capsicum, sliced cheese, avocado and truffle mayonnaise.'],
      ['Chicken Zinger', 35, 'Chicken strips, lettuce, tomato and chipotle sauce.'],
      ['Chicken Shawarma', 35, 'Six pieces of pita bread with marinated chicken, romaine lettuce and shawarma sauce.']
    ]
  },
  {
    id: 'mains', title: 'Mains',
    items: [
      ['Shish Tawook', 45, 'Grilled chicken with pita bread and fries.'],
      ['Beef Teriyaki', 65, 'Beef tenderloin with carrot, cucumber and rice.'],
      ['Stir Fry Vege', 45, 'Grilled chicken with broccoli, carrot, snow peas, sweetcorn and rice.'],
      ['Sweet & Sour Chicken', 40, 'Chicken breast, pineapple and red, green and yellow capsicum, served with rice.'],
      ['Dynamite Chicken', 40, 'Chicken breast in a sweet and spicy sauce with rice.'],
      ['Chicken Milanese', 40, 'Chicken breast with grated Parmesan, mixed greens, cherry tomatoes and olives.'],
      ['Chicken Hot Dog', 35, 'In a roll with pickled gherkins, red onion, Lollo Biondo lettuce and sliced cheese. Served with fries.'],
      ['Beef Hot Dog', 35, 'In a roll with pickled gherkins, red onion, Lollo Biondo lettuce and sliced cheese. Served with fries.']
    ]
  },
  {
    id: 'pizzas', title: 'Pizzas',
    items: [
      ['4 Formaggi', 55, 'Mozzarella, Parmesan, Gorgonzola and Fontina on an oil base.'],
      ['Chicken', 55, 'Diced chicken breast, capsicum and tomato sauce.'],
      ['Hawaiian', 60, 'Turkey bacon, pineapple, mozzarella and tomato sauce.'],
      ['Pepperoni', 60, 'Beef pepperoni, mozzarella and tomato sauce.'],
      ['Margarita', 50, 'Tomato sauce, mozzarella and Parmesan.'],
      ['Truffle Mushroom', 55, 'Button mushrooms, truffle paste, truffle oil, garlic, mozzarella and tomato sauce.'],
      ['Vegetarian', 55, 'Button mushrooms, red and green capsicum, mozzarella and tomato sauce.']
    ]
  },
  {
    id: 'pastas', title: 'Pastas',
    note: 'Chicken or salmon can be added for an extra charge.',
    items: [
      ['Bolognese', 35, 'Your choice of pasta with tomato sauce, minced Angus beef, carrot and garlic.'],
      ['Arrabiatta', 35, 'Your choice of pasta with tomato sauce, cherry tomatoes, parsley, basil, garlic and chilli flakes.'],
      ['Cajun', 45, 'Rigatoni with chicken, Cajun sauce, cream, Parmesan, cherry tomatoes and garlic.'],
      ['Truffle Mushroom', 30, 'Rigatoni with truffle paste, truffle oil, button mushrooms and Parmesan.'],
      ['Pesto', 40, 'Your choice of pasta with basil, Parmesan, pine nuts and garlic.'],
      ['Alfredo', 35, 'Your choice of pasta with cream, Parmesan, butter and garlic.'],
      ['Pink Sauce', 35, 'Your choice of pasta with tomato sauce, cream, Parmesan, Italian seasoning and garlic.']
    ]
  }
];

const drinks = [
  {
    id: 'milkshakes', title: 'Milkshakes',
    items: [
      ['Shake It Pandi', 39, 'Vanilla milkshake.'],
      ['Chill With Chi Chi', 39, 'Chocolate milkshake.'],
      ['Sleepy Delight', 39, 'Strawberry milkshake.'],
      ['Cheeky Champ', 25, 'Banana milkshake.'],
      ['Tiger Treat', 35, 'Mango milkshake.'],
      ['Lions Roar', 35, 'Avocado milkshake.']
    ]
  },
  {
    id: 'fresh-juices', title: 'Fresh juices',
    formerAnchor: 'juices-smoothies-and-shakes',
    items: [['Apple Juice', 25], ['Carrot Juice', 25], ['Orange Juice', 25], ['Mint Lemonade', 20]]
  },
  {
    id: 'smoothies', title: 'Smoothies',
    items: [['Açaí Kicks', 30], ['Mango Paradise', 30], ['Caribbean Kiss', 30]]
  },
  {
    id: 'hot-drinks', title: 'Hot drinks',
    items: [['Latte', 20], ['Cappuccino', 20], ['Flat White', 20], ['Americano', 18], ['Espresso', 14], ['Spanish Latte', 25], ['Tea', 10]]
  },
  {
    id: 'water-soft-drinks', title: 'Water & soft drinks',
    items: [['Still Water', 5], ['Sparkling Water', 12], ['Assorted Sodas', 6], ['Assorted Vimto', 6]]
  }
];

const text = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

const menuCategories = [...food, ...drinks];

export function cafePrice(category, name) {
  const item = menuCategories.find(group => group.id === category)?.items.find(([dish]) => dish === name);
  if (!item) throw new Error('Unknown café menu item: ' + category + ' / ' + name);
  return item[1];
}

function categoryLinks(group, categories) {
  return `<div class="menu-index-group"><h3>${group}</h3><ul>${categories.map(({id, title}) =>
    `<li><a href="#menu-${id}">${text(title)}</a></li>`).join('')}</ul></div>`;
}

function menuPage({id, title, formerAnchor, note, items}) {
  const headingId = formerAnchor || `heading-${id}`;
  return `<article class="cafe-menu-page" id="menu-${id}" tabindex="-1" aria-labelledby="${headingId}">
    <header class="cafe-menu-heading">
      <div><h3 id="${headingId}">${text(title)}</h3>${note ? `<p>${text(note)}</p>` : ''}</div>
      <img class="menu-dish-photo" src="/assets/cafe-menu/${id}.webp" alt="" width="320" height="320" loading="lazy" decoding="async">
    </header>
    <dl class="cafe-dishes">${items.map(([name, price, detail]) =>
      `<div><dt>${text(name)}</dt><dd class="dish-price">${aed(price)}</dd>${detail ? `<dd class="dish-description">${text(detail)}</dd>` : ''}</div>`).join('')}</dl>
  </article>`;
}

export function cafeMenu(icon) {
  return `<div class="cafe-menu">
    <nav class="cafe-index" aria-label="Café menu categories">
      <details open><summary id="menu-categories">${icon('book')}<span>Menu categories</span>${icon('down')}</summary>
        <div class="menu-index-list">${categoryLinks('Food', food)}${categoryLinks('Drinks', drinks)}</div>
      </details>
    </nav>
    <div class="cafe-menu-pages">${menuCategories.map(menuPage).join('')}
      <a class="menu-index-return" href="#menu-categories">${icon('book')}All categories</a>
    </div>
  </div>`;
}
