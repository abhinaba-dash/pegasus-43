# Pegasus 43 product page

Built with Next.js and Tailwind CSS.

This is a practice project. It is not affiliated with or endorsed by Nike.

## Run it on your laptop

Double-click `start.command`. Your browser opens the site by itself.

Or, in a terminal inside this folder:

    npm install
    npm run dev

Then open http://localhost:3000. You need Node.js 20.9 or newer from https://nodejs.org.

## What to edit

| To change | Edit |
|---|---|
| Sizes, stock, price | `nike_pegasus_size_stock_….json` |
| Photo, specs, reviews | `content.json` (put photos in `public/`) |
| Colors and fonts | `app/globals.css` |
| Size buttons | `components/SizeGrid.tsx` |
| Order bar and order steps | `components/OrderFlow.tsx` |
