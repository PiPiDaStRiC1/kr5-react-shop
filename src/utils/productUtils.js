export function getVisibleProducts(products, filters) {
  const query = filters.searchQuery.trim().toLocaleLowerCase('ru');
  const minPrice = filters.minPrice === '' ? null : Number(filters.minPrice);
  const maxPrice = filters.maxPrice === '' ? null : Number(filters.maxPrice);

  const visibleProducts = products.filter((product) => {
    const matchesQuery =
      !query ||
      `${product.title} ${product.description}`.toLocaleLowerCase('ru').includes(query);
    const matchesCategory =
      filters.selectedCategory === 'all' ||
      product.category === filters.selectedCategory;
    const matchesMinPrice = minPrice === null || product.price >= minPrice;
    const matchesMaxPrice = maxPrice === null || product.price <= maxPrice;

    return matchesQuery && matchesCategory && matchesMinPrice && matchesMaxPrice;
  });

  switch (filters.sortType) {
    case 'price-ascending':
      return visibleProducts.toSorted((first, second) => first.price - second.price);
    case 'price-descending':
      return visibleProducts.toSorted((first, second) => second.price - first.price);
    case 'title-ascending':
      return visibleProducts.toSorted((first, second) =>
        first.title.localeCompare(second.title, 'ru'),
      );
    default:
      return visibleProducts;
  }
}

export function getProductCountLabel(count) {
  const remainder10 = count % 10;
  const remainder100 = count % 100;
  if (remainder10 === 1 && remainder100 !== 11) return 'товар';
  if (remainder10 >= 2 && remainder10 <= 4 && (remainder100 < 12 || remainder100 > 14)) {
    return 'товара';
  }
  return 'товаров';
}

export function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);
}
