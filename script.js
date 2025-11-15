// Sélectionner tous les produits (les div qui contiennent la card)
const productCards = document.querySelectorAll('.list-products > .card-body');
const totalPriceElement = document.querySelector('.total');

function updateTotalPrice() {
  let total = 0;
  productCards.forEach(card => {
    const unitPrice = parseFloat(card.querySelector('.unit-price').textContent);
    const quantity = parseInt(card.querySelector('.quantity').textContent);
    total += unitPrice * quantity;
  });
  totalPriceElement.textContent = total + ' $';
}

productCards.forEach(card => {
  const plusBtn = card.querySelector('.fa-plus-circle');
  const minusBtn = card.querySelector('.fa-minus-circle');
  const quantitySpan = card.querySelector('.quantity');
  const deleteBtn = card.querySelector('.fa-trash-alt');
  const heartBtn = card.querySelector('.fa-heart');

  // Augmenter la quantité
  plusBtn.addEventListener('click', () => {
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotalPrice();
  });

  // Diminuer la quantité
  minusBtn.addEventListener('click', () => {
    if (parseInt(quantitySpan.textContent) > 0) {
      quantitySpan.textContent = parseInt(quantitySpan.textContent) - 1;
      updateTotalPrice();
    }
  });

  // Supprimer le produit
  deleteBtn.addEventListener('click', () => {
    card.remove();  // supprime bien le produit entier
    updateTotalPrice();
  });

  // Aimer / désaimer le produit
  heartBtn.addEventListener('click', () => {
    heartBtn.classList.toggle('liked');
  });
});
