import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';
import { useShop } from '../context/useShop.js';
import { formatPrice } from '../utils/productUtils.js';

function ProductPage() {
  const { productId } = useParams();
  const [requestState, setRequestState] = useState({
    error: '',
    product: null,
    productId: '',
    status: 'loading',
  });
  const { addItem, rememberViewed, wishlistIds, toggleWishlist } = useShop();

  useEffect(() => {
    const controller = new AbortController();

    getProductById(productId, { signal: controller.signal })
      .then((loadedProduct) => {
        if (loadedProduct) rememberViewed(productId);
        setRequestState({
          error: '',
          product: loadedProduct,
          productId,
          status: 'loaded',
        });
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setRequestState({
            error: requestError.message,
            product: null,
            productId,
            status: 'error',
          });
        }
      });

    return () => controller.abort();
  }, [productId, rememberViewed]);

  const isCurrentRequest = requestState.productId === productId;
  const product = isCurrentRequest ? requestState.product : null;
  const error = isCurrentRequest ? requestState.error : '';
  const isLoading = !isCurrentRequest || requestState.status === 'loading';

  if (isLoading) {
    return <p className="filter-empty" role="status">Загружаем товар…</p>;
  }

  if (error) {
    return (
      <div className="filter-empty error-panel" role="alert">
        <p>{error}</p>
        <Link className="button button--secondary" to="/catalog">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <section className="filter-empty">
        <h1>Товар не найден</h1>
        <p>Проверьте ссылку или выберите товар из каталога.</p>
        <Link className="button button--primary" to="/catalog">
          Открыть каталог
        </Link>
      </section>
    );
  }

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">
          <Link to="/catalog">Каталог</Link> / {product.title}
        </span>
      </nav>
      <section className="product-detail" aria-labelledby="product-title">
        <img className="product-detail__image" src={product.image} alt={product.imageAlt} />
        <div>
          <span className="product-card__badge">{product.badge}</span>
          <h1 className="product-detail__title" id="product-title">{product.title}</h1>
          <p className="product-detail__description">{product.description}</p>
          <dl className="product-specs">
            <dt>Материал</dt><dd>{product.material}</dd>
            <dt>Размер</dt><dd>{product.size}</dd>
            <dt>Оценка</dt><dd>{product.rating} из 5 ★</dd>
            <dt>Наличие</dt><dd>{product.availability}</dd>
          </dl>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <div className="product-detail__actions">
            <button className="button button--primary" type="button" onClick={() => addItem(product.id)}>
              В корзину
            </button>
            <button
              className={`button button--secondary wishlist-action${wishlistIds.includes(product.id) ? ' wishlist-action--active' : ''}`}
              type="button"
              aria-pressed={wishlistIds.includes(product.id)}
              onClick={() => toggleWishlist(product.id)}
            >
              {wishlistIds.includes(product.id) ? '♥ В избранном' : '♡ В избранное'}
            </button>
            <Link className="button button--secondary" to="/catalog">
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductPage;
