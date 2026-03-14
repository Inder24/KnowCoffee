# KnowCoffee ☕

An interactive frontend-only educational web app where you click ingredients into a virtual glass and the app identifies the coffee drink you've made.

**Live demo:** https://inderpreet-singh.github.io/KnowCoffee/ *(after GitHub Pages setup)*

---

## Run Locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173/KnowCoffee/

## Build

```bash
npm run build
```

Output goes to `dist/`. Preview with:

```bash
npm run preview
```

## Deploy to GitHub Pages

Push to `main` — GitHub Actions automatically builds and deploys.

**First-time setup:**
1. Go to your repo → Settings → Pages
2. Under "Source", select **GitHub Actions**
3. Push any commit to `main`

---

## How It Works

1. Click ingredients from the shelf to add them to your glass
2. The matching algorithm scores each known recipe against your selection
3. The best match is shown with origin, description, fun fact, and serving vessel
4. Grouped drinks (e.g. Espresso / Ristretto / Doppio) appear as alternatives

---

## Supported Drinks (25)

| Drink | Origin |
|---|---|
| Espresso | Italy |
| Ristretto | Italy |
| Doppio | Italy |
| Americano | USA |
| Long Black | Australia / NZ |
| Macchiato | Italy |
| Cortado | Spain |
| Flat White | Australia / NZ |
| Cappuccino | Italy |
| Latte | Italy |
| Café au Lait | France |
| Mocha | Yemen / Global |
| Affogato | Italy |
| Iced Americano | Global |
| Iced Latte | Global |
| Cold Brew | Japan (Kyoto) |
| Frappuccino | USA |
| White Mocha | Global |
| Kopi | Singapore / Malaysia |
| Kopi O | Singapore / Malaysia |
| Kopi C | Singapore / Malaysia |
| Vietnamese Coffee | Vietnam |
| Irish Coffee | Ireland |
| Piccolo Latte | Australia |
| Red Eye | USA |

---

## Tech Stack

- **React 18** + **Vite** — fast dev/build
- **Tailwind CSS** — utility-first warm coffee aesthetic
- **Pure CSS animations** — pour-in, foam-settle, slide-in effects
- **No backend** — fully static, deploys to GitHub Pages

## File Structure

```
src/
├── data/coffeeData.js          # 11 ingredients + 25 drink recipes
├── hooks/useRecipeMatcher.js   # Scoring algorithm
├── components/
│   ├── Header.jsx
│   ├── IngredientShelf.jsx     # Clickable ingredient grid
│   ├── CoffeeGlass.jsx         # Animated SVG glass with layers
│   ├── DrinkResult.jsx         # Matched drink card + alternatives
│   └── ResetButton.jsx
└── App.jsx                     # 3-column responsive layout
```
