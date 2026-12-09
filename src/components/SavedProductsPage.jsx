import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi.js';
import { useShop } from '../context/useShop.js';
import ProductCard from './ProductCard.jsx';

const initialRequest = { error: '', key: -1, products: [], status: 'loading' };

function SavedProductsPage({ title, eyebrow, productIds, emptyMessage }) {
  const [reloadKey, setReloadKey] = useState(0);
  const [requestState, setRequestState] = useState(initialRequest);
  const { addItem, wishlistIds, toggleWishlist } = useShop();

  useEffect(() => {
    const controller = new AbortController();
    getProducts({ signal: controller.signal })
      .then((products) => {
        setRequestState({
          error: '',
          key: reloadKey,
          products,
          status: 'loaded',
        });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setRequestState({
            error: error.message,
            key: reloadKey,
            products: [],
            status: 'error',
          });
        }
      });

    return () => controller.abort();
  }, [reloadKey]);

  const isCurrentRequest = requestState.key === reloadKey;
  const isLoading = !isCurrentRequest || requestState.status === 'loading';
  const error = isCurrentRequest ? requestState.error : '';
  const productsById = useMemo(
    () => new Map((isCurrentRequest ? requestState.products : []).map((product) => [product.id, product])),
    [isCurrentRequest, requestState.products],
  );
  const savedProducts = productIds
    .map((productId) => productsById.get(productId))
    .filter(Boolean);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">{title}</span>
      </nav>
      <section className="section saved-products-intro">
        <p className="section__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </section>
      {isLoading && <p className="filter-empty" role="status">Загружаем товары…</p>}
      {error && (
        <div className="filter-empty error-panel" role="alert">
          <p>{error}</p>
          <button
            className="button button--primary"
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Попробовать снова
          </button>
        </div>
      )}
      {!isLoading && !error && savedProducts.length === 0 && (
        <section className="filter-empty saved-products-empty">
          <p>{emptyMessage}</p>
          <Link className="button button--primary" to="/catalog">
            Перейти в каталог
          </Link>
        </section>
      )}
      {!isLoading && !error && savedProducts.length > 0 && (
        <div className="products-grid">
          {savedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addItem}
              onToggleWishlist={toggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default SavedProductsPage;
