
function increaseQuantity(event){
    const itemElement = event.target.closest('.element-added');
    const index = itemElement.getAttribute('data-index');
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    cartItems[index].quantity += 1;
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    loadCartItems();
}

function removeFromCart(event) {
    const itemEelement = event.target.closest('.element-added');
    const index = itemEelement.getAttribute('data-index');
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    cartItems.splice(index, 1);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    loadCartItems();
}

window.addEventListener('click', () => {
    loadProducts();
    loadCartItems();
})