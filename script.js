
// ======================= data.js =======================
// All menu content lives here as plain JSON-style data. To add a dish, copy one line and edit it.
// price = rands (a number). veg = true for vegetarian dishes.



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
  ]}
]
