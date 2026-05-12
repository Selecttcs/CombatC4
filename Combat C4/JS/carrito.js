// Simulación de productos agregados
const cart = [
    { id: 1, title: "Mochila Táctica", price: 25000, qty: 1, img: "IMG/MOCHILA.png" },
    { id: 4, title: "Bota Delta Táctica", price: 30000, qty: 1, img: "IMG/CALZADO.png" }
];

const cartContainer = document.getElementById('cartItems');

function renderCart() {
    cartContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <img src="${item.img}" alt="${item.title}">
            <div>
                <h4>${item.title}</h4>
            </div>
            <div class="gold-text">$${item.price.toLocaleString('es-CL')}</div>
            <input type="number" class="qty-input" value="${item.qty}" min="1">
            <button class="delete-btn" style="background:none; border:none; color:red; cursor:pointer;">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartContainer.appendChild(div);
    });

    document.getElementById('subtotal').innerText = `$${total.toLocaleString('es-CL')}`;
    document.getElementById('total').innerText = `$${total.toLocaleString('es-CL')}`;
}

renderCart();

document.querySelector('.btn-checkout').addEventListener('click', () => {
    // Capturamos el total del carrito para mostrarlo en la siguiente pantalla
    const total = document.getElementById('total').innerText;
    localStorage.setItem('monto_simulado', total);
    
    // Redirección directa al archivo local
    window.location.href = 'transbank_mock.html';
});