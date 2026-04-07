// ==========================
// Part 1: Date Display
// ==========================

// Create a new Date object for today's date
const today = new Date();

// Extract the month (0-based, so add 1), day, and full year
const rawMonth = today.getMonth() + 1;
const rawDay = today.getDate();
const year = today.getFullYear();

// Pad month and day to always be two digits
const month = rawMonth < 10 ? "0" + rawMonth : String(rawMonth);
const day = rawDay < 10 ? "0" + rawDay : String(rawDay);

// Build the formatted date string
const dateString = "Today is " + month + "/" + day + "/" + year;

// Display inside the element with id="dateOutput"
document.getElementById("dateOutput").textContent = dateString;

// Part 2: Number Conversion

// Four separate starting values (strings and one non-numeric)
const val1 = "10453"; // numeric string – whole number
const val2 = "928.36"; // numeric string – decimal
const val3 = "arrshan"; // non-numeric string
const val4 = "9302"; // numeric string – whole number

// --- val1 ---
const conv1 = Number(val1);
const isNaN1 = Number.isNaN(conv1);
const isInt1 = Number.isInteger(conv1);

// Conditional: announce whether it's a valid number
let nanMsg1;
if (isNaN1) {
  nanMsg1 = "This value is not a valid number.";
} else {
  nanMsg1 = "This value is a valid number.";
}

const line1 = `Original: '${val1}' → Converted: ${conv1} → isNaN: ${isNaN1} → isInteger: ${isInt1} | ${nanMsg1}`;

// --- val2 ---
const conv2 = Number(val2);
const isNaN2 = Number.isNaN(conv2);
const isInt2 = Number.isInteger(conv2);

let intMsg2;
if (isInt2) {
  intMsg2 = "This value is an integer.";
} else {
  intMsg2 = "This value is NOT an integer (decimal).";
}

const line2 = `Original: '${val2}' → Converted: ${conv2} → isNaN: ${isNaN2} → isInteger: ${isInt2} | ${intMsg2}`;

// --- val3 ---
const conv3 = Number(val3);
const isNaN3 = Number.isNaN(conv3);
const isInt3 = Number.isInteger(conv3);

let nanMsg3;
if (isNaN3) {
  nanMsg3 = "This value is not a valid number.";
} else {
  nanMsg3 = "This value is a valid number.";
}

const line3 = `Original: '${val3}' → Converted: ${conv3} → isNaN: ${isNaN3} → isInteger: ${isInt3} | ${nanMsg3}`;

// --- val4 ---
const conv4 = Number(val4);
const isNaN4 = Number.isNaN(conv4);
const isInt4 = Number.isInteger(conv4);

let intMsg4;
if (isInt4) {
  intMsg4 = "This value is an integer.";
} else {
  intMsg4 = "This value is NOT an integer (decimal).";
}

const line4 = `Original: '${val4}' → Converted: ${conv4} → isNaN: ${isNaN4} → isInteger: ${isInt4} | ${intMsg4}`;

// Combine all four result lines into one HTML string
const conversionHTML =
  "<p>" +
  line1 +
  "</p>" +
  "<p>" +
  line2 +
  "</p>" +
  "<p>" +
  line3 +
  "</p>" +
  "<p>" +
  line4 +
  "</p>";

// Display inside the element with id="numberConversionOutput"
document.getElementById("numberConversionOutput").innerHTML = conversionHTML;

// ==========================
// Part 3: Math & Formatting
// ==========================

// Price calculator: item price, tax rate, shipping
const itemPrice = 49.99;
const taxRate = 0.095; // 9.5% sales tax
const shipping = 5.99;

// Calculations
const taxAmount = itemPrice * taxRate; // multiplication
const subtotal = itemPrice + shipping; // addition
const totalCost = itemPrice + taxAmount + shipping; // addition

// Format results with toFixed(2) for currency display
const formattedItem = itemPrice.toFixed(2);
const formattedTax = taxAmount.toFixed(2);
const formattedShipping = shipping.toFixed(2);
const formattedTotal = totalCost.toFixed(2);

// Use toLocaleString to show a "big number" version of the total as well
const localTotal = totalCost.toLocaleString("en-US", {
  style: "currency",
  currency: "USD",
});

// Use Number.parseFloat to re-parse the formatted total back to a float
const parsedTotal = Number.parseFloat(formattedTotal);

// Build the output HTML
const mathHTML =
  "<p> <strong>Item Price:</strong> $" +
  formattedItem +
  "</p>" +
  "<p> <strong>Shipping:</strong> $" +
  formattedShipping +
  "</p>" +
  "<p> <strong>Tax (9.5%):</strong> $" +
  formattedTax +
  "</p>" +
  "<p> <strong>Total Cost:</strong> " +
  localTotal +
  "</p>" +
  "<p> <strong>Parsed Total (parseFloat):</strong> " +
  parsedTotal +
  "</p>";

// Display inside the element with id="mathOutput"
document.getElementById("mathOutput").innerHTML = mathHTML;
