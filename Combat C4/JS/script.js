// --- DATOS DE PRODUCTOS DE PRUEBA (Basados en tu imagen) ---
// En el futuro, esto vendrá de tu base de datos PostgreSQL a través de Node.js
const productos = [
    {
        id: 1,
        title: "Mochila Táctica (45 litros)",
        desc: "Sistema MOLLE, alta resistencia.",
        price: "25.000 CLP",
        img: "IMG/MOCHILA.png" // Simula la mochila negra
    },
    {
        id: 2,
        title: "Pantalón Táctico de Combate",
        desc: "Repelente al agua, múltiples bolsillos.",
        price: "21.000 CLP",
        img: "IMG/PANTALON.png" // Simula el pantalón
    },
    {
        id: 3,
        title: "Casco Táctico",
        desc: "Ligera, ideal para misiones rápidas.",
        price: "30.000 CLP",
        img: "IMG/CASCO.png" // Simula la mochila beige
    },
    {
        id: 4,
        title: "Bota Delta Táctica Beige",
        desc: "Suela antideslizante, transpirable.",
        price: "30.000 CLP",
        img: "IMG/CALZADO.png" // Simula la bota
    },
    {
        id: 5,
        title: "Casco Táctico Rápido",
        desc: "Montura NVG, rieles laterales. Color Negro.",
        price: "30.000 CLP",
        img: "IMG/CASCO_NEGRO.png" // Simula el casco
    },
    {
        id: 6,
        title: "Botas Mágnum (negras)",
        desc: "Protección todo terreno.",
        price: "35.000 CLP",
        img: "IMG/BOTAS_MAGNUM.png"
    }
];

const carousel = document.getElementById('productCarousel');

// --- 1. FUNCIÓN PARA GENERAR TARJETAS EN EL DOM ---
function cargarProductos() {
    productos.forEach(producto => {
        const card = document.createElement('div');
        card.classList.add('product-card');

        card.innerHTML = `
            <div class="product-img-container">
                <img src="${producto.img}" alt="${producto.title}" class="product-img">
            </div>
            <h3 class="product-title">${producto.title}</h3>
            <p class="product-desc">${producto.desc}</p>
            <div class="product-price-row">
                <span class="product-price">${producto.price}</span>
                <button class="add-to-cart-btn"><i class="fas fa-plus"></i></button>
            </div>
        `;
        carousel.appendChild(card);
    });
}

// Inicializar la carga
cargarProductos();


// --- 2. LÓGICA DEL CARRUSEL DE DESLIZAMIENTO ---
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;

// Calcular cuántos productos se muestran por vista basándonos en el CSS
function getVisibleItems() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    if (window.innerWidth <= 1024) return 3;
    return 4; // Escritorio
}

function updateCarousel() {
    const itemWidth = document.querySelector('.product-card').offsetWidth;
    const gap = 20; // El gap definido en CSS
    const visibleItems = getVisibleItems();
    
    // Calcular el desplazamiento: (ancho del item + gap) * índice actual
    const offset = currentIndex * (itemWidth + gap);
    
    // Aplicar la transformación CSS para mover el carrusel
    carousel.style.transform = `translateX(-${offset}px)`;
}

// Botón Siguiente
nextBtn.addEventListener('click', () => {
    const totalItems = productos.length;
    const visibleItems = getVisibleItems();
    
    // Evitar deslizar más allá del final
    if (currentIndex < totalItems - visibleItems) {
        currentIndex++;
    } else {
        // Opcional: Volver al principio (bucle)
        currentIndex = 0;
    }
    updateCarousel();
});

// Botón Anterior
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        // Opcional: Ir al final (bucle)
        const totalItems = productos.length;
        const visibleItems = getVisibleItems();
        currentIndex = totalItems - visibleItems;
    }
    updateCarousel();
});

// Ajustar el carrusel si cambia el tamaño de la ventana (responsive)
window.addEventListener('resize', () => {
    currentIndex = 0; // Reiniciar para evitar fallos de cálculo
    updateCarousel();
});

// Ejecutar cálculo inicial
updateCarousel();