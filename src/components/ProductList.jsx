import ProductCard from './ProductCard.jsx';

function ProductList({ products, onAdd, onReset }) {
  if (products.length === 0) {
    return (
      <div className="filter-empty" role="status">
        <p>По выбранным параметрам ничего не найдено. Измените запрос или сбросьте фильтры.</p>
        <button className="button button--secondary" type="button" onClick={onReset}>
          Сбросить фильтры
        </button>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}

export default ProductList;
