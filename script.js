document.addEventListener('DOMContentLoaded', () => {
    const cartButton = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeModal = document.querySelector('.close-btn');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCountSpan = document.getElementById('cart-count');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    const checkoutButton = document.querySelector('.checkout-btn');

    let cart = []; // Array para almacenar los productos en el carrito

    // --- Funciones del Carrito ---

    function updateCartDisplay() {
        // 1. Actualiza el contador del carrito en el header
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpan.textContent = totalItems;

        // 2. Actualiza la lista de productos en el modal
        cartItemsList.innerHTML = '';
        let total = 0;

        cart.forEach(item => {
            const listItem = document.createElement('li');
            const itemPrice = item.price * item.quantity;
            total += itemPrice;

            listItem.innerHTML = `
                <span>${item.name} (x${item.quantity})</span>
                <span>$${itemPrice.toFixed(2)}</span>
            `;
            cartItemsList.appendChild(listItem);
        });

        // 3. Actualiza el total
        cartTotalAmount.textContent = total.toFixed(2);
    }

    function addToCart(productId, name, price) {
        // Busca si el producto ya está en el carrito
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id: productId, name, price, quantity: 1 });
        }

        updateCartDisplay();
        alert(`${name} ha sido añadido al carrito.`);
    }

    // --- Event Listeners ---

    // 1. Abrir Modal del Carrito
    cartButton.addEventListener('click', () => {
        cartModal.style.display = 'block';
    });

    // 2. Cerrar Modal al hacer click en 'X'
    closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    // 3. Cerrar Modal al hacer click fuera
    window.addEventListener('click', (event) => {
        if (event.target == cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // 4. Botones "Añadir al Carrito"
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const card = event.target.closest('.product-card');
            const id = card.getAttribute('data-id');
            const name = card.getAttribute('data-name');
            const price = parseFloat(card.getAttribute('data-price'));

            addToCart(id, name, price);
        });
    });

    // 5. Botón "Finalizar Compra" (Simulación)
    checkoutButton.addEventListener('click', () => {
        if (cart.length > 0) {
            alert(`¡Gracias por tu compra en ArtFav! Tu total es de $${cartTotalAmount.textContent}.`);
            cart = []; // Vacía el carrito
            updateCartDisplay();
            cartModal.style.display = 'none'; // Cierra el modal
        } else {
            alert('Tu carrito está vacío. ¡Añade algunos productos!');
        }
    });

    // Inicializa la vista del carrito
    updateCartDisplay();
});