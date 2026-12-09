import { Link } from 'react-router-dom';

function ContactsPage() {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Контакты</span>
      </nav>
      <section className="section contact-page">
        <p className="section__eyebrow">ShopProject</p>
        <h1>Контакты</h1>
        <p>Учебный магазин: оставьте заявку, и мы подготовим её локально в интерфейсе.</p>
        <p><a href="mailto:hello@shopproject.example">hello@shopproject.example</a></p>
        <Link className="button button--primary" to="/order">Оставить заявку</Link>
      </section>
    </>
  );
}

export default ContactsPage;
