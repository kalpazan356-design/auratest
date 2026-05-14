// ПОСТАВЕТЕ ВАШИЯ CSV ЛИНК МЕЖДУ КАВИЧКИТЕ ОТДОЛУ
const SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSgJ-kHe9TWjaLRZnHtfdDebDFdjeTeXs3wytH5XC2WM7aUiWe11BWZ5_i3XKaW2FIIwR3unCQVukDy/pub?output=csv';

async function fetchProducts() {
    const container = document.getElementById('product-container');
    const loader = document.getElementById('loader');

    try {
        const response = await fetch(SHEET_URL);
        const csvText = await response.text();
        
        // Превръщаме CSV текста в масив от редове
        const rows = csvText.split('\n').slice(1); 
        
        loader.style.display = 'none'; // Скриваме текста за зареждане
        container.innerHTML = ''; // Изчистваме контейнера

        rows.forEach(row => {
            // Разделяме колоните (Title, Price, Image, Category)
            const columns = row.split(',');
            
            if (columns.length >= 3) {
                const title = columns[0].trim();
                const price = columns[1].trim();
                const img = columns[2].trim();
                const category = columns[3] ? columns[3].trim() : 'Ръчна изработка';

                // Генерираме HTML за всеки продукт
                const productHTML = `
                    <div class="product-card">
                        <div class="product-img" style="background-image: url('${img}')"></div>
                        <div class="product-info">
                            <span class="category">${category}</span>
                            <h3>${title}</h3>
                            <p class="price">${price} лв.</p>
                            <button class="add-to-cart" onclick="updateCart()">Добави в количката</button>
                        </div>
                    </div>
                `;
                container.innerHTML += productHTML;
            }
        });
    } catch (error) {
        console.error('Грешка при зареждане:', error);
        loader.innerText = 'Възникна грешка при зареждане на каталога. Моля, проверете линка към таблицата.';
    }
}

// Проста функция за количката
let count = 0;
function updateCart() {
    count++;
    document.getElementById('cart-count').innerText = count;
}

// Стартиране на функцията при зареждане на сайта
window.onload = fetchProducts;
