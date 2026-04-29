// script.js

// Dropdown toggles on small screens

document.addEventListener('DOMContentLoaded', () => {
  const dropdowns = document.querySelectorAll('.dropdown');

  dropdowns.forEach(drop => {
    const anchor = drop.querySelector('a');
    const menu = drop.querySelector('.dropdown-content');

    anchor.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        menu.classList.toggle('show');
      }
    });
  });
});

// Responsive dropdown CSS class toggle
window.addEventListener('click', function(e) {
  document.querySelectorAll('.dropdown-content').forEach(menu => {
    if (!menu.contains(e.target) && !menu.previousElementSibling.contains(e.target)) {
      menu.classList.remove('show');
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
    const addButtons = document.querySelectorAll('.add-btn');

    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.card');
            const title = card.querySelector('.card-title').innerText;
            const price = card.querySelector('.product-price').innerText;
            const image = card.querySelector('img').src;

            const product = { title, price, image, quantity: 1 };

            // LocalStorage mein save karna
            let cart = JSON.parse(localStorage.getItem('myCart')) || [];
            
            const existingIndex = cart.findIndex(item => item.title === title);
            if (existingIndex > -1) {
                cart[existingIndex].quantity += 1;
            } else {
                cart.push(product);
            }

            localStorage.setItem('myCart', JSON.stringify(cart));

            // --- YAHAN CHANGE HAI ---
            alert(title + " added to cart!");
            
            // Ye line aapko cart page par le jayegi
            window.location.href = "cart.html"; 
        });
    });
});

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('myCart')) || [];
    const badge = document.getElementById('cart-count');
    
    if (cart.length > 0) {
        badge.style.display = 'block';
        badge.innerText = cart.length;
    } else {
        badge.style.display = 'none';
    }
}

// Isay page load par aur har dafa "Add to cart" click hone par call karein
document.addEventListener('DOMContentLoaded', updateCartBadge);