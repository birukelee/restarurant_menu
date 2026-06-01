document.addEventListener('DOMContentLoaded', () => {
    const categoryItems = document.querySelectorAll('.category-item');
    const dishCards = document.querySelectorAll('.dish-card');
    const searchInput = document.getElementById('search-input');
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const brandLogo = document.getElementById('brand-logo'); // Get the logo element

    // Define your logo paths
    const lightModeLogoSrc = "logo_bl.png?text=Light+Logo";
    const darkModeLogoSrc = "logo_wh.png?text=Dark+Logo"; // Replace with your actual dark mode logo path

    // Function to filter dishes based on category and search term
    const filterDishes = () => {
        const activeCategory = document.querySelector('.category-item.active').getAttribute('data-category');
        const searchTerm = searchInput.value.toLowerCase();

        dishCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const dishName = card.querySelector('h3').textContent.toLowerCase();

            const categoryMatch = (activeCategory === 'all' || cardCategory === activeCategory);
            const searchMatch = dishName.includes(searchTerm);

            if (categoryMatch && searchMatch) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    };

    // Function to apply theme settings (for initial load and toggle)
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            body.setAttribute('data-theme', 'dark');
            themeToggle.querySelector('i').className = 'fas fa-moon';
            brandLogo.src = darkModeLogoSrc; // Set dark mode logo
        } else {
            body.removeAttribute('data-theme');
            themeToggle.querySelector('i').className = 'fas fa-sun';
            brandLogo.src = lightModeLogoSrc; // Set light mode logo
        }
    };

    // Event listener for category clicks
    categoryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Update active class for category pills
            categoryItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            filterDishes(); // Re-filter dishes
        });
    });

    // Event listener for search input
    searchInput.addEventListener('input', () => {
        filterDishes(); // Re-filter dishes on every key press
    });

    // Event listener for theme toggle
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark'); // Toggle theme
    });

    // Initial setup: Apply theme based on user's preference or default to light
    // You could also store theme preference in localStorage here
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme('dark'); // Apply dark theme if user prefers it
    } else {
        applyTheme('light'); // Otherwise, apply light theme
    }
    filterDishes(); // Initial filter of dishes
});

// Function to handle opening the modal
function openDishModal(card) {
  const modal = document.getElementById('dishModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalPrice = document.getElementById('modalPrice');

  // Get data from the clicked dish card
  const title = card.querySelector('.card-text-content h3').innerText;
  const description = card.querySelector('.card-text-content .description').innerText;
  const price = card.querySelector('.card-text-content .price').innerText;
  const image = card.querySelector('.card-image-wrapper img').src;

  // Populate the modal with the dish's information
  modalTitle.innerText = title;
  modalDescription.innerText = description;
  modalPrice.innerText = price;
  modalImage.src = image;

  // Show the modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevents scrolling behind the modal
}

// Function to handle closing the modal
function closeDishModal() {
  const modal = document.getElementById('dishModal');
  modal.classList.remove('active');
  document.body.style.overflow = ''; // Re-enable scrolling
}

// Add event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Select all dish cards
  const dishCards = document.querySelectorAll('.dish-card');
  // Loop through each card and add a click event listener
  dishCards.forEach(card => {
    card.addEventListener('click', () => {
      openDishModal(card);
    });
  });

  // Add event listener to the close button
  const closeButton = document.querySelector('.modal-close-button');
  closeButton.addEventListener('click', closeDishModal);

  // Add event listener to close modal when clicking outside of it
  const modal = document.getElementById('dishModal');
  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeDishModal();
    }
  });
});

