let productsGrid = document.getElementById('products-grid');
let productsArray = [];
let url = 'http://localhost:3000'; 

// --- БЛОК РОБОТИ З КОШИКОМ ---
let cartProd = document.getElementById('cart-products');
let cartButton = document.getElementById('cart-button');
let cartWrapper = document.getElementById('cart'); 
let cart = [];

// 1. Відкриття/Закриття кошика по кліку на кнопку
cartButton.addEventListener('click', function(event) {
    // Зупиняємо спливання, щоб клік не дійшов до document (інакше він одразу закриється)
    event.stopPropagation(); 
    cartProd.classList.toggle('hide');
    cartButton.classList.toggle('active');
});

// 2. Закриття кошика по кліку в будь-якому місці екрану
document.addEventListener('click', function(event) {
    // Якщо кошик ВІДКРИТИЙ (не має класу hide)
    if (!cartProd.classList.contains('hide')) {
        // І якщо клік був зроблений поза кошиком (не по самому вікну)
        if (!cartWrapper.contains(event.target)) {
            cartProd.classList.add('hide');
            cartButton.classList.remove('active');
        }
    }
});

// 3. Додавання в кошик
function addProductToCart(id) {
    let product = productsArray.find(function(p) {
        return p.id == id;
    });
    
    if (product) {
        cart.push(product);
        drawCartProducts(); 
        localStorage.setItem("cart", JSON.stringify(cart)); 
        
        cartButton.classList.add('active');
        setTimeout(function() {
            cartButton.classList.remove('active');
        }, 500);
    }
}

// 4. Малювання кошика
function drawCartProducts() {
    if (cart.length === 0) {
        cartProd.innerHTML = '<p>Cart is empty</p>';
        return;
    }
    
    cartProd.innerHTML = '';
    let sum = 0;
    
    cart.forEach(function(p) {
        cartProd.innerHTML += `
            <p>
                <img src="${p.photo_url}" alt="${p.name}"> 
                <span>${p.name} | ${p.price}$</span>
            </p>
        `;
        sum += p.price;
    });
    
    cartProd.innerHTML += `
        <hr style="margin: 10px 0;">
        <p><b>Total: ${sum}$</b></p>
        <button onclick="buyAll()">Buy All</button>
    `;
}

// 5. Купити все
function buyAll() {
    cart = []; 
    cartProd.innerHTML = '<p>Money was withdrawn from your credit card</p>'; 
    localStorage.setItem("cart", '[]'); 
}

// --- ЗАВАНТАЖЕННЯ ТОВАРІВ З СЕРВЕРА ---
let xhr = new XMLHttpRequest();
xhr.open('GET', url + '/products');
xhr.responseType = 'json';

xhr.onload = function() {
    productsArray = xhr.response;
    productsGrid.innerHTML = '';

    // Перевіряємо, чи є збережений кошик при завантаженні сторінки
    if (localStorage.getItem('cart')) {
        cart = JSON.parse(localStorage.getItem('cart'));
        drawCartProducts();
    }

    productsArray.forEach(p => {
        let pElem = document.createElement('div');
        pElem.classList.add('product');

        pElem.innerHTML = `
            <h2 class="product-name">${p.name}</h2>
            <img class="product-photo" src="${p.photo_url}" alt="${p.name}">
            <p class="product-price"><b>Price: </b>${p.price}$</p>
            <p class="product-description"><b>Description: </b>${p.description}</p>
            <a href="userProfile.html?id=${p.author_id}">Seller profile</a>
            <button onclick="addProductToCart(${p.id})">Buy</button>
        `;

        productsGrid.append(pElem);
    });
};

xhr.onerror = function() {
    console.log('Error loading products');
};

xhr.send();
