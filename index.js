let quantity = 1;

// Computes running aggregate live billing amount inside the user prompt interface
function updateTotalPrice() {
    let selectElement = document.getElementById("menulist");
    let selectedOption = selectElement.options[selectElement.selectedIndex];
    
    // Snaps base cost mapped directly inside the HTML options data property attributes
    let basePrice = parseInt(selectedOption.getAttribute("data-price")) || 0;
    let finalTotal = basePrice * quantity;
    
    document.getElementById("totalPrice").innerText = "₹" + finalTotal;
}

function increaseQty() {
    quantity++;
    document.getElementById("qty").innerText = quantity;
    updateTotalPrice();
}

function decreaseQty() {
    if (quantity > 1) {
        quantity--;
        document.getElementById("qty").innerText = quantity;
        updateTotalPrice();
    }
}

// Search Menu Handler
function searchFood() {
    let input = document.getElementById("foodSearch").value.trim().toLowerCase();
    let items = document.querySelectorAll(".menu-item");
    let matchFound = false;
    let firstMatchedElement = null;

    if (input === "") {
        items.forEach(item => item.style.display = "flex");
        return;
    }

    items.forEach(item => {
        let text = item.innerText.toLowerCase();

        if (text.includes(input)) {
            item.style.display = "flex";
            matchFound = true;
            if (!firstMatchedElement) {
                firstMatchedElement = item;
            }
        } else {
            item.style.display = "none";
        }
    });

    if (matchFound) {
        firstMatchedElement.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
        items.forEach(item => item.style.display = "flex");
        alert("Sorry! This item is not in the menu yet.");
    }
}

// Order Form Submit Handler
document.getElementById("submit").addEventListener("click", function () {
    let name  = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let food  = document.getElementById("menulist").value;
    let address = document.getElementById("address").value.trim();

    if (name === "" || email === "" || phone === "") {
        alert("Please fill all required fields.");
        return;
    }
    if (food === "Menu") {
        alert("Please select a dish.");
        return;
    }
    if (address === "") {
        alert("Please enter your delivery address.");
        return;
    }

    // Capture calculated total text content directly for confirmation messaging screen
    let totalDisplay = document.getElementById("totalPrice").innerText;

    alert(
        "✅ Order placed successfully!\n\n" +
        "Name: "     + name    + "\n" +
        "Item: "     + food    + "\n" +
        "Quantity: " + quantity + "\n" +
        "Total Bill: " + totalDisplay + "\n" +
        "Address: "  + address
    );

    document.getElementById("order").reset();
    quantity = 1;
    document.getElementById("qty").innerText = quantity;
    updateTotalPrice();
});

// Structural UI Reset lifecycle adjustments handles clearing forms cleanly 
document.getElementById("cancel").addEventListener("click", function () {
    document.getElementById("order").reset();
    quantity = 1;
    document.getElementById("qty").innerText = quantity;
    updateTotalPrice();
});

document.getElementById("mod").addEventListener("show.bs.modal", function () {
    document.getElementById("order").reset();
    quantity = 1;
    document.getElementById("qty").innerText = quantity;
    updateTotalPrice();
});
// ---- Footer: dynamic copyright year ----
document.getElementById("footerYear").innerText = new Date().getFullYear();

// ---- Back to Top button ----
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTopBtn.classList.add("visible");
    } else {
        backToTopBtn.classList.remove("visible");
    }
});

backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});