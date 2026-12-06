// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// Change the page heading
// - Set the h1 (#pageTitle) text to a title of your choice.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Food and Drinks";
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
const noteInfo = document.querySelector("#note");
const noteButton = document.querySelector("#noteBtn");

noteButton.addEventListener("click", () => {
    const hideStatus = noteInfo.classList.toggle("d-none");

    if (hideStatus === true) {
        noteButton.textContent = "Show note";
        noteButton.setAttribute("aria-expanded", "false");
    } else {
        noteButton.textContent = "Hide note";
        noteButton.setAttribute("aria-expanded", "true");
    }
});

// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";

    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");

    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";

    themeBtn.setAttribute("aria-pressed", goDark);
});


// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    } else {
        return `$${price}`;
    }
}

// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <article class="card h-100">
                <div class="card-body">
                    <h2>${item.title}</h2>
                    <p>${item.category}</p>
                    <p>${priceLabel(item.price)}</p>

                    <button type="button"
                        class="btn-solid theme-primary save-btn"
                        data-id="${item.id}"
                        aria-pressed="false">
                        Save
                    </button>
                </div>
            </article>
        </div>
    `;
}

const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");


// Select the saved counter
const savedCount = document.querySelector("#savedCount");
let savedTotal = 0;

// Handle save and unsave with one event listener
tourList.addEventListener("click", (event) => {
    const button = event.target.closest(".save-btn");

    if (button === null) {
        return;
    }

    const isSaved = button.classList.toggle("is-saved");

    if (isSaved === true) {
        button.textContent = "Saved";
        button.setAttribute("aria-pressed", "true");
        savedTotal = savedTotal + 1;
    } else {
        button.textContent = "Save";
        button.setAttribute("aria-pressed", "false");
        savedTotal = savedTotal - 1;
    }

    savedCount.textContent = savedTotal;
});
