let productsGrid = document.getElementById('products-grid');
let productsArray = [];

let xhr = new XMLHttpRequest();
// Використовуємо ваш локальний сервер, який ви запустили
let url = 'http://localhost:3000'; 

xhr.open('GET', url + '/products');
xhr.responseType = 'json';

xhr.onload = function() {
    productsArray = xhr.response;
    productsGrid.innerHTML = '';

    productsArray.forEach(p => {
        let pElem = document.createElement('div');
        pElem.classList.add('product');

        // Виправлено вставку змінних (прибрано дивні символи ￼)
        pElem.innerHTML = `
            <h2 class="product-name">${p.name}</h2>

            <img class="product-photo" src="${p.photo_url}" alt="${p.name}">

            <p class="product-price">
                <b>Price: </b>${p.price}$
            </p>

            <p class="product-description">
                <b>Description: </b>${p.description}
            </p>

            <a href="userProfile.html?id=${p.author_id}">
                Seller profile
            </a>

            <button onclick="addProductToCart(${p.id})">
                Buy
            </button>
        `;

        productsGrid.append(pElem);
    });
};

xhr.onerror = function() {
    console.log('Error loading products');
};

xhr.send();


// Функція для відкриття/закриття кошика (з попереднього завдання)
function openCart() {
    let cartProducts = document.getElementById('cart-products');
    let cartButton = document.getElementById('cart-button');
    
    cartProducts.classList.toggle('hide');
    cartButton.classList.toggle('active');
}

// Заготовка для кнопки "Buy" (щоб не було помилки в консолі)
function addProductToCart(id) {
    console.log("Додано товар з ID:", id);
    alert("Товар додано в кошик!");
}
