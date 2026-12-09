import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/productUtils.js';

function ProductCard({
  product,
  onAdd,
  onToggleWishlist,
  isWishlisted = false,
  variant = 'catalog',
}) {
  const featuredClass =
    variant === 'featured'
      ? product.oldPrice
        ? ' product-card--discount'
        : ' product-card--featured'
      : '';
  const badgeLabel =
    variant === 'featured' && product.oldPrice ? '−20% сегодня' : product.badge;

  return (
    <article className={`product-card${featuredClass}`}>
      <img
        className="product-card__visual"
        src={product.image}
        alt={product.imageAlt}
        loading="lazy"
      />
      <button
        className={`product-card__wishlist${isWishlisted ? ' product-card__wishlist--active' : ''}`}
        type="button"
        aria-label={`${isWishlisted ? 'Убрать из' : 'Добавить в'} избранное: ${product.title}`}
        aria-pressed={isWishlisted}
        onClick={() => onToggleWishlist(product.id)}
      >
        {isWishlisted ? '♥' : '♡'}
      </button>
      <span className={`product-card__badge${product.oldPrice ? ' product-card__badge--sale' : ''}`}>
        {badgeLabel}
      </span>
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__meta">
        {product.size} · {product.rating} ★ · {product.availability}
      </p>
      <p className="product-card__price">
        {formatPrice(product.price)}
        {product.oldPrice && (
          <span className="product-card__old-price">{formatPrice(product.oldPrice)}</span>
        )}
      </p>
      <div className="product-card__actions">
        <Link className="button button--secondary" to={`/catalog/${product.id}`}>
          Подробнее
        </Link>
        <button className="button product-card__cart" type="button" onClick={() => onAdd(product.id)}>
          В корзину
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
