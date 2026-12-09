import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi.js';
import { useShop } from '../context/useShop.js';
import { formatPrice, getProductCountLabel } from '../utils/productUtils.js';

const emptyProducts = [];

function CartPage() {
  const { cartItems, itemCount, setQuantity, removeItem, clearCart } = useShop();
  const [reloadKey, setReloadKey] = useState(0);
  const cartIdsKey = cartItems.map((item) => item.id).join('|');
  const requestKey = `${cartIdsKey}:${reloadKey}`;
  const [requestState, setRequestState] = useState({
    error: '',
    key: '',
    products: [],
    status: 'loading',
  });

  useEffect(() => {
    const controller = new AbortController();
    if (!cartIdsKey) return () => controller.abort();
    getProducts({ signal: controller.signal })
      .then((products) => {
        setRequestState({ error: '', key: requestKey, products, status: 'loaded' });
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setRequestState({
            error: requestError.message,
            key: requestKey,
            products: [],
            status: 'error',
          });
        }
      });

    return () => controller.abort();
  }, [cartIdsKey, reloadKey, requestKey]);

  const isCurrentRequest = requestState.key === requestKey;
  const products = isCurrentRequest ? requestState.products : emptyProducts;
  const error = isCurrentRequest ? requestState.error : '';
  const isLoading = Boolean(cartIdsKey) && (!isCurrentRequest || requestState.status === 'loading');

  const productsById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );
  const total = cartItems.reduce((sum, item) => {
    const product = productsById.get(item.id);
    return product ? sum + product.price * item.quantity : sum;
  }, 0);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Корзина</span>
      </nav>
      <section className="section">
        <p className="section__eyebrow">Ваш выбор</p>
        <h1>Корзина</h1>
        <p className="product-count">
          {itemCount} {getProductCountLabel(itemCount)}
        </p>
      </section>
      {isLoading && <p className="filter-empty" role="status">Загружаем товары корзины…</p>}
      {error && (
        <div className="filter-empty error-panel" role="alert">
          <p>{error}</p>
          <button
            className="button button--secondary"
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Повторить загрузку
          </button>
        </div>
      )}
      {!isLoading && !error && cartItems.length === 0 && (
        <section className="filter-empty">
          <h2>Пока здесь пусто</h2>
          <p>Добавьте товары из каталога — они останутся в корзине после перезагрузки.</p>
          <Link className="button button--primary" to="/catalog">
            Перейти в каталог
          </Link>
        </section>
      )}
      {!isLoading && !error && cartItems.length > 0 && (
        <>
          <div className="cart-items">
            {cartItems.map((item) => {
              const product = productsById.get(item.id);
              if (!product) {
                return (
                  <article className="cart-item cart-item--missing" key={item.id}>
                    <p>Товар больше недоступен в каталоге.</p>
                    <button className="button button--ghost" type="button" onClick={() => removeItem(item.id)}>
                      Удалить
                    </button>
                  </article>
                );
              }

              return (
                <article className="cart-item" key={product.id}>
                  <img className="cart-item__image" src={product.image} alt={product.imageAlt} />
                  <div className="cart-item__details">
                    <h2 className="cart-item__title">
                      <Link to={`/catalog/${product.id}`}>{product.title}</Link>
                    </h2>
                    <p className="product-card__price">{formatPrice(product.price)}</p>
                  </div>
                  <div className="cart-item__controls">
                    <button
                      className="button button--ghost quantity-button"
                      type="button"
                      aria-label={`Уменьшить количество: ${product.title}`}
                      disabled={item.quantity <= 1}
                      onClick={() => setQuantity(product.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="cart-item__quantity" aria-live="polite">{item.quantity}</span>
                    <button
                      className="button button--ghost quantity-button"
                      type="button"
                      aria-label={`Увеличить количество: ${product.title}`}
                      onClick={() => setQuantity(product.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <p className="cart-item__subtotal">
                      {formatPrice(product.price * item.quantity)}
                    </p>
                    <button className="button button--ghost" type="button" onClick={() => removeItem(product.id)}>
                      Удалить
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <section className="cart-summary" aria-label="Итого">
            <p className="cart-summary__total">Итого: <strong>{formatPrice(total)}</strong></p>
            <div className="filter-actions">
              <button className="button button--ghost" type="button" onClick={clearCart}>
                Очистить корзину
              </button>
              <Link className="button button--primary" to="/order">
                Оформить заявку
              </Link>
            </div>
          </section>
        </>
      )}
    </>
  );
}

export default CartPage;
