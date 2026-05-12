// Reutilizamos tus datos (esto luego vendrá de Node.js)
const productos = [
    { id: 1, title: "Mochila Táctica (45 litros)", price: "25.000 CLP", img: "IMG/MOCHILA.png", cat: "accesorios" },
    { id: 2, title: "Pantalón Táctico de Combate", price: "21.000 CLP", img: "IMG/PANTALON.png", cat: "ropa" },
    { id: 3, title: "Casco Táctico", price: "30.000 CLP", img: "IMG/CASCO.png", cat: "accesorios" },
    { id: 4, title: "Bota Delta Táctica Beige", price: "30.000 CLP", img: "IMG/CALZADO.png", cat: "calzado" },
    // ... añade los demás
];

const grid = document.getElementById('catalogGrid');

function renderCatalog(items) {
    grid.innerHTML = '';
    items.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <div class="product-img-container">
                <img src="${p.img}" alt="${p.title}" class="product-img">
            </div>
            <h3 class="product-title">${p.title}</h3>
            <div class="product-price-row">
                <span class="product-price">${p.price}</span>
                <button class="add-to-cart-btn"><i class="fas fa-plus"></i></button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Carga inicial
renderCatalog(productos);