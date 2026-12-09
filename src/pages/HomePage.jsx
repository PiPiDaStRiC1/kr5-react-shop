import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi.js';
import ProductCard from '../components/ProductCard.jsx';
import { useShop } from '../context/useShop.js';

const featuredOrder = ['focus', 'mayak', 'rhythm'];
const featuredIds = new Set(featuredOrder);
const initialFeaturedRequest = { error: '', key: -1, products: [], status: 'loading' };

function FeaturedProducts() {
  const [reloadKey, setReloadKey] = useState(0);
  const [requestState, setRequestState] = useState(initialFeaturedRequest);
  const { addItem, wishlistIds, toggleWishlist } = useShop();

  useEffect(() => {
    const controller = new AbortController();
    getProducts({ signal: controller.signal })
      .then((products) => {
        setRequestState({
          error: '',
          key: reloadKey,
          products: products
            .filter((product) => featuredIds.has(product.id))
            .toSorted(
              (first, second) =>
                featuredOrder.indexOf(first.id) - featuredOrder.indexOf(second.id),
            ),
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
  const products = isCurrentRequest ? requestState.products : [];

  return (
    <section className="section" id="popular" aria-labelledby="popular-title">
      <div className="section__heading">
        <div>
          <p className="section__eyebrow">Хиты недели</p>
          <h2 id="popular-title">Популярные товары</h2>
        </div>
        <Link to="/catalog">Весь каталог →</Link>
      </div>
      {isLoading && <p className="filter-empty" role="status">Загружаем подборку…</p>}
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
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addItem}
              onToggleWishlist={toggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
              variant="featured"
            />
          ))}
        </div>
      )}
    </section>
  );
}

const reviews = [
  {
    rating: 5,
    text: '«Заказала органайзер для домашнего рабочего места. В карточке были указаны размеры, поэтому он идеально подошел к столу. Заявку подтвердили в тот же день.»',
    author: 'Анна, Москва',
  },
  {
    rating: 5,
    text: '«Понравилась лампа: три режима яркости действительно удобны для учебы вечером. Отдельно спасибо за подробное описание и быстрый ответ менеджера.»',
    author: 'Михаил, Санкт-Петербург',
  },
  {
    rating: 4,
    text: '«Термокружка хорошо держит тепло, крышка не протекает. Поставил четыре звезды только потому, что хотелось бы больше вариантов цвета.»',
    author: 'Ирина, Казань',
  },
  {
    rating: 5,
    text: '«Заказывал рюкзак для ноутбука. Он легкий, отделение подходит для моего 15-дюймового устройства, молнии работают плавно. Покупкой доволен.»',
    author: 'Дмитрий, Екатеринбург',
  },
  {
    rating: 5,
    text: '«Блокнот выглядит аккуратно, бумага плотная, чернила не просвечивают. Удобно, что в каталоге можно сразу отфильтровать товары по цене.»',
    author: 'Ольга, Нижний Новгород',
  },
  {
    rating: 4,
    text: '«Диффузор приехал хорошо упакованным, аромат мягкий и не слишком резкий. Хотелось бы добавить к карточке информацию о примерной площади помещения.»',
    author: 'Елена, Краснодар',
  },
];

function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="section__eyebrow">Умный выбор каждый день</p>
        <h1>Товары, которые делают обычные вещи проще.</h1>
        <p>
          Собрали небольшую коллекцию полезных решений для учебы, дома и работы —
          с понятными характеристиками и честными ценами.
        </p>
        <a className="button" href="#popular">Смотреть подборку</a>
      </section>

      <section className="section" id="advantages">
        <p className="section__eyebrow">Почему мы</p>
        <h2>Покупать проще, когда всё по делу</h2>
        <ul className="advantages-list">
          <li>Понятные характеристики без лишнего текста</li>
          <li>Подборка проверенных учебных товаров</li>
          <li>Быстрая заявка в пару кликов</li>
          <li>Поддержка на каждом этапе выбора</li>
        </ul>
      </section>

      <FeaturedProducts />

      <section className="section" id="faq">
        <p className="section__eyebrow">Есть вопрос?</p>
        <h2>Часто задаваемые вопросы</h2>
        <div className="faq-list">
          <details open>
            <summary>Как оформить заказ?</summary>
            <p>
              Откройте карточку нужного товара и нажмите «Заказать». В форме
              укажите имя и актуальный e-mail, после чего отправьте заявку. Мы
              проверим наличие, уточним детали и свяжемся с вами для подтверждения
              заказа.
            </p>
          </details>
          <details>
            <summary>Какие способы доставки доступны?</summary>
            <p>
              Способ и стоимость доставки согласуются после подтверждения заказа
              с учетом города и состава покупки. Для учебной версии сайта заявка
              демонстрирует первый этап оформления, поэтому реальная доставка
              пока не рассчитывается автоматически.
            </p>
          </details>
          <details>
            <summary>Как можно оплатить заказ?</summary>
            <p>
              После подтверждения заказа менеджер сообщит доступные способы оплаты
              и итоговую сумму. Не переводите деньги до согласования состава
              заказа, наличия товаров и условий получения.
            </p>
          </details>
          <details>
            <summary>Можно ли вернуть или обменять товар?</summary>
            <p>
              Если товар не подошел или пришел с недостатком, свяжитесь с
              поддержкой и укажите номер заявки. Условия возврата и обмена зависят
              от состояния товара и действующих правил магазина; мы подскажем
              дальнейшие шаги.
            </p>
          </details>
          <details>
            <summary>Что делать, если товара нет в наличии?</summary>
            <p>
              Оставьте заявку на похожий товар или напишите нам через страницу
              контактов. Мы уточним ближайшее поступление, предложим аналогичные
              модели и поможем подобрать вариант в нужном бюджете.
            </p>
          </details>
        </div>
      </section>

      <section className="section" id="reviews">
        <p className="section__eyebrow">Нам доверяют</p>
        <h2>Отзывы покупателей</h2>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.author}>
              <p className="review-card__rating" aria-label={`Оценка: ${review.rating} из 5`}>
                <span aria-hidden="true">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </span>
              </p>
              <p className="review-card__text">{review.text}</p>
              <p className="review-card__author">— {review.author}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
