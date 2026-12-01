import { MOCK_PRODUCTS } from '../constants';
import ProductShelf from './ProductShelf';

const trendingIds = ['usa-trio', 'fenben-powder', 'iverheal', 'ivermectin-paste'];
const trendingProducts = MOCK_PRODUCTS.filter((product) => trendingIds.includes(product.id));

export default function ProductShowcase() {
  return <ProductShelf title="Trending Now" products={trendingProducts} tinted />;
}
