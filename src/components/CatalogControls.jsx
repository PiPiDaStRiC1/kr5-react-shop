function CatalogControls({ filters, categories, onFilterChange, onReset }) {
  function handleChange(event) {
    const { name, value } = event.target;
    onFilterChange(name, value);
  }

  return (
    <aside className="catalog-filters">
      <div className="section__heading">
        <h2>Фильтры</h2>
        <button className="button button--ghost" type="button" onClick={onReset}>
          Сбросить
        </button>
      </div>
      <form className="filters-form" onSubmit={(event) => event.preventDefault()}>
        <div className="filters-form__field">
          <label htmlFor="product-search">Поиск по названию</label>
          <input
            id="product-search"
            name="searchQuery"
            type="search"
            autoComplete="off"
            placeholder="Например, лампа"
            value={filters.searchQuery}
            onChange={handleChange}
          />
        </div>
        <div className="filters-form__field">
          <label htmlFor="category-filter">Категория</label>
          <select
            id="category-filter"
            name="selectedCategory"
            value={filters.selectedCategory}
            onChange={handleChange}
          >
            <option value="all">Все товары</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
        <fieldset className="price-range">
          <legend>Цена, ₽</legend>
          <div className="filters-form__field">
            <label htmlFor="price-from">От</label>
            <input
              id="price-from"
              name="minPrice"
              type="number"
              min="0"
              placeholder="0"
              value={filters.minPrice}
              onChange={handleChange}
            />
          </div>
          <div className="filters-form__field">
            <label htmlFor="price-to">До</label>
            <input
              id="price-to"
              name="maxPrice"
              type="number"
              min="0"
              placeholder="5000"
              value={filters.maxPrice}
              onChange={handleChange}
            />
          </div>
        </fieldset>
        <div className="filters-form__field">
          <label htmlFor="sort-products">Сортировка</label>
          <select
            id="sort-products"
            name="sortType"
            value={filters.sortType}
            onChange={handleChange}
          >
            <option value="default">По умолчанию</option>
            <option value="price-ascending">Сначала дешевле</option>
            <option value="price-descending">Сначала дороже</option>
            <option value="title-ascending">По названию: А—Я</option>
          </select>
        </div>
      </form>
    </aside>
  );
}

export default CatalogControls;
