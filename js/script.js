const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    if (this.getAttribute('href').startsWith('#')) {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      console.log(`Navigating to: ${this.textContent}`);
    }
  });
});
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
const wishlistCountEl = document.getElementById('wishlistCount');
function updateWishlistCount() {
  wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  const count = wishlist.length;
  if (wishlistCountEl) {
    wishlistCountEl.textContent = count;
  }
  console.log('Wishlist count updated:', count);
}
function addToWishlist(product) {
  const existingProductIndex = wishlist.findIndex(item => item.name === product.name);
  if (existingProductIndex > -1) {
    return false;
  } else {
    wishlist.push({
      id: Date.now(),
      name: product.name,
      image: product.image,
      originalPrice: product.originalPrice,
      salePrice: product.salePrice,
      discount: product.discount
    });
  }
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  return true;
}
updateWishlistCount();
function updateLogoutButtonVisibility() {
  const logoutBtn = document.getElementById('logoutBtn');
  const accountBtn = document.getElementById('accountBtn');
  if (logoutBtn && accountBtn) {
    if (isUserLoggedIn()) {
      logoutBtn.style.display = 'flex';
      accountBtn.style.display = 'none'; 
    } else {
      logoutBtn.style.display = 'none';
      accountBtn.style.display = 'flex';
    }
  }
}
const logoutBtn = document.getElementById('logoutBtn');
const logoutModal = document.getElementById('logoutModal');
const confirmLogoutBtn = document.getElementById('confirmLogoutBtn');
const cancelLogoutBtn = document.getElementById('cancelLogoutBtn');
if (logoutBtn) {
  updateLogoutButtonVisibility();
  logoutBtn.addEventListener('click', function() {
    if (logoutModal) {
      logoutModal.style.display = 'flex';
      setTimeout(() => {
        logoutModal.classList.add('active');
      }, 10);
      document.body.style.overflow = 'hidden';
    }
  });
}
if (confirmLogoutBtn && logoutModal) {
  confirmLogoutBtn.addEventListener('click', function() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    logoutModal.classList.remove('active');
    setTimeout(() => {
      logoutModal.style.display = 'none';
    }, 300);
    document.body.style.overflow = 'auto';
    updateLogoutButtonVisibility();
    setTimeout(() => {
      location.reload();
    }, 500);
  });
}
if (cancelLogoutBtn && logoutModal) {
  cancelLogoutBtn.addEventListener('click', function() {
    logoutModal.classList.remove('active');
    setTimeout(() => {
      logoutModal.style.display = 'none';
    }, 300);
    document.body.style.overflow = 'auto';
  });
}
if (logoutModal) {
  logoutModal.addEventListener('click', function(e) {
    if (e.target === logoutModal) {
      logoutModal.classList.remove('active');
      setTimeout(() => {
        logoutModal.style.display = 'none';
      }, 300);
      document.body.style.overflow = 'auto';
    }
  });
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && logoutModal && logoutModal.classList.contains('active')) {
    logoutModal.classList.remove('active');
    setTimeout(() => {
      logoutModal.style.display = 'none';
    }, 300);
    document.body.style.overflow = 'auto';
  }
});
const accountBtn = document.getElementById('accountBtn');
const loginModal = document.getElementById('loginModal');
const loginSuccessModal = document.getElementById('loginSuccessModal');
const closeModal = document.getElementById('closeModal');
const loginBtn = document.getElementById('loginBtn');
const continueBtn = document.getElementById('continueBtn');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
if (accountBtn && loginModal) {
  accountBtn.addEventListener('click', function() {
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
}
if (closeModal && loginModal) {
  closeModal.addEventListener('click', function() {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto'; 
    
    if (emailInput) emailInput.value = '';
    if (passwordInput) passwordInput.value = '';
  });
}
if (loginModal) {
  loginModal.addEventListener('click', function(e) {
    if (e.target === loginModal) {
      loginModal.classList.remove('active');
      document.body.style.overflow = 'auto';
      
      if (emailInput) emailInput.value = '';
      if (passwordInput) passwordInput.value = '';
    }
  });
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && loginModal && loginModal.classList.contains('active')) {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    if (emailInput) emailInput.value = '';
    if (passwordInput) passwordInput.value = '';
  }
});
function isUserLoggedIn() {
  return localStorage.getItem('userLoggedIn') === 'true';
}
function showToast(title, message, type = 'success', duration = 4000) {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = `toast-notification ${type}`;
  let icon = '✓';
  if (type === 'success') icon = '✓';
  if (type === 'error') icon = '✕';
  if (type === 'info') icon = 'ℹ';
  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, duration);
}
if (loginBtn && loginModal && loginSuccessModal && emailInput && passwordInput) {
  loginBtn.addEventListener('click', function(e) {
    e.preventDefault(); 
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && password && emailRegex.test(email)) {
      localStorage.setItem('userLoggedIn', 'true');
      localStorage.setItem('userEmail', email);
      loginModal.classList.remove('active');
      loginSuccessModal.classList.add('active');
      document.body.style.overflow = 'hidden'; 
      
    } else {
      alert('Please enter a valid email address and password.');
    }
  });
}
if (continueBtn && loginSuccessModal) {
  continueBtn.addEventListener('click', function() {
    loginSuccessModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    if (emailInput) emailInput.value = '';
    if (passwordInput) passwordInput.value = '';
    const pendingItem = localStorage.getItem('pendingCartItem');
    if (pendingItem) {
      try {
        const product = JSON.parse(pendingItem);
        addToCart(product);
      } catch (e) {
        console.error('Error processing pending cart item:', e);
      }
      localStorage.removeItem('pendingCartItem');
    }
   
    updateLogoutButtonVisibility();
x  });
}
if (loginSuccessModal) {
  loginSuccessModal.addEventListener('click', function(e) {
    if (e.target === loginSuccessModal) {
      loginSuccessModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && loginSuccessModal && loginSuccessModal.classList.contains('active')) {
    loginSuccessModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});
let cart = JSON.parse(localStorage.getItem('cart')) || [];
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((total, item) => total + (item.quantity || 1), 0);
  const cartCountEls = document.querySelectorAll('.cart-badge, #cartCount');
  cartCountEls.forEach(el => {
    el.textContent = count;
    if (count > 0) {
      el.style.display = 'flex';
    } else {
      el.style.display = 'none';
    }
  });
  console.log('Cart count updated:', count);
  return count;
}
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
      updateCartCount();
    }
  });
});
function addToCart(product) {
  if (!isUserLoggedIn()) {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
      loginModal.style.display = 'flex';
      setTimeout(() => {
        loginModal.classList.add('active');
        const emailInput = document.getElementById('emailInput');
        if (emailInput) emailInput.focus();
      }, 10);
      document.body.style.overflow = 'hidden';
      localStorage.setItem('pendingCartItem', JSON.stringify(product));
    }
    return false;
  }
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingProductIndex = cart.findIndex(item => 
    item.name === product.name && 
    (!product.size || item.size === product.size) 
  );
  if (existingProductIndex > -1) {
    cart[existingProductIndex].quantity = (cart[existingProductIndex].quantity || 1) + 1;
  } else {
    cart.push({
      id: Date.now(),
      name: product.name,
      image: product.image,
      originalPrice: product.originalPrice,
      salePrice: product.salePrice,
      size: product.size || 'M', 
      quantity: 1
    });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  showToast('Added to Cart', `${product.name} has been added to your cart.`, 'success');
  updateCartCount();
  return true;
}
updateCartCount();
let lastScroll = 0;
const mainHeader = document.querySelector('.main-header');
window.addEventListener('scroll', function() {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 100) {
    mainHeader.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
  } else {
    mainHeader.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
  }
  lastScroll = currentScroll;
});
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const emailInput = this.querySelector('.newsletter-input');
    const email = emailInput.value.trim();
    if (email) {
      alert(`Thank you for subscribing! We'll send updates to ${email}`);
      emailInput.value = '';
    }
  });
}
console.log('Indian Terrain Header - Fully Functional');
console.log('Available demo functions:');
console.log('- addToCart() - Increment cart count');
console.log('- addToWishlist() - Increment wishlist count');
function toggleFAQ(questionElement) {
  const faqItem = questionElement.parentElement;
  const answer = faqItem.querySelector('.faq-answer');
  const icon = questionElement.querySelector('.faq-icon');
  answer.classList.toggle('active');
  icon.classList.toggle('active');
  document.querySelectorAll('.faq-answer').forEach(ans => {
    if (ans !== answer) {
      ans.classList.remove('active');
      const otherIcon = ans.parentElement.querySelector('.faq-icon');
      if (otherIcon) otherIcon.classList.remove('active');
    }
  });
}
function initializeSearchFunctionality() {
  const searchIcon = document.querySelector('.search-icon');
  const searchInput = document.querySelector('.search-input');
  const searchContainer = document.querySelector('.search-container');
  console.log('Search elements found:', { searchIcon, searchInput, searchContainer });
  if (!searchIcon || !searchInput || !searchContainer) {
    console.log('Search elements not found on this page');
    return;
  }
  console.log('Setting up search functionality');
  function initializeSearchState() {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
      searchInput.style.display = 'none';
      searchIcon.style.pointerEvents = 'auto';
      searchIcon.style.cursor = 'pointer';
      searchIcon.classList.remove('active');
    } else {
      searchInput.style.display = 'block';
      searchIcon.style.pointerEvents = 'none';
      searchIcon.style.cursor = 'default';
      searchIcon.classList.remove('active');
    }
  }
  initializeSearchState();
  searchIcon.addEventListener('click', function(e) {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (!isMobile) return;
    e.preventDefault();
    e.stopPropagation();
    console.log('Search icon clicked on mobile'); 
    const isVisible = searchInput.classList.contains('visible');
    console.log('Search input visible:', isVisible);
    if (isVisible) {
      hideSearchInput();
    } else {
      showSearchInput();
    }
  });
  function showSearchInput() {
    searchInput.classList.add('visible');
    searchIcon.classList.add('active');
    setTimeout(() => {
      searchInput.focus();
      searchInput.select(); t
    }, 150);
    console.log('Showing search input');
  }
  function hideSearchInput() {
    searchInput.classList.remove('visible');
    searchIcon.classList.remove('active');
    searchInput.blur();
    console.log('Hiding search input');
  }
  document.addEventListener('click', function(e) {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile && !searchContainer.contains(e.target) && searchInput.classList.contains('visible')) {
      hideSearchInput();
      console.log('Hiding search input from outside click');
    }
  });
  window.addEventListener('resize', function() {
    initializeSearchState();
  });
  searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const searchTerm = this.value.trim();
      if (searchTerm) {
        performSearch(searchTerm);
      }
    }
  });
  function performSearch(searchTerm) {
    console.log('Searching for:', searchTerm);
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
      hideSearchInput();
    }

    alert(`Searching for: "${searchTerm}"\n\nSearch functionality can be customized here.`);
    
    searchInput.value = '';
  }
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const isMobile = window.matchMedia('(max-width: 768px)').matches;
      if (isMobile && searchInput.style.display === 'block') {
        hideSearchInput();
      }
    }
  });
}
const productDatabase = [
  { 
    id: 'na1',
    name: 'Checked Half Sleeve Cotton Shirt',
    category: 'shirts',
    price: '₹2,499',
    image: 'https://cdn.shopify.com/s/files/1/0839/1806/1866/files/ITMSH09870SS-Green_02_da104d57-83b3-43b2-8663-7a737610506f.jpg',
    url: 'product-detail.html?name=Checked+Half+Sleeve+Cotton+Shirt&original=₹2,999&sale=₹2,499&discount=17%25&image=https://cdn.shopify.com/s/files/1/0839/1806/1866/files/ITMSH09870SS-Green_02_da104d57-83b3-43b2-8663-7a737610506f.jpg'
  },
  {
    id: 'na2',
    name: 'Slim Fit Denim Jeans',
    category: 'bottom-wear',
    price: '₹2,799',
    image: 'https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_jeans_cat_11feb25_1.jpg',
    url: 'product-detail.html?name=Slim+Fit+Denim+Jeans&original=₹3,299&sale=₹2,799&discount=15%25&image=https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_jeans_cat_11feb25_1.jpg'
  },
  {
    id: 's1',
    name: 'Classic Fit Formal Shirt',
    category: 'shirts',
    price: '₹2,199',
    image: 'https://www.indianterrain.com/cdn/shop/files/Shirts_cat_11feb25_1.jpg',
    url: 'product-detail.html?name=Classic+Fit+Formal+Shirt&original=₹2,699&sale=₹2,199&discount=19%25&image=https://www.indianterrain.com/cdn/shop/files/Shirts_cat_11feb25_1.jpg'
  },
  {
    id: 's2',
    name: 'Slim Fit Checked Shirt',
    category: 'shirts',
    price: '₹1,899',
    image: 'https://www.indianterrain.com/cdn/shop/files/hp_printed_shirts.jpg',
    url: 'product-detail.html?name=Slim+Fit+Checked+Shirt&original=₹2,399&sale=₹1,899&discount=21%25&image=https://www.indianterrain.com/cdn/shop/files/hp_printed_shirts.jpg'
  },
  {
    id: 's3',
    name: 'Casual Linen Shirt',
    category: 'shirts',
    price: '₹1,999',
    image: 'https://www.indianterrain.com/cdn/shop/files/stripped-shirts-20feb25.jpg',
    url: 'product-detail.html?name=Casual+Linen+Shirt&original=₹2,499&sale=₹1,999&discount=20%25&image=https://www.indianterrain.com/cdn/shop/files/stripped-shirts-20feb25.jpg'
  },
  {
    id: 'b1',
    name: 'Slim Fit Chinos',
    category: 'bottom-wear',
    price: '₹2,499',
    image: 'https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_Trousers_cat_11feb25_1.jpg',
    url: 'product-detail.html?name=Slim+Fit+Chinos&original=₹2,999&sale=₹2,499&discount=17%25&image=https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_Trousers_cat_11feb25_1.jpg'
  },
  {
    id: 'b2',
    name: 'Regular Fit Jeans',
    category: 'bottom-wear',
    price: '₹2,299',
    image: 'https://www.indianterrain.com/cdn/shop/files/hp_Jogger.jpg',
    url: 'product-detail.html?name=Regular+Fit+Jeans&original=₹2,799&sale=₹2,299&discount=18%25&image=https://www.indianterrain.com/cdn/shop/files/hp_Jogger.jpg'
  },
  {
    id: 'b3',
    name: 'Cotton Cargo Pants',
    category: 'bottom-wear',
    price: '₹2,699',
    image: 'https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_shorts_cat_11feb25_1.jpg',
    url: 'product-detail.html?name=Cotton+Cargo+Pants&original=₹3,199&sale=₹2,699&discount=16%25&image=https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_shorts_cat_11feb25_1.jpg'
  },
  {
    id: 't1',
    name: 'Premium Cotton T-Shirt',
    category: 't-shirts',
    price: '₹999',
    image: 'https://www.indianterrain.com/cdn/shop/files/hp_Crew_T-Shirt.jpg',
    url: 'product-detail.html?name=Premium+Cotton+T-Shirt&original=₹1,299&sale=₹999&discount=23%25&image=https://www.indianterrain.com/cdn/shop/files/hp_Crew_T-Shirt.jpg'
  },
  {
    id: 't2',
    name: 'Polo T-Shirt',
    category: 't-shirts',
    price: '₹1,199',
    image: 'https://www.indianterrain.com/cdn/shop/files/hp_Polos.jpg',
    url: 'product-detail.html?name=Polo+T-Shirt&original=₹1,499&sale=₹1,199&discount=20%25&image=https://www.indianterrain.com/cdn/shop/files/hp_Polos.jpg'
  }
];
document.addEventListener('DOMContentLoaded', function() {
  initializeSearchFunctionality();
  const searchInput = document.querySelector('.search-input');
  const searchContainer = document.querySelector('.nav-search');
  if (searchInput && searchContainer) {
    const suggestionsDropdown = document.createElement('div');
    suggestionsDropdown.className = 'search-suggestions';
    searchContainer.appendChild(suggestionsDropdown);
    searchInput.addEventListener('input', function(e) {
      const searchTerm = e.target.value.trim().toLowerCase();
      if (searchTerm.length === 0) {
        suggestionsDropdown.style.display = 'none';
        return;
      }
      const results = productDatabase.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      );
      displaySuggestions(results);
    });
    document.addEventListener('click', function(e) {
      if (!searchContainer.contains(e.target)) {
        suggestionsDropdown.style.display = 'none';
      }
    });
    const searchForm = searchContainer.closest('form') || searchContainer;
    if (searchForm) {
      searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
          window.location.href = `search-results.html?q=${encodeURIComponent(searchTerm)}`;
        }
      });
    }
    function displaySuggestions(products) {
      if (products.length === 0) {
        suggestionsDropdown.style.display = 'none';
        return;
      }
      suggestionsDropdown.innerHTML = '';
      const limitedProducts = products.slice(0, 5);
      limitedProducts.forEach(product => {
        const suggestionItem = document.createElement('a');
        suggestionItem.href = product.url;
        suggestionItem.className = 'suggestion-item';
        suggestionItem.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <div class="suggestion-details">
            <div class="suggestion-name">${product.name}</div>
            <div class="suggestion-price">${product.price}</div>
          </div>
        `;
        suggestionsDropdown.appendChild(suggestionItem);
      });
      suggestionsDropdown.style.display = 'block';
    }
  }
  const tabButtons = document.querySelectorAll('.tab-btn');
  const productsGrid = document.querySelector('.products-grid');
  const scrollToTopBtn = document.getElementById('scrollToTop');
  const categoryProducts = {
    'shirts': [
      "https://www.indianterrain.com/cdn/shop/files/Shirts_cat_11feb25_1.jpg?v=1739272262&width=800",
      "https://www.indianterrain.com/cdn/shop/files/hp_printed_shirts.jpg?v=1731655487&width=800",
      "https://www.indianterrain.com/cdn/shop/files/stripped-shirts-20feb25.jpg?v=1740055500&width=800",
      "https://www.indianterrain.com/cdn/shop/files/hp_Solid_Shirts.jpg?v=1731662742&width=800"
    ],
    'bottom-wear': [
      "https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_Trousers_cat_11feb25_1.jpg?v=1739272262&width=800",
      "https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_jeans_cat_11feb25_1.jpg?v=1739272261&width=800",
      "https://www.indianterrain.com/cdn/shop/files/hp_Jogger.jpg?v=1731674633&width=800",
      "https://www.indianterrain.com/cdn/shop/files/Bottom_Wear_shorts_cat_11feb25_1.jpg?v=1739272261&width=800"
    ],
    't-shirts': [
      "https://www.indianterrain.com/cdn/shop/files/hp_Crew_T-Shirt.jpg?v=1731674633&width=800",
      "https://www.indianterrain.com/cdn/shop/files/hp_Henleys_T-Shirt.jpg?v=1731674633&width=800",
      "https://www.indianterrain.com/cdn/shop/files/hp_Polos.jpg?v=1731655776&width=800",
      "https://www.indianterrain.com/cdn/shop/files/Shirts_cat_11feb25_1.jpg?v=1739272262&width=800"
    ],
    'layers': [
      "https://www.indianterrain.com/cdn/shop/files/hp_Jackets.jpg?v=1731674633&width=800",
      "https://www.indianterrain.com/cdn/shop/files/hp_Sweaters.jpg?v=1731674633&width=800",
      "https://www.indianterrain.com/cdn/shop/files/hp_Sweatshirt.jpg?v=1731657492&width=800",
      "https://www.indianterrain.com/cdn/shop/files/hp_sportcoats.jpg?v=1731674633&width=800"
    ]
  };
  function updateProducts(category) {
    const products = categoryProducts[category] || categoryProducts['shirts'];
    const productCards = productsGrid.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
      const img = card.querySelector('.product-image img');
      if (img && products[index]) {
        img.src = products[index];
        img.alt = `${category} Product ${index + 1}`;
        card.style.display = 'block';
      }
    });
    if (category === 't-shirts') {
      if (productCards.length >= 4) {
        productCards[3].style.display = 'none';
        productsGrid.style.justifyContent = 'center';  
      }
    } else {
      productsGrid.style.justifyContent = 'space-between'; 
    }
  }
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      const category = this.getAttribute('data-category');
      updateProducts(category);
      updateCurrentCategory(category); 
      console.log(`Switched to category: ${category}`);
    });
  });
  if (scrollToTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    });
    scrollToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  console.log('Look Your Best In section initialized with dynamic product loading and scroll-to-top functionality');
});
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.slider-arrow-left');
const nextBtn = document.querySelector('.slider-arrow-right');
let currentSlide = 0;
let slideInterval;
function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  slides[index].classList.add('active');
  dots[index].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}
function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}
function goToSlide(index) {
  currentSlide = index;
  showSlide(currentSlide);
  resetInterval();
}
function startAutoPlay() {
  slideInterval = setInterval(nextSlide, 2000); 
}
function resetInterval() {
  clearInterval(slideInterval);
  startAutoPlay();
}
prevBtn.addEventListener('click', () => {
  prevSlide();
  resetInterval();
});
nextBtn.addEventListener('click', () => {
  nextSlide();
  resetInterval();
});
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => goToSlide(index));
});
const sliderContainer = document.querySelector('.slider-container');
sliderContainer.addEventListener('mouseenter', () => {
  clearInterval(slideInterval);
});
sliderContainer.addEventListener('mouseleave', () => {
  startAutoPlay();
});
startAutoPlay();
console.log('Hero slider initialized with', slides.length, 'slides - Auto-play: 2 seconds');
const instagramVideos = document.querySelectorAll('.instagram-video-element');
const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const video = entry.target;
    if (entry.isIntersecting) {
      video.play().catch(err => {
        console.log('Auto-play prevented:', err);
      });
    } else {
      video.pause();
    }
  });
}, {
  threshold: 0.5 
});
instagramVideos.forEach(video => {
  videoObserver.observe(video);
});
console.log('Instagram feed initialized with', instagramVideos.length, 'auto-play videos');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.querySelector('.main-nav');
function closeMobileMenu() {
  if (!mainNav) return;
  mainNav.classList.remove('show');
  const icon = mobileMenuBtn && mobileMenuBtn.querySelector('.material-icons');
  if (icon) icon.textContent = 'menu';
}
if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mainNav.classList.toggle('show');
    const icon = mobileMenuBtn.querySelector('.material-icons');
    if (icon) icon.textContent = mainNav.classList.contains('show') ? 'close' : 'menu';
  });
}
function initMobileDropdowns() {
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const navItems = document.querySelectorAll('.main-nav .nav-item');
  navItems.forEach((item) => {
    const link = item.querySelector('.nav-link');
    if (link) {
      const newLink = link.cloneNode(true);
      link.parentNode.replaceChild(newLink, link);
    }
    const effectiveLink = item.querySelector('.nav-link');
    if (isMobile && effectiveLink) {
      effectiveLink.addEventListener('click', (ev) => {
        const href = effectiveLink.getAttribute('href');
        if (href && href !== '#') {
          closeMobileMenu();
          return;
        }
        if (href === '#') {
          ev.preventDefault();
        }
      });
    }
  });
}
initMobileDropdowns();
const searchToggle = document.getElementById('searchToggle');
const navSearch = document.getElementById('navSearch');
if (searchToggle && navSearch) {
  searchToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    navSearch.classList.toggle('active');
    if (navSearch.classList.contains('active')) {
      const searchInput = navSearch.querySelector('.search-input');
      if (searchInput) {
        setTimeout(() => {
          searchInput.focus();
        }, 50);
      }
    }
  });
  document.addEventListener('click', function(e) {
    if (navSearch.classList.contains('active') && 
        !navSearch.contains(e.target) && 
        e.target !== searchToggle) {
      navSearch.classList.remove('active');
    }
  });
}
document.addEventListener('click', (e) => {
  const clickedInsideNav = mainNav && mainNav.contains(e.target);
  const clickedBtn = mobileMenuBtn && (e.target === mobileMenuBtn || mobileMenuBtn.contains(e.target));
  if (!clickedInsideNav && !clickedBtn) {
    closeMobileMenu();
    document.querySelectorAll('.main-nav .nav-item.open').forEach((openItem) => openItem.classList.remove('open'));
  }
});
window.addEventListener('resize', () => {
  const isDesktop = window.matchMedia('(min-width: 769px)').matches;
  if (isDesktop) {
    if (mainNav) mainNav.classList.remove('show');
    document.querySelectorAll('.main-nav .nav-item.open').forEach((openItem) => openItem.classList.remove('open'));
    const icon = mobileMenuBtn && mobileMenuBtn.querySelector('.material-icons');
    if (icon) icon.textContent = 'menu';
  }
  initMobileDropdowns();
});
const shelfTrack = document.querySelector('.shelf-products-track');
const shelfPrevBtn = document.querySelector('.shelf-arrow-left');
const shelfNextBtn = document.querySelector('.shelf-arrow-right');
if (shelfTrack && shelfPrevBtn && shelfNextBtn) {
  let currentPage = 0;
  const shelfCards = document.querySelectorAll('.shelf-product-card');
  const totalShelfCards = shelfCards.length;
  function getCardsToShow() {
    const width = window.innerWidth;
    if (width <= 480) return 1;
    if (width <= 768) return 2;
    if (width <= 1200) return 3;
    return 4;
  }
  function getMaxPage() {
    const cardsToShow = getCardsToShow();
    return Math.ceil(totalShelfCards / cardsToShow) - 1;
  }
  function updateShelfCarousel() {
    const cardsToShow = getCardsToShow();
    const cardWidth = shelfCards[0].offsetWidth;
    const gap = 20;
    const offset = -(currentPage * cardsToShow * (cardWidth + gap));
    shelfTrack.style.transform = `translateX(${offset}px)`;
    shelfPrevBtn.style.opacity = currentPage === 0 ? '0.5' : '1';
    shelfPrevBtn.style.cursor = currentPage === 0 ? 'not-allowed' : 'pointer';
    const maxPage = getMaxPage();
    shelfNextBtn.style.opacity = currentPage >= maxPage ? '0.5' : '1';
    shelfNextBtn.style.cursor = currentPage >= maxPage ? 'not-allowed' : 'pointer';
  }
  shelfPrevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
      currentPage--;
      updateShelfCarousel();
    }
  });
  shelfNextBtn.addEventListener('click', () => {
    const maxPage = getMaxPage();
    if (currentPage < maxPage) {
      currentPage++;
      updateShelfCarousel();
    }
  });
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      currentPage = Math.min(currentPage, getMaxPage());
      updateShelfCarousel();
    }, 150);
  });
  updateShelfCarousel();
  shelfCards.forEach(card => {
    card.addEventListener('click', function(e) {
      if (e.target.classList.contains('shelf-add-to-cart-btn')) {
        return;
      }
      const img = this.querySelector('.shelf-product-image img');
      const name = this.querySelector('.shelf-product-name').textContent;
      const originalPrice = this.querySelector('.shelf-original-price').textContent;
      const salePrice = this.querySelector('.shelf-sale-price').textContent;
      const discount = this.querySelector('.shelf-discount-badge').textContent;
      const productUrl = `product-detail.html?image=${encodeURIComponent(img.src)}&name=${encodeURIComponent(name)}&original=${encodeURIComponent(originalPrice)}&sale=${encodeURIComponent(salePrice)}&discount=${encodeURIComponent(discount)}`;
      window.location.href = productUrl;
    });
    const addToCartBtn = card.querySelector('.shelf-add-to-cart-btn');
    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (!isUserLoggedIn()) {
          if (loginModal) {
            loginModal.classList.add('active');
            document.body.style.overflow = 'hidden';
          }
          return;
        }
        const img = card.querySelector('.shelf-product-image img');
        const name = card.querySelector('.shelf-product-name').textContent;
        const originalPrice = card.querySelector('.shelf-original-price').textContent;
        const salePrice = card.querySelector('.shelf-sale-price').textContent;
        const discount = card.querySelector('.shelf-discount-badge').textContent;
        const product = {
          name: name,
          image: img.src,
          originalPrice: originalPrice,
          salePrice: salePrice,
          discount: discount,
          size: 'L'
        };
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingProductIndex = cart.findIndex(item => item.name === product.name);
        if (existingProductIndex > -1) {
          cart[existingProductIndex].quantity += 1;
        } else {
          cart.push({
            id: Date.now(),
            ...product,
            quantity: 1
          });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log('Product added to cart:', product);
        console.log('Cart after adding:', cart);
        updateCartCount();
        this.textContent = 'Added!';
        this.style.background = '#28a745';
        setTimeout(() => {
          this.textContent = 'Add to Cart';
          this.style.background = '#000';
        }, 1500);
      });
    }
    const addToWishlistBtn = card.querySelector('.shelf-add-to-wishlist-btn');
    if (addToWishlistBtn) {
      addToWishlistBtn.addEventListener('click', function(e) {
        e.stopPropagation(); 
        if (!isUserLoggedIn()) {
          if (loginModal) {
            loginModal.classList.add('active');
            document.body.style.overflow = 'hidden';
          }
          return;
        }
        const img = card.querySelector('.shelf-product-image img');
        const name = card.querySelector('.shelf-product-name').textContent;
        const originalPrice = card.querySelector('.shelf-original-price').textContent;
        const salePrice = card.querySelector('.shelf-sale-price').textContent;
        const discount = card.querySelector('.shelf-discount-badge').textContent;
        const product = {
          name: name,
          image: img.src,
          originalPrice: originalPrice,
          salePrice: salePrice,
          discount: discount
        };
        const added = addToWishlist(product);
        if (added) {
          this.classList.add('added');
          const icon = this.querySelector('.material-icons');
          if (icon) icon.textContent = 'favorite';
        } else {
          this.classList.add('added');
          const icon = this.querySelector('.material-icons');
          if (icon) icon.textContent = 'favorite';
        }
      });
    }
    card.style.cursor = 'pointer';
  });
  console.log('Flying Off The Shelf carousel initialized with', totalShelfCards, 'products');
}
