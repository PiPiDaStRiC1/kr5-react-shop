import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="filter-empty not-found-page">
      <p className="section__eyebrow">Ошибка 404</p>
      <h1>Такой страницы нет</h1>
      <p>Возможно, адрес изменился. Вернитесь на главную или откройте каталог.</p>
      <div className="filter-actions">
        <Link className="button button--primary" to="/">На главную</Link>
        <Link className="button button--secondary" to="/catalog">В каталог</Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
