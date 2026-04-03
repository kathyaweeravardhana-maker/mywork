// Shopping Cart Functions

let cart = [];

function addToCart(product) {
    cart.push(product);
    console.log(`${product.name} has been added to the cart.`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    console.log(`Product with id ${productId} has been removed from the cart.`);
}

function getCartItems() {
    return cart;
}

// Product Filtering

const products = [
    { id: 1, name: 'Apple', category: 'Fruit' },
    { id: 2, name: 'Broccoli', category: 'Vegetable' },
    { id: 3, name: 'Chicken', category: 'Meat' }
];

function filterProducts(category) {
    return products.filter(product => product.category === category);
}

// DOM Manipulation

document.addEventListener('DOMContentLoaded', () => {
    const productList = document.getElementById('product-list');
    products.forEach(product => {
        const li = document.createElement('li');
        li.textContent = product.name;
        li.addEventListener('click', () => addToCart(product));
        productList.appendChild(li);
    });
});
