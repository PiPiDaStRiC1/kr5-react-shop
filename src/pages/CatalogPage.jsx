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
const PRODUCTS_PER_PAGE = 5;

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
  const [currentPage, setCurrentPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const { addItem, wishlistIds, toggleWishlist } = useShop();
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
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / PRODUCTS_PER_PAGE));
  const page = Math.min(currentPage, pageCount);
  const pageProducts = visibleProducts.slice(
    (page - 1) * PRODUCTS_PER_PAGE,
    page * PRODUCTS_PER_PAGE,
  );

  function handleFilterChange(name, value) {
    setFilters((currentFilters) => ({ ...currentFilters, [name]: value }));
    setCurrentPage(1);
  }

  function resetFilters() {
    setFilters(initialFilters);
    setCurrentPage(1);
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
          onReset={resetFilters}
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
              key={page}
              products={pageProducts}
              onAdd={addItem}
              onReset={resetFilters}
              wishlistIds={wishlistIds}
              onToggleWishlist={toggleWishlist}
            />
          )}
          {!isLoading && !error && pageCount > 1 && (
            <nav className="catalog-pagination" aria-label="Страницы каталога">
              <button
                className="button button--secondary"
                type="button"
                onClick={() => setCurrentPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
                aria-label="Предыдущая страница"
              >
                ←
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                <button
                  className={`button catalog-pagination__page${pageNumber === page ? ' catalog-pagination__page--active' : ''}`}
                  key={pageNumber}
                  type="button"
                  onClick={() => setCurrentPage(pageNumber)}
                  aria-current={pageNumber === page ? 'page' : undefined}
                  aria-label={`Страница ${pageNumber}`}
                >
                  {pageNumber}
                </button>
              ))}
              <button
                className="button button--secondary"
                type="button"
                onClick={() => setCurrentPage((current) => Math.min(pageCount, current + 1))}
                disabled={page === pageCount}
                aria-label="Следующая страница"
              >
                →
              </button>
              <span className="catalog-pagination__status">
                Страница {page} из {pageCount}
              </span>
            </nav>
          )}
        </section>
      </section>
    </>
  );
}

export default CatalogPage;
