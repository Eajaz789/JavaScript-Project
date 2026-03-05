document.addEventListener('DOMContentLoaded', function() {
    const productsGrid = document.querySelector('.new-arrivals-products-grid, .products-grid');
    const sortDropdown = document.querySelector('.sort-dropdown');
    if (!productsGrid || !sortDropdown) return;
    const products = Array.from(productsGrid.children);
    function sortProducts(sortBy) {
        const sortedProducts = [...products].sort((a, b) => {
            const priceA = parseFloat(a.querySelector('p').textContent.replace(/[^0-9.-]+/g,""));
            const priceB = parseFloat(b.querySelector('p').textContent.replace(/[^0-9.-]+/g,""));
            const nameA = a.querySelector('h3').textContent.toLowerCase();
            const nameB = b.querySelector('h3').textContent.toLowerCase();
            switch(sortBy) {
                case 'popularity':
                    return products.indexOf(a) - products.indexOf(b);
                case 'price-low':
                    return priceA - priceB;
                case 'price-high':
                    return priceB - priceA;
                case 'newest':
                    return products.indexOf(b) - products.indexOf(a);
                case 'name-asc':
                    return nameA.localeCompare(nameB);
                case 'name-desc':
                    return nameB.localeCompare(nameA);
                default:
                    return 0;
            }
        });
        productsGrid.innerHTML = '';
        sortedProducts.forEach(product => {
            productsGrid.appendChild(product);
        });
    }
    sortDropdown.addEventListener('change', function() {
        sortProducts(this.value);
    });
    sortProducts('popularity');
});
