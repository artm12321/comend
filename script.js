let productsGrid = document.getElementById('products-grid');
let productsArray = [];
let cartArray = [];
let wishlistArray = [];

let xhr = new XMLHttpRequest();
let url = 'http://localhost:3000';

xhr.open('GET', url + '/products');
xhr.responseType = 'json';

xhr.onload = function() {
    productsArray = xhr.response;
    productsGrid.innerHTML = '';

    productsArray.forEach(p => {
        let pElem = document.createElement('div');
        pElem.classList.add('product');

        pElem.innerHTML = `
            <h2 class="product-name">${p.name}</h2>
            <img class="product-photo" src="${p.photo_url}" alt="${p.name}">
            <p class="product-price"><b>Price: </b>${p.price}$</p>
            <p class="product-description"><b>Description: </b>${p.description}</p>
            <a href="userProfile.html?id=${p.author_id}">Seller profile</a>
            <div class="product-actions">
                <button class="btn-buy" onclick="addProductToCart(${p.id})">Buy</button>
                <button class="btn-wish" onclick="addProductToWishlist(${p.id})">❤</button>
            </div>
        `;

        productsGrid.append(pElem);
    });
};

xhr.onerror = function() {
    console.log('Error loading products');
};

xhr.send();

function openCart() {
    let cartProducts = document.getElementById('cart-products');
    let wishlistProducts = document.getElementById('wishlist-products');
    let cartButton = document.getElementById('cart-button');
    let wishlistButton = document.getElementById('wishlist-button');

    cartProducts.classList.toggle('hide');
    cartButton.classList.toggle('active');

    wishlistProducts.classList.add('hide');
    wishlistButton.classList.remove('active');
}

function addProductToCart(id) {
    let product = productsArray.find(p => p.id == id);
    if (!product) return;
    cartArray.push(product);
    renderCart();
}

function renderCart() {
    let cartProducts = document.getElementById('cart-products');

    if (cartArray.length === 0) {
        cartProducts.innerHTML = 'Cart is empty';
        return;
    }

    cartProducts.innerHTML = '';
    cartArray.forEach((p, index) => {
        let item = document.createElement('div');
        item.className = 'cart-item';
        item.innerHTML = `
            <img src="${p.photo_url}" alt="${p.name}">
            <span>${p.name} | ${p.price}$</span>
            <button class="btn-buy-mini" onclick="buyProduct(${index})">Купити</button>
            <button class="btn-remove" onclick="removeFromCart(${index})">-</button>
        `;
        cartProducts.append(item);
    });

    let buyAllBtn = document.createElement('button');
    buyAllBtn.className = 'btn-buy-all';
    buyAllBtn.textContent = 'Купити все';
    buyAllBtn.onclick = buyAll;
    cartProducts.append(buyAllBtn);
}

function removeFromCart(index) {
    cartArray.splice(index, 1);
    renderCart();
}

function buyProduct(index) {
    let product = cartArray[index];
    if (!product) return;
    alert(`Товар "${product.name}" куплено за ${product.price}$!`);
    cartArray.splice(index, 1);
    renderCart();
}

function buyAll() {
    if (cartArray.length === 0) return;
    let total = cartArray.reduce((sum, p) => sum + Number(p.price), 0);
    alert(`Куплено всі товари! Загальна сума: ${total}$`);
    cartArray = [];
    renderCart();
}

function openWishlist() {
    let wishlistProducts = document.getElementById('wishlist-products');
    let cartProducts = document.getElementById('cart-products');
    let wishlistButton = document.getElementById('wishlist-button');
    let cartButton = document.getElementById('cart-button');

    wishlistProducts.classList.toggle('hide');
    wishlistButton.classList.toggle('active');

    cartProducts.classList.add('hide');
    cartButton.classList.remove('active');
}

function addProductToWishlist(id) {
    let product = productsArray.find(p => p.id == id);
    if (!product) return;
    wishlistArray.push(product);
    renderWishlist();
}

function renderWishlist() {
    let wishlistProducts = document.getElementById('wishlist-products');

    if (wishlistArray.length === 0) {
        wishlistProducts.innerHTML = 'Wishlist is empty';
        return;
    }

    wishlistProducts.innerHTML = '';
    wishlistArray.forEach((p, index) => {
        let item = document.createElement('div');
        item.className = 'wish-item';
        item.innerHTML = `
            <img src="${p.photo_url}" alt="${p.name}">
            <span>${p.name} | ${p.price}$</span>
            <button class="btn-buy-mini" onclick="moveToCart(${index})">Купити</button>
            <button class="btn-remove" onclick="removeFromWishlist(${index})">-</button>
        `;
        wishlistProducts.append(item);
    });
}

function removeFromWishlist(index) {
    wishlistArray.splice(index, 1);
    renderWishlist();
}

function moveToCart(index) {
    let product = wishlistArray[index];
    if (!product) return;
    cartArray.push(product);
    wishlistArray.splice(index, 1);
    renderWishlist();
    renderCart();
}
