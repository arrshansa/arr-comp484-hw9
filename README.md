# HW9 – JavaScript Mini Demo

**COMP 484 · Homework 9**

---

## Built-In Objects and Methods Used

| Object / Method       | Where Used                             |
| --------------------- | -------------------------------------- |
| `Date`                | Part 1 – get current month, day, year  |
| `Date.getMonth()`     | Part 1                                 |
| `Date.getDate()`      | Part 1                                 |
| `Date.getFullYear()`  | Part 1                                 |
| `Number()`            | Part 2 – convert strings to numbers    |
| `Number.isNaN()`      | Part 2 – check for NaN                 |
| `Number.isInteger()`  | Part 2 – check for integer             |
| `Number.parseFloat()` | Part 3 – re-parse formatted total      |
| `toFixed()`           | Part 3 – format currency values        |
| `toLocaleString()`    | Part 3 – locale-aware currency display |

---

## GitHub Pages Link

> **[https://your-username.github.io/your-repo-name](https://your-username.github.io/your-repo-name)**

_(Replace with your actual GitHub Pages URL after publishing)_

---

## Screenshot

`screenshot.png` — located in the root of this repository.

---

## Reflection

**What part was easiest?**
The Math and Formatting section (Part 3) was the most straightforward — once the numeric variables were defined, chaining `toFixed()` and `toLocaleString()` onto them felt very natural and the output was immediately satisfying.

**What part was hardest?**
Formatting the date correctly in Part 1 took the most attention. JavaScript's `getMonth()` returns a 0-based index, so remembering to add 1 and then also zero-pad single-digit months and days required a few extra steps that were easy to overlook.

**What did I learn about the `Date` object?**
I learned that months in the `Date` object are 0-indexed (January = 0, December = 11), which is a common gotcha. I also practised using conditional string padding (`"0" + value`) to enforce two-digit formatting for both month and day.

**What did I learn about the `Number` object?**
I learned that `Number()` converts strings silently — valid numeric strings become numbers while anything non-numeric becomes `NaN`. `Number.isNaN()` is more reliable than the global `isNaN()` because it does not coerce its argument before checking, and `Number.isInteger()` makes it easy to distinguish whole numbers from decimals without doing any math yourself.

**What did I learn about displaying results in the browser?**
I reinforced that JavaScript can update the DOM by setting either `textContent` (safe, plain text) or `innerHTML` (allows HTML tags for richer output). Keeping the HTML structure minimal and letting `script.js` inject the content made the separation of concerns cleaner and easier to debug.

---

## Sources

- [MDN Web Docs – Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [MDN Web Docs – Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)
