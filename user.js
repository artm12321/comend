// Отримуємо ID користувача з адресного рядка (наприклад, userProfile.html?id=1)
const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id'); 

// Базове посилання на ваш локальний сервер
const url = 'http://localhost:3000'; 

// Знаходимо елементи на сторінці, куди будемо вставляти дані
const productsGrid = document.getElementById('user-products-grid'); 
const profileDiv = document.getElementById('profile'); 

// 1. ЗАПИТ НА ОТРИМАННЯ ПРОФІЛЮ КОРИСТУВАЧА
fetch(`${url}/users/${id}`)
    .then(response => response.json())
    .then(user => {
        profileDiv.innerHTML = `
            <img class="profile-img" src="${user.photo_url}" alt="${user.name}">
            <h2>${user.name} ${user.surname}</h2>
            <p>Balance: ${user.balance}$</p>
        `;
    })
    .catch(error => console.error('Помилка завантаження профілю:', error));

// 2. ЗАПИТ НА ОТРИМАННЯ ТОВАРІВ ЦЬОГО КОРИСТУВАЧА
fetch(`${url}/products?author_id=${id}`)
    .then(async function (response) {
        let products = await response.json();
        productsGrid.innerHTML = null; // Очищаємо сітку перед додаванням
        
        // Якщо у користувача немає товарів
        if (products.length === 0) {
            productsGrid.innerHTML = "<p style='color: white;'>У цього продавця немає товарів.</p>";
            return;
        }

        // Перебираємо товари та створюємо для них картки
        products.forEach(p => {
            productsGrid.innerHTML += `
                <div class="product">
                    <h2 class='product-name'>${p.name}</h2>
                    <img class='product-photo' src='${p.photo_url}' alt='${p.name}'>
                    <p class='product-price'><b>Price: </b>${p.price}</p>
                    <p class='product-description'><b>Description: </b>${p.description}</p>
                </div>
            `;
        });
    })
    .catch(error => console.error('Помилка завантаження товарів:', error));
