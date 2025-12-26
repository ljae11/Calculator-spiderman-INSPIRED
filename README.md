# Calculator-spiderman-INSPIRED

A modern, floating calculator web app with a sleek gradient design. Supports basic arithmetic, percentages, parentheses, and keyboard input.

# Features

Standard arithmetic operations: +, −, ×, ÷, %

Parentheses for grouping

AC (All Clear) and C (Clear last entry) buttons

Keyboard support for numbers, operators, parentheses, Enter, Backspace, and C

Real-time display of input and result

Error handling with visual shake animation

# How to Use

Open index.html in a modern browser.

Click buttons or type on your keyboard to input numbers and operations.

Click = or press Enter to compute the result.

Click C or press Backspace to delete the last character.

Click AC or press C to reset everything.

If an invalid operation is entered, “Error” is displayed briefly.

# Technology

HTML5 – Calculator structure

CSS3 – Gradient buttons, shadow effects, responsive layout

JavaScript – Expression parsing, real-time display, keyboard handling

# How It Works

User input is stored in a currentInput string.

Operators and numbers are appended intelligently; consecutive operators are handled.

Percent % is converted to /100 for evaluation.

The eval() function computes the expression safely, with error catching.

Keyboard input triggers the same functions as button presses.

Errors trigger a short shake animation and reset display.

# Project Structure

index.html – Calculator interface

style.css – Styling for buttons, display, and layout

script.js – Calculator logic, keyboard support, and error handling

photos/ – Background image

# Customization

Change calculator background in style.css (.calculator)

Modify button gradients and styles in style.css

Adjust display font sizes or container width for different layouts
