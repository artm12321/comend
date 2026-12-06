let productsGrid = document.getElementById('products-grid');
let productsArray = [];
let url = 'http://localhost:3000';

// --- БЛОК РОБОТИ З КОШИКОМ ---
let cartProd = document.getElementById('cart-products');
let cart = [];

// Перевіряємо, чи є вже щось у кошику в пам'яті браузера
if (localStorage.getItem('cart')) {
    cart = JSON.parse(localStorage.getItem('cart'));
    drawCartProducts();
}

// 1. Функція додавання товару в кошик
function addProductToCart(id) {
    // Знаходимо товар у загальному масиві за його id
    let product = productsArray.find(function(p) {
        return p.id == id;
    });
    
    if (product) {
        cart.push(product);
        drawCartProducts(); // Перемальовуємо кошик
        localStorage.setItem("cart", JSON.stringify(cart)); // Зберігаємо в пам'ять браузера
        
        // Ефект блимання кнопки кошика
        let cartBtn = document.getElementById('cart-button');
        cartBtn.classList.add('active');
        setTimeout(function() {
            cartBtn.classList.remove('active');
        }, 500);
    }
}

// 2. Функція відмалювання товарів у кошику + підрахунок суми + кнопка Buy All
function drawCartProducts() {
    if (cart.length === 0) {
        cartProd.innerHTML = 'Cart is empty';
        return;
    }
    
    cartProd.innerHTML = '';
    let sum = 0;
    
    cart.forEach(function(p) {
        cartProd.innerHTML += `
            <p>
                <img src="${p.photo_url}" alt="${p.name}" style="width: 30px; height: 30px; object-fit: contain; vertical-align: middle;"> 
                ${p.name} | ${p.price}$
            </p>
            <hr>
        `;
        sum += p.price;
    });
    
    // Додаємо загальну суму та кнопку "Купити все"
    cartProd.innerHTML += `
        <p><b>Total Price: ${sum}$</b></p>
        <button onclick="buyAll()">Buy All</button>
    `;
}

// 3. Функція для кнопки "Купити все" (Buy All)
function buyAll() {
    cart = []; // Очищаємо масив
    cartProd.innerHTML = 'Money was withdrawn from your credit card'; // Виводимо повідомлення
    localStorage.setItem("cart", '[]'); // Очищаємо пам'ять браузера
}

// 4. Функція відкриття/закриття кошика
function openCart() {
    cartProd.classList.toggle('hide');
}
// ---------------------------------------------

// ЗАПИТ ДО СЕРВЕРА ЗА ТОВАРАМИ
let xhr = new XMLHttpRequest();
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
            <button onclick="addProductToCart(${p.id})">Buy</button>
        `;

        productsGrid.append(pElem);
    });
};

xhr.onerror = function() {
    console.log('Error loading products');
};

xhr.send();
