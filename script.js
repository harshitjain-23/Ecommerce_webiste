
        // Mobile Menu Toggle
        document.getElementById('mobile-menu-button').addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        });
        
        // Sample product data
        const products = {
            1: { name: "Wireless Headphones", price: 129.99, discount: 159.99, image: "https://placehold.co/400x400" },
            2: { name: "Smart Watch Pro", price: 199.99, image: "https://placehold.co/400x400" },
            3: { name: "Ultrabook Laptop", price: 899.99, discount: 1049.99, image: "https://placehold.co/400x400" },
            4: { name: "DSLR Camera", price: 599.99, image: "https://placehold.co/400x400" }
        };
        
        // Cart functionality
        let cart = {};
        const cartButton = document.getElementById('cart-button');
        const cartModal = document.getElementById('cart-modal');
        const closeCart = document.getElementById('close-cart');
        const cartItemsContainer = document.getElementById('cart-items');
        const emptyCartMessage = document.getElementById('empty-cart-message');
        const cartSummary = document.getElementById('cart-summary');
        const cartCount = document.getElementById('cart-count');
        const cartSubtotal = document.getElementById('cart-subtotal');
        const cartTotal = document.getElementById('cart-total');
        
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                addToCart(productId);
            });
        });
        
        // Toggle cart modal
        cartButton.addEventListener('click', function(e) {
            e.stopPropagation();
            cartModal.classList.remove('hidden');
        });
        
        closeCart.addEventListener('click', function() {
            cartModal.classList.add('hidden');
        });
        
        // Close modal when clicking outside
        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                cartModal.classList.add('hidden');
            }
        });
        
        function addToCart(productId) {
            if (cart[productId]) {
                cart[productId].quantity += 1;
            } else {
                cart[productId] = {
                    ...products[productId],
                    quantity: 1
                };
            }
            
            updateCart();
            
            // Show cart modal when adding first item
            if (Object.keys(cart).length === 1) {
                cartModal.classList.remove('hidden');
            }
            
            // Cart animation
            cartButton.classList.add('animate-bounce');
            setTimeout(() => {
                cartButton.classList.remove('animate-bounce');
            }, 800);
        }
        
        function updateCart() {
            // Update cart count
            const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            // Update cart items display
            cartItemsContainer.innerHTML = '';
            
            if (Object.keys(cart).length === 0) {
                emptyCartMessage.classList.remove('hidden');
                cartSummary.classList.add('hidden');
            } else {
                emptyCartMessage.classList.add('hidden');
                cartSummary.classList.remove('hidden');
                
                let subtotal = 0;
                
                for (const [id, item] of Object.entries(cart)) {
                    subtotal += item.price * item.quantity;
                    
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item py-4 flex';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded" />
                        <div class="ml-4 flex-grow">
                            <h4 class="font-medium">${item.name}</h4>
                            <div class="flex justify-between mt-1">
                                <span class="text-gray-600 text-sm">$${item.price.toFixed(2)}</span>
                                <span class="font-medium">$${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        </div>
                        <div class="flex flex-col ml-2 justify-between items-end">
                            <button class="remove-item text-gray-400 hover:text-red-500" data-id="${id}">
                                <i class="fas fa-times"></i>
                            </button>
                            <div class="flex items-center border rounded">
                                <button class="decrement-quantity px-2 text-gray-500 hover:bg-gray-100" data-id="${id}">-</button>
                                <span class="quantity px-2">${item.quantity}</span>
                                <button class="increment-quantity px-2 text-gray-500 hover:bg-gray-100" data-id="${id}">+</button>
                            </div>
                        </div>
                    `;
                    cartItemsContainer.appendChild(cartItem);
                }
                
                // Update summary
                cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
                cartTotal.textContent = `$${subtotal.toFixed(2)}`;
                
                // Add event listeners to quantity buttons
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        removeFromCart(id);
                    });
                });
                
                document.querySelectorAll('.decrement-quantity').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        updateQuantity(id, -1);
                    });
                });
                
                document.querySelectorAll('.increment-quantity').forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        updateQuantity(id, 1);
                    });
                });
            }
        }
        
        function removeFromCart(productId) {
            delete cart[productId];
            updateCart();
        }
        
        function updateQuantity(productId, change) {
            const newQuantity = cart[productId].quantity + change;
            
            if (newQuantity < 1) {
                removeFromCart(productId);
            } else {
                cart[productId].quantity = newQuantity;
                updateCart();
            }
        }
        
        // Initialize cart
        updateCart();
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
