(async () => {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        console.log("Data fetched successfully:", data);

        const productList = document.getElementById('product-list');

        data.forEach(product => {
            // Random discount for demo
            const discountPercent = Math.floor(Math.random() * 40) + 10;
            const oldPrice = (product.price * (100 + discountPercent) / 100).toFixed(2);

            // Create product card
            const productItem = document.createElement('div');
            productItem.classList.add('product-item');
            productItem.setAttribute('data-offer', `${discountPercent}% OFF`);

            // Random rating for demo
            const ratingStars = '⭐'.repeat(Math.floor(Math.random() * 2) + 4) + '☆`';
            const reviewCount = Math.floor(Math.random() * 500) + 50;

            productItem.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h2 class="title">${product.title}</h2>
                <div class="rating">${ratingStars} <span>(${reviewCount})</span></div>
                <p class="price">₹${product.price.toFixed(2)} 
                    <span class="old-price">₹${oldPrice}</span>
                </p>
                <button><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
            `;

            productList.appendChild(productItem);
        });

    } catch (err) {
        console.error("Error occurred:", err);
    }
})();
