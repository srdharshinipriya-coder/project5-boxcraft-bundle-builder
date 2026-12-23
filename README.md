# BoxCraft — Custom Gift & Desk Bundle Builder

Mini E-Commerce bundle builder built for Project 05 using HTML, CSS, and Vanilla JavaScript.

## Features
- Dynamic product rendering from JS objects (js/data.js)
- Add, increment, decrement, and remove items using product id
- Live item count, progress bar, and total price calculation (numbers formatted only on display)
- Checkout summary modal without collecting card details

## Total Calculation
totalPrice is computed by summing item.price * item.quantity across all items in the cart state.