import { NavLink } from 'react-router-dom';
import { useShop } from '../context/useShop.js';
import { getProductCountLabel } from '../utils/productUtils.js';

const navigationItems = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/contacts', label: 'Контакты' },
  { to: '/order', label: 'Заявка' },
  { to: '/#faq', label: 'FAQ' },
  { to: '/#reviews', label: 'Отзывы' },
];

function Header() {
  const { itemCount } = useShop();

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к основному содержимому
      </a>
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink className="site-header__logo" to="/" aria-label="ShopProject — главная">
            ShopProject
          </NavLink>
          <nav className="site-nav" aria-label="Основная навигация">
            <ul className="site-nav__list">
              {navigationItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    className={({ isActive }) =>
                      `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
                    }
                    to={item.to}
                    end={item.end}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink
                  className={({ isActive }) =>
                    `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
                  }
                  to="/cart"
                  aria-label={`Корзина: ${itemCount} ${getProductCountLabel(itemCount)}`}
                >
                  Корзина <span className="cart-count">{itemCount}</span>
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
