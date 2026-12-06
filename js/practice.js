// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const name = "Yiru";
const city = "Mississauga";
let visits = 0;

visits = visits + 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
    if (age < 12) {
        return "Child";
    } else if (age < 65) {
        return "Adult";
    } else {
        return "Senior";
    }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
const places = [
    "Sapporo",
    "Hakodate",
    "Lake Toya",
    "Otaru",
    "Asahikawa"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
    show(place);
}

// Task 4: Array of objects
const products = [
    { title: "Latte", category: "Drinks", price: 4 },
    { title: "Croissant", category: "Snacks", price: 3 },
    { title: "Sandwich", category: "Meals", price: 8 },
    { title: "Cookie", category: "Snacks", price: 3 }
];

for (const product of products) {
    show(`${product.title}: $${product.price}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
    let total = 0;

    for (const item of items) {
        total = total + item.price;
    }

    return total;
}

show(`Total price: $${totalPrice(products)}`);