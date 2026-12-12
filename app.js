const menuItems = [
  { id: "pasta", name: "Lemon Herb Pasta", price: 12.5 },
  { id: "salad", name: "Mediterranean Salad", price: 8.0 },
  { id: "grill", name: "Grilled Chicken Plate", price: 15.0 },
  { id: "tart", name: "Lemon Tart", price: 6.5 }
];

const menuListEl = document.getElementById("menu-list");
const guestInputEl = document.getElementById("guest-count");
const taxToggleEl = document.getElementById("tax-toggle");
const receiptEl = document.getElementById("receipt-output");

function renderMenu() {
  menuListEl.innerHTML = menuItems
    .map(
      (item) => `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <div class="form-check">
          <input class="form-check-input item-check" type="checkbox" id="${item.id}" data-price="${item.price}">
          <label class="form-check-label" for="${item.id}">${item.name}</label>
        </div>
        <span class="text-muted">$${item.price.toFixed(2)}</span>
      </div>
    `
    )
    .join("");
}

function getSubtotal() {
  let subtotal = 0;
  document.querySelectorAll(".item-check:checked").forEach((box) => {
    subtotal += Number(box.dataset.price);
  });
  return subtotal;
}

function getDiscount(guests, subtotal) {
  if (subtotal === 0) return 0;
  if (guests >= 10) return 10;
  if (guests >= 5) return 5;
  return 0;
}

function getGuests() {
  const raw = Number(guestInputEl.value);
  if (Number.isNaN(raw)) return 1;
  return Math.min(30, Math.max(1, Math.floor(raw)));
}

function updateReceipt() {
  const guests = getGuests();
  guestInputEl.value = guests;

  const subtotal = getSubtotal();
  const discount = Math.min(subtotal, getDiscount(guests, subtotal));
  const afterDiscount = subtotal - discount;
  const tax = taxToggleEl.checked ? afterDiscount * 0.2 : 0;
  const total = afterDiscount + tax;

  if (subtotal === 0) {
    receiptEl.innerHTML = "<p class='text-muted mb-0'>Select at least one dish to calculate a receipt.</p>";
    return;
  }

  receiptEl.innerHTML = `
    <div class="receipt-line"><span>Guests</span><span>${guests}</span></div>
    <div class="receipt-line"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
    <div class="receipt-line"><span>Group Discount</span><span>-$${discount.toFixed(2)}</span></div>
    <div class="receipt-line"><span>Tax (20%)</span><span>$${tax.toFixed(2)}</span></div>
    <div class="receipt-line receipt-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
  `;
}

renderMenu();
menuListEl.addEventListener("change", updateReceipt);
guestInputEl.addEventListener("input", updateReceipt);
taxToggleEl.addEventListener("change", updateReceipt);
updateReceipt();