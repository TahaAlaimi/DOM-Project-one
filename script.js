// Select all necessary elements
const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
const likeButtons = document.querySelectorAll(".fa-heart");
const totalPriceElement = document.querySelector(".total");

// Function to update total price
function updateTotal() {
  const products = document.querySelectorAll(".card");
  let total = 0;

  products.forEach((product) => {
    const unitPrice = parseFloat(
      product.querySelector(".unit-price").textContent.replace("€", "")
    );
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  totalPriceElement.textContent = total.toFixed(2) 
}

// Handle "+" button
plusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityElement = btn.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityElement.textContent);
    quantity++;
    quantityElement.textContent = quantity;
    updateTotal();
  });
});

// Handle "−" button
minusButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityElement = btn.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 0) {
      quantity--;
      quantityElement.textContent = quantity;
      updateTotal();
    }
  });
});

// Handle delete button
deleteButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    card.remove();
    updateTotal();
  });
});

// Handle like button
likeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});