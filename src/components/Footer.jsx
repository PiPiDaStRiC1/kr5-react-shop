import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <p>© 2026 ShopProject · Учебный frontend-проект</p>
      <p>
        <Link to="/contacts">Контакты и обратная связь</Link>
      </p>
    </footer>
  );
}

export default Footer;
