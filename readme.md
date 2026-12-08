# Pizza Hut South Africa: Digital Table Menu

A mobile-first digital menu that a diner opens by scanning a QR code at the table.
Built for the Sherbet Agency Software Developer Intern assessment.

**Live site:** TODO paste your Netlify / Vercel / GitHub Pages link
**Repository:** TODO paste your GitHub link

---

## 1. Features
- Sticky header: custom wordmark (SVG roof + text), tagline, Open/Closed badge and a trading-hours panel (South African time)
- Sticky category tabs (Pizzas, Sides, Desserts, Drinks, Deals) that highlight on scroll and on click
- Live search with a friendly "No items found" message and a reset button
- Vegetarian filter that works together with the search
- Table order drawer: table number, quantities, running total
- Light mode and dark mode toggle (follows the phone's setting by default, and remembers your choice)
- Food illustrations on every item
- Hover effects: green for vegetarian, red for non-vegetarian. Cards also pop (scale, glow and the same colour) when they are in the middle of the screen while scrolling, and fade in as they appear
- Deal of the day (changes with the day of the week)
- Estimated time to your table, based on prep times, oven capacity and rush hours

## 2. How to run
No install and no build step.

1. Download or clone the project.
2. Open `index.html` in a browser (double-click it).
3. To test on your phone, install the VS Code **Live Server** extension, right-click `index.html`, choose "Open with Live Server", then open the shown address on a phone on the same Wi-Fi.

To deploy: drag the project folder into Netlify Drop, or push to GitHub and turn on GitHub Pages.

## 3. Project structure
| File | What it does |
|---|---|
| `index.html` | Page structure: header, menu container, order drawer |
| `css/styles.css` | All styling. Colours are variables at the top (light and dark themes) |
| `js/data.js` | Menu data (JSON-style) and trading hours |
| `js/hours.js` | Open/Closed badge, using Africa/Johannesburg time |
| `js/render.js` | Turns data into HTML; search and veg filtering; empty state |
| `js/estimate.js` | Works out the estimated ready-and-served time for an order |
| `js/order.js` | Order list, total, open/close drawer |
| `js/main.js` | Page state, event listeners, tab highlighting, scroll highlight, theme |
| `images/` | Food illustrations (one per category) |

## 4. Design choices
TODO: write these in your own words. Ideas to cover:
- Why red, white and charcoal (recognisable brand feel without using brand files)
- Why tabs scroll sideways on phones (fits five categories on a narrow screen)
- Why one column on phones and two on desktop
- Why green/red hover colours (matches the vegetarian mark on menus)
- Why the order drawer slides from the bottom on phones (easy to reach with a thumb)

## 5. Trade-offs
- **Plain HTML/CSS/JS instead of React:** fewer concepts, no build tools, easy to explain line by line. The cost is that the code builds HTML strings by hand instead of using components.
- **Menu data in `data.js` instead of a `.json` file:** a `.json` file needs `fetch()`, and browsers block that when you open a file by double-clicking. Keeping it in JavaScript means it works everywhere.
- **Illustrations instead of photos:** one drawing per category keeps the site light and avoids licensing issues. Add real photos with `image: "images/name.jpg"` on an item.
- **Time estimate is a simple rule-based guess:** prep time per category, 2 pizzas per oven batch, extra minutes at lunch and dinner rush. It does not know the real kitchen queue because there is no back end.
- **Order is not sent anywhere:** there is no back end, so the drawer is a summary to show the waiter.
- **Order is not saved on refresh.**

## 6. What I left out
TODO: list what you chose not to build (for example: payments, sending orders to the kitchen, real photos, multiple languages, accessibility testing with a screen reader).

## 7. Time spent
TODO: be honest, for example "about X hours over Y days".

## 8. AI tools used
TODO: be specific and honest. The brief asks you to say how you used AI and to be able to explain every line. Template:

- **Tool:** Claude (Anthropic)
- **What I used it for:** TODO (for example: generating a first version of the code structure, the SVG food illustrations, the README template)
- **What I changed or wrote myself:** TODO (for example: menu items and prices, colours, wording, bug fixes)
- **How I checked it:** TODO (for example: read every file, tested on my phone, tested search with no results)

## 9. Test checklist
- [ ] Phone width (about 375px) and desktop width
- [ ] Tabs highlight while scrolling and when clicked
- [ ] Search finds "chicken", and shows the empty message for "xyz"
- [ ] Vegetarian toggle hides non-veg items, and still works with search
- [ ] Order drawer opens, totals are correct, Clear order works
- [ ] Estimate grows when you add 3+ pizzas, and shows "busy" at 12:00-14:00 and 18:00-20:30
- [ ] Light/dark toggle works and is remembered after refresh
