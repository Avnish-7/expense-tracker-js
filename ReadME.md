# Expense Tracker Application

A lightweight, interactive expense tracking application built with HTML, CSS, and Vanilla JavaScript[cite: 4, 5, 6]. This tool allows users to log their financial expenses and view their total spending in real-time[cite: 4, 6].

## Features

- **Add Expenses:** Users can easily input a specific expense name and its corresponding numerical amount using the provided form[cite: 4, 6].
- **Real-time Total Calculation:** The application automatically calculates and dynamically updates the total sum of all logged expenses[cite: 6].
- **Delete Functionality:** Each logged expense item features a dedicated "Delete" button, allowing users to remove specific entries while automatically recalculating the overall total[cite: 6].
- **Data Persistence:** The application utilizes the browser's `localStorage` to save the expenses array, ensuring your financial data remains intact even if the page is refreshed or closed[cite: 6].
- **Clean UI:** Features a centralized, dark-mode interface with distinct, color-changing hover effects on buttons for a modern feel[cite: 5].

## Technologies Used

- **HTML5:** Provides the structural foundation, including the input form, dynamic list container, and total display area[cite: 4].
- **CSS3:** Handles the visual styling, utilizing flexbox for alignment, specific dark background colors (`#121212`, `#1e1e1e`), and hidden utility classes[cite: 5].
- **JavaScript (ES6+):** Manages DOM manipulation, form submission events, array reduction (`reduce()`) for price calculation, and local storage state management[cite: 6].

## How to Run Locally

1. Clone the repository or download the source code files.
2. Ensure `index.html`, `style.css`, and `script.js` are grouped together in the exact same directory.
3. Open the `index.html` file in any modern web browser to start tracking your expenses. No local server installation is required.

## Author

Avnish Singh
