import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import { getProducts } from '../api/productsApi.js';
import { useShop } from '../context/useShop.js';
import { getProductCountLabel, getVisibleProducts } from '../utils/productUtils.js';

const categories = [
  { id: 'popular', label: 'Популярные' },
  { id: 'new', label: 'Новинки' },
  { id: 'home', label: 'Для дома' },
];
const emptyProducts = [];

const initialFilters = {
  searchQuery: '',
  selectedCategory: 'all',
  sortType: 'default',
  minPrice: '',
  maxPrice: '',
};

const initialRequestState = {
  products: [],
  error: '',
  key: -1,
  status: 'loading',
};

function CatalogPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [reloadKey, setReloadKey] = useState(0);
  const { addItem } = useShop();
  const [requestState, setRequestState] = useState(initialRequestState);

  useEffect(() => {
    const controller = new AbortController();

    getProducts({ signal: controller.signal })
      .then((loadedProducts) => {
        setRequestState({
          products: loadedProducts,
          error: '',
          key: reloadKey,
          status: 'loaded',
        });
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setRequestState({
            products: [],
            error: requestError.message,
            key: reloadKey,
            status: 'error',
          });
        }
      });

    return () => controller.abort();
  }, [reloadKey]);

  const isCurrentRequest = requestState.key === reloadKey;
  const products = isCurrentRequest ? requestState.products : emptyProducts;
  const error = isCurrentRequest ? requestState.error : '';
  const isLoading = !isCurrentRequest || requestState.status === 'loading';
  const visibleProducts = useMemo(
    () => getVisibleProducts(products, filters),
    [filters, products],
  );

  function handleFilterChange(name, value) {
    setFilters((currentFilters) => ({ ...currentFilters, [name]: value }));
  }

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Каталог</span>
      </nav>
      <section className="section catalog-intro">
        <p className="section__eyebrow">Коллекция ShopProject</p>
        <h1>Каталог товаров</h1>
        <p>
          Найдите товар по названию, назначению или цене. Каждая карточка содержит
          характеристики, наличие и оценку покупателей.
        </p>
      </section>
      <section className="catalog-layout">
        <CatalogControls
          filters={filters}
          categories={categories}
          onFilterChange={handleFilterChange}
          onReset={() => setFilters(initialFilters)}
        />
        <section className="catalog-products" aria-labelledby="catalog-results-title">
          <div className="section__heading">
            <h2 id="catalog-results-title">Список товаров</h2>
            {!isLoading && !error && (
              <p className="product-count" role="status" aria-live="polite">
                Найдено: {visibleProducts.length} {getProductCountLabel(visibleProducts.length)}
              </p>
            )}
          </div>
          {isLoading && <p className="filter-empty" role="status">Загружаем каталог…</p>}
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
          {!isLoading && !error && (
            <ProductList
              products={visibleProducts}
              onAdd={addItem}
              onReset={() => setFilters(initialFilters)}
            />
          )}
        </section>
      </section>
    </>
  );
}

export default CatalogPage;
