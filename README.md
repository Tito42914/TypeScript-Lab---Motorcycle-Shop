# Motorcycle Shop

This lab was completed as part of my freeCodeCamp Front End Development Libraries coursework, using plain TypeScript with provided HTML and CSS.

The objective was to build the functionality for a motorcycle shop gallery. The app fetches motorcycle data, renders motorcycle cards into the page, displays the number of results, and updates the displayed motorcycles when the user types into the filter input.

## Learning Objectives

- Define TypeScript union types with a `Category` type.
- Create a typed `Motorcycle` interface.
- Fetch external JSON data using an async function.
- Return typed promises with `Promise<Motorcycle[]>`.
- Convert API data into the expected TypeScript shape.
- Render HTML strings from typed objects.
- Use a class to organise app state and rendering logic.
- Store motorcycle data in a private typed array.
- Update the DOM using TypeScript.
- Add an `input` event listener for filtering results.

## Key Features

- Fetches 25 motorcycles from the freeCodeCamp data endpoint.
- Renders a card for each motorcycle.
- Displays image, year, title, manufacturer, category, description, price, and horsepower.
- Shows the current number of matching results.
- Filters motorcycles as the user types.

## Notes

This was a coursework-focused lab rather than a full production app. The main goal was to practise TypeScript fundamentals, typed data structures, DOM rendering, and class-based organisation while matching the required freeCodeCamp test structure.