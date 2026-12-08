// All menu content lives here as plain JSON-style data. To add a dish, copy one line and edit it.
// price = rands (a number). veg = true for vegetarian dishes.
// image is optional: add  image: "images/my-photo.jpg"  to use your own photo.
// Without it, the category illustration from the images folder is used.

const MENU = [
  { id: "pizzas", name: "Pizzas", items: [
    { name: "Margherita", description: "Tomato sauce, mozzarella and fresh basil on a hand-tossed base.", price: 89, veg: true },
    { name: "Pepperoni Supreme", description: "Double pepperoni, mozzarella and a drizzle of chilli oil.", price: 119, veg: false },
    { name: "Peri-Peri Chicken", description: "Grilled chicken, red onion, peppadews and peri-peri sauce.", price: 129, veg: false },
    { name: "Boerewors Braai", description: "Boerewors slices, caramelised onion and a smoky braai-sauce base.", price: 139, veg: false },
    { name: "Biltong & Feta", description: "Thin-sliced biltong, feta, red onion and rocket.", price: 145, veg: false },
    { name: "Chakalaka Veg", description: "Spicy chakalaka relish, peppers, sweetcorn and mozzarella.", price: 109, veg: true }
  ]},
  { id: "sides", name: "Sides", items: [
    { name: "Garlic Bread", description: "Toasted ciabatta with garlic butter and parsley.", price: 45, veg: true },
    { name: "Peri-Peri Wings (8)", description: "Crispy chicken wings tossed in peri-peri sauce.", price: 79, veg: false },
    { name: "Slap Chips", description: "Soft, vinegar-soaked chips just like the takeaway shop.", price: 39, veg: true, prep: 9 },
    { name: "Chakalaka Cheese Bread", description: "Cheesy bread topped with warm chakalaka.", price: 59, veg: true },
    { name: "Greek Salad", description: "Cucumber, tomato, olives and feta with oregano dressing.", price: 55, veg: true }
  ]},
  { id: "desserts", name: "Desserts", items: [
    { name: "Malva Pudding", description: "Sticky apricot sponge served with hot custard.", price: 48, veg: true },
    { name: "Peppermint Crisp Tart", description: "Layers of caramel, cream and crushed peppermint chocolate.", price: 52, veg: true },
    { name: "Koeksister Bites", description: "Sweet syrupy dough bites, crisp outside and soft inside.", price: 45, veg: true },
    { name: "Chocolate Lava Cake", description: "Warm cake with a molten centre and vanilla ice cream.", price: 55, veg: true }
  ]},
  { id: "drinks", name: "Drinks", items: [
    { name: "Fountain Cola 500ml", description: "Ice-cold, with free refills at the table.", price: 28, veg: true },
    { name: "Ginger Beer", description: "Sharp, spicy and fizzy. A local favourite.", price: 30, veg: true },
    { name: "Sparkling Apple Juice", description: "Crisp apple juice with a bubbly finish.", price: 32, veg: true },
    { name: "Rooibos Iced Tea", description: "Brewed daily, lightly sweetened with a lemon slice.", price: 32, veg: true },
    { name: "Caramel Milkshake", description: "Thick and creamy with a caramel swirl.", price: 49, veg: true }
  ]},
  { id: "deals", name: "Deals", items: [
    { name: "Twin Pizza Deal", description: "Two medium pizzas of your choice.", price: 189, veg: false },
    { name: "Family Feast", description: "Large pizza, garlic bread, 8 wings and a 1.5L drink.", price: 249, veg: false },
    { name: "Lunch for One", description: "Personal pizza, side salad and a drink. Until 15:00.", price: 95, veg: false },
    { name: "Veggie Date Night", description: "Medium Chakalaka Veg pizza, two drinks and a shared malva pudding.", price: 179, veg: true }
  ]}
];

// Minutes to prepare each category. An item can override it by adding  prep: 20  to its line.
const PREP_MINUTES = { pizzas: 14, sides: 7, desserts: 5, drinks: 2, deals: 16 };

// Give every item a unique id like "pizzas-0" so the order list can find it later.
MENU.forEach(function (category) {
  category.items.forEach(function (item, index) {
    item.id = category.id + "-" + index;
    item.category = category.id;
    item.prep = item.prep || PREP_MINUTES[category.id]; // use the category's time unless the item sets its own
  });
});

// A flat list of every item, handy for searching and for the order list.
const ALL_ITEMS = MENU.flatMap(function (category) { return category.items; });

// Trading hours. Times are 24-hour, in South African time.
const HOURS = [
  { day: "Sunday",    open: 10, close: 21 },
  { day: "Monday",    open: 10, close: 22 },
  { day: "Tuesday",   open: 10, close: 22 },
  { day: "Wednesday", open: 10, close: 22 },
  { day: "Thursday",  open: 10, close: 22 },
  { day: "Friday",    open: 10, close: 23 },
  { day: "Saturday",  open: 10, close: 23 }
];
