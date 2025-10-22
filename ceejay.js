let cart = {};

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('landing-page').classList.remove('hidden');
    document.getElementById('app-header').style.display = 'none';

    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
});

function showPage(pageId) {
    document.getElementById('landing-page').classList.add('hidden');
    document.getElementById('products-page').classList.add('hidden');
    document.getElementById('cart-page').classList.add('hidden');

    document.getElementById(pageId).classList.remove('hidden');

    if (pageId !== 'landing-page') {
        document.getElementById('app-header').style.display = 'flex';
    } else {
        document.getElementById('app-header').style.display = 'none';
    }
    
    if (pageId === 'cart-page') {
        renderCart();
    }
}

function handleAddToCart(event) {
    const button = event.target;
    const id = button.dataset.id;
    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price);

    if (cart[id]) {
        cart[id].quantity += 1;
    } else {
        cart[id] = { id, name, price, quantity: 1, image: `images/${id}.jpg` }; 
    }

    button.disabled = true;
    button.textContent = 'Added!';

    updateCartTotals();
}

function updateCartTotals() {
    let totalQuantity = 0;
    let totalCost = 0;

    for (const id in cart) {
        totalQuantity += cart[id].quantity;
        totalCost += cart[id].quantity * cart[id].price;
    }

    document.getElementById('cart-count').textContent = totalQuantity;
    
    const costFormatted = totalCost.toFixed(2);
    document.getElementById('cart-total-quantity').textContent = totalQuantity;
    document.getElementById('cart-total-cost').textContent = `$${costFormatted}`;
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';

    for (const id in cart) {
        const item = cart[id];
        if (item.quantity <= 0) continue;

        const itemTotal = (item.quantity * item.price).toFixed(2);

        const itemHTML = `
            <div class="cart-item" data-id="${id}">
                <div class="item-details">
                    <img src="${item.image || `images/default.jpg`}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p>Unit Price: $${item.price.toFixed(2)}</p>
                        <p>Quantity: <span class="item-quantity">${item.quantity}</span> (Total: $${itemTotal})</p>
                    </div>
                </div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${id}, -1)">-</button>
                    <button onclick="updateQuantity(${id}, 1)">+</button>
                    <button onclick="removeItem(${id})" style="margin-left: 10px;">
                        Remove All
                    </button>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', itemHTML);
    }
    
    updateCartTotals();
}

function updateQuantity(id, delta) {
    const item = cart[id];
    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {
        delete cart[id];
    }
    
    renderCart();
    
    if (!cart[id]) {
        const productButton = document.querySelector(`.add-to-cart-btn[data-id="${id}"]`);
        if (productButton) {
            productButton.disabled = false;
            productButton.textContent = 'Add to Cart';
        }
    }
}

function removeItem(id) {
    delete cart[id];

    const productButton = document.querySelector(`.add-to-cart-btn[data-id="${id}"]`);
    if (productButton) {
        productButton.disabled = false;
        productButton.textContent = 'Add to Cart';
    }

    renderCart();
}