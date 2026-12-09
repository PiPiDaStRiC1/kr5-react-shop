import SavedProductsPage from '../components/SavedProductsPage.jsx';
import { useShop } from '../context/useShop.js';

function WishlistPage() {
  const { wishlistIds } = useShop();

  return (
    <SavedProductsPage
      title="Избранное"
      eyebrow="Сохранённые товары"
      productIds={wishlistIds}
      emptyMessage="Добавляйте товары в избранное кнопкой с сердцем — и они останутся здесь."
    />
  );
}

export default WishlistPage;
