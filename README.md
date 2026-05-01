# Interactive Recipe Gallery

This is a Vite + React application for the assignment **Building an Interactive Recipe Gallery with React**.

## Features

- Displays a predefined list of recipe images.
- Uses React `useState` to track the current image index.
- Includes **Previous** and **Next** buttons.
- Prevents moving before the first image or after the last image.
- Shows the current recipe number and total number of recipes.
- Includes responsive CSS styling.

## How to Run

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Test Cases

### Normal Test Cases

1. **Initial Display**
   - Open the app.
   - Expected result: The first recipe image appears with its description and shows `Recipe 1 of 5`.

2. **Next Button Navigation**
   - Click the **Next** button once.
   - Expected result: The second recipe image appears and the counter updates to `Recipe 2 of 5`.

3. **Previous Button Navigation**
   - Click **Next** twice, then click **Previous** once.
   - Expected result: The gallery moves back one image and shows the correct description and counter.

### Edge Test Cases

1. **Previous Button at First Image**
   - Open the app at the first image.
   - Expected result: The **Previous** button is disabled and the app does not go below index 0.

2. **Next Button at Last Image**
   - Click **Next** until the last image appears.
   - Expected result: The **Next** button is disabled and the app does not go past the final image.

3. **Repeated Boundary Clicks**
   - Try clicking disabled boundary buttons multiple times.
   - Expected result: The displayed image and counter remain unchanged.

## Project Files

- `src/Gallery.jsx` contains the gallery data, state, logic, and JSX.
- `src/App.jsx` imports and displays the gallery.
- `src/styles.css` contains the standalone app styling.
