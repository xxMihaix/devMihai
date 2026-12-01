document.querySelectorAll('.buy-prod').forEach(button => {
    button.addEventListener('click', addItemCart);
})

function addItemCart(event) {
    let productElement = event.target.closest('.card');
    let product;

    if(productElement){
        product = {
        title: productElement.querySelector('.title').textContent,
        price: parseFloat(productElement.querySelector('.price').textContent),
        quantity: 1
        }
    }
    else{
         const favElement = event.target.closest('.fav-item');
        if (!favElement) return; // siguranță

        product = {
            title: favElement.querySelector('.title-fav').textContent,
            price: parseFloat(favElement.querySelector('.price-fav').textContent),
            quantity: 1
        };
    }


    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    const existingProduct = cartItems.find(item => item.title === product.title);
    if (existingProduct) {
        existingProduct.quantity += 1;
    }
    else {
        cartItems.push(product);
    }

    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    loadCartItems();
    document.getElementById('cart-container').classList.add('active');
}


function loadCartItems() {

    const containerCart = document.getElementById('prod-content');
    containerCart.innerHTML = '';

    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    let total = 0;

    cartItems.forEach((item, index) => {

        const totalPrice = item.price * item.quantity;
        total += totalPrice;
        const cartItemsHTML = `
                <div class="prod" data-index="${index}">
                    <div class="title-cart">${item.title}<pre>  </pre>${item.price} lei X${item.quantity}</div>
                    <button class="decrease">&lt;</button>
                    <p class="quantity">${item.quantity}</p>
                    <button class="increase">&gt;</button>
                    <button class="remove">Remove</button>
                </div>
    `;
        containerCart.insertAdjacentHTML('beforeend', cartItemsHTML);
    });

    const totalAmountElement = document.getElementById('pric');
    totalAmountElement.textContent = `${total.toFixed(2)} lei`;

    const decrease = document.querySelectorAll('.decrease');
    decrease.forEach(button => {
        button.addEventListener('click', decreaseQuantity);
    })

    const increase = document.querySelectorAll('.increase');
    increase.forEach(button => {
        button.addEventListener('click', increaseQuantity);
    })

    const remove = document.querySelectorAll('.remove');
    remove.forEach(button => {
        button.addEventListener('click', removeQuantity);
    })
}

function decreaseQuantity(event) {
    const itemElement = event.target.closest('.prod');
    const index = parseInt(itemElement.getAttribute('data-index'));
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    if (cartItems[index].quantity > 1) {
        cartItems[index].quantity -= 1;
    }
    else {
        cartItems.splice(index, 1);
    }
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    loadCartItems()
}

function increaseQuantity(event) {
    const itemElement = event.target.closest('.prod');
    const index = parseInt(itemElement.getAttribute('data-index'));
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    cartItems[index].quantity += 1;
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    loadCartItems();
}

function removeQuantity(event) {
    const itemElement = event.target.closest('.prod');
    const index = parseInt(itemElement.getAttribute('data-index'));
    let cartItems = JSON.parse(localStorage.getItem('cartItems'));

    cartItems.splice(index, 1);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    loadCartItems();
}

window.addEventListener('load', () => {
    loadCartItems();
})

function addFavItem(event){
    const cardElement = event.target.closest('.card');
    const fav = {
        title: cardElement.querySelector('.title').textContent,
        price: parseFloat(cardElement.querySelector('.price').textContent),
    }

    let favItems = JSON.parse(localStorage.getItem('favItems')) || [];
    const existingIndex = favItems.findIndex(item => item.title === fav.title);

    if(existingIndex !== -1){
        favItems.splice(existingIndex, 1);
        cardElement.querySelector('.heart').classList.remove('heartActive')
    }
    else{
        favItems.push(fav);
        cardElement.querySelector('.heart').classList.add('heartActive');
    }

    localStorage.setItem('favItems', JSON.stringify(favItems));
    console.log('Fav Items: ', favItems);
    updateFav();
    loadFavorites();
}

function updateFav(){
    const favItems = JSON.parse(localStorage.getItem('favItems'));
    document.querySelectorAll('.card').forEach(card => {
        const title = card.querySelector('.title').textContent;
        const heart = card.querySelector('.heart');

        if(favItems.find(item => item.title === title)){
            heart.classList.add('heartActive')
        }
        else{
            heart.classList.remove('heartActive')
        }
    })
}

function loadFavorites() {
    const favContainer = document.getElementById('fav-content');
    favContainer.innerHTML = '';

    const favItems = JSON.parse(localStorage.getItem('favItems')) || [];
    favItems.forEach((item, index) => {
        const favshow = `
        <div class="fav-item" data-index="${index}">
                <div class="title-fav">${item.title}</div>
                <div class="price-fav">${item.price} lei</div>
                <button class="buy-fav">Buy</button>
                <button class="remove-fav">Remove</button>
            </div>`;
        favContainer.insertAdjacentHTML('beforeend', favshow);
    });

    document.querySelectorAll('.buy-fav').forEach(buy => {
        buy.addEventListener('click', (event) => {
            const favmenu = document.getElementById('fav-container');
            favmenu.classList.remove('active');
            addItemCart(event);
        });
    })

    document.querySelectorAll('.remove-fav').forEach(remove => {
        remove.addEventListener('click', removeFav);
    })
}

function removeFav(event){
    const item = event.target.closest('.fav-item');
    const index = parseInt(item.getAttribute('data-index'));
    let favItems = JSON.parse(localStorage.getItem('favItems'));

    favItems.splice(index, 1);

    localStorage.setItem('favItems', JSON.stringify(favItems));
    loadFavorites();
    updateFav();
}

function startFav(){
    document.querySelectorAll('.heart').forEach(button => {
        button.addEventListener('click', addFavItem);
    })
}

document.addEventListener('DOMContentLoaded', function(){
    startFav();
    updateFav();
    loadFavorites();
})

