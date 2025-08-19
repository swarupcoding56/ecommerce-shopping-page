let data = [];

function addToCart(productId) {
    const product = data.find(item => item.id === Number(productId));
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));

    const cartList = document.getElementById('new-cart-items');
    if (cartList) {
        cartList.innerHTML = '';
        cart.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `
                <img class="product-img" src="${item.image}" alt="${item.title}" style="width:32px;height:32px;">
                <span class="product-title">${item.title}</span>
                <span>Qty: ${item.qty}</span>
                <span>₹${item.price.toFixed(2)}</span>
                <button class="remove-btn" onclick="this.parentElement.remove()">Remove</button>
            `;
            cartList.appendChild(li);
        });
        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const totalElem = document.getElementById('cart-total');
        if (totalElem) totalElem.textContent = total.toFixed(2);
    }
}

(async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        data = await response.json();

        const productList = document.getElementById('product-list');
        if (!productList) return;

        data.forEach(product => {
            const discountPercent = Math.floor(Math.random() * 40) + 10;
            const oldPrice = (product.price * (100 + discountPercent) / 100).toFixed(2);

            const productItem = document.createElement('div');
            productItem.classList.add('product-item');
            productItem.setAttribute('data-offer', `${discountPercent}% OFF`);

            const ratingStars = '⭐'.repeat(Math.floor(Math.random() * 2) + 4) + '☆';
            const reviewCount = Math.floor(Math.random() * 500) + 50;

            productItem.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h2 class="title">${product.title}</h2>
                <div class="rating">${ratingStars} <span>(${reviewCount})</span></div>
                <p class="price">₹${product.price.toFixed(2)} 
                    <span class="old-price">₹${oldPrice}</span>
                </p>
                <button onClick="addToCart('${product.id}')"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
            `;
            productList.appendChild(productItem);
        });
    } catch (err) {
        console.error("Error occurred:", err);
    }
})();

document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.getElementById('new-cart-items');
    if (tableBody) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        tableBody.innerHTML = '';
            cart.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="product-cell">
                        <img class="product-img" src="${item.image}" alt="${item.title}">
                        <div class="product-info">
                            <span class="product-title">${item.title}</span>
                        </div>
                    </td>
                    <td>${item.qty}</td>
                    <td>₹${item.price.toFixed(2)}</td>
                    <td><button class="remove-btn" onclick="this.closest('tr').remove()">Remove</button></td>
                `;
                tableBody.appendChild(tr);
            });
        }
    });