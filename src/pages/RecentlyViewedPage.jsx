import SavedProductsPage from '../components/SavedProductsPage.jsx';
import { useShop } from '../context/useShop.js';

function RecentlyViewedPage() {
  const { viewedProductIds } = useShop();

  return (
    <SavedProductsPage
      title="Недавно просмотренные"
      eyebrow="История просмотров"
      productIds={viewedProductIds}
      emptyMessage="Открытые карточки товаров появятся здесь, чтобы к ним было легко вернуться."
    />
  );
}

export default RecentlyViewedPage;
