import { NavLink } from 'react-router-dom';
import { useShop } from '../context/useShop.js';
import { useTheme } from '../context/useTheme.js';
import { getProductCountLabel } from '../utils/productUtils.js';

const navigationItems = [
    { to: "/", label: "Главная", end: true },
    { to: "/catalog", label: "Каталог" },
    { to: "/contacts", label: "Контакты" },
];

function Header() {
  const { itemCount, wishlistIds, viewedProductIds } = useShop();
  const { theme, toggleTheme } = useTheme();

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
                  to="/wishlist"
                  aria-label={`Избранное: ${wishlistIds.length} ${getProductCountLabel(wishlistIds.length)}`}
                >
                  Избранное <span className="cart-count">{wishlistIds.length}</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
                  }
                  to="/recently-viewed"
                  aria-label={`Недавно просмотрено: ${viewedProductIds.length} ${getProductCountLabel(viewedProductIds.length)}`}
                >
                  Просмотренные <span className="cart-count">{viewedProductIds.length}</span>
                </NavLink>
              </li>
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
              <li>
                <button
                  className="theme-toggle"
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Включить ${theme === 'light' ? 'тёмную' : 'светлую'} тему`}
                  title={`Включить ${theme === 'light' ? 'тёмную' : 'светлую'} тему`}
                >
                  <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
                  <span className="theme-toggle__label">
                    {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
                  </span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
