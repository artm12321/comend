let productsGrid = document.getElementById('products-grid');
let productsArray = [];
let cartArray = []; // Масив для збереження товарів у кошику

let xhr = new XMLHttpRequest();
// Посилання на ваш локальний сервер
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


// Функція для відкриття/закриття кошика
function openCart() {
    let cartProducts = document.getElementById('cart-products');
    let cartButton = document.getElementById('cart-button');
    
    cartProducts.classList.toggle('hide');
    cartButton.classList.toggle('active');
}

// Функція додавання товару в кошик (Завдання з фото)
function addProductToCart(id) {
    // Знаходимо товар у загальному масиві за його id
    let product = productsArray.find(function(p) {
        return p.id == id;
    });

    // Якщо товар знайдено, додаємо його в масив кошика
    if (product) {
        cartArray.push(product);
        
        // Виводимо в консоль для перевірки (F12 -> Console)
        console.log("Додано в кошик:", product.name);
        console.log("Весь кошик:", cartArray);
        
        // Поки що просто показуємо вікно, що товар додано
        alert(`Товар "${product.name}" додано в кошик!`);
    }
}
