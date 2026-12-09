# BIO 101 plate site

Open `index.html` in a browser. There is nothing to install.

## Add your drawings
Replace the files in `art/`, keeping the same names: `plate.png`, `fruit.png`,
`beef.png`, `vegetable.png`, `chicken.png`, `dairy.png`. The plants in the
Vegetable plot are `corn.png`, `beans.png` and `squash.png`; draw those on
square canvases of the same size, because they stack on top of each other. Use transparent PNGs,
cropped close to the drawing. Food positions and sizes are the `--x`, `--y`
and `--w` values in `css/style.css` (there is a second set for phones).

## Add your writing
Each section is a file in `sections/`. Replace each line marked `TODO`, and
remove `class="todo"` so the dashed box goes away.

## Add real LER numbers
Edit `js/ler-data.js`, cite the source on the Vegetable page, and set
`isPlaceholder` to `false`.

## Before submitting
Search the folder for `TODO`. The only ones left should be in this file.

## The path
The home page is one guided path: Vegetable, Fruit, Beef, Chicken, Dairy, then the empty plate.
Only the next food can be clicked. The button at the bottom of each page clears that food from the plate.
- Change the order: the `ORDER` line at the top of `js/journey.js`.
- Progress is saved in the browser. "Start over" (top right of the home page, or the end of the Plate page) resets it.
