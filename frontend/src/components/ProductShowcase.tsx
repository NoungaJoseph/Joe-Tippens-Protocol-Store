import { MOCK_PRODUCTS } from '../constants';
import type { Product } from '../types';
import ProductShelf from './ProductShelf';

const trendingIds = ['120-day-protocol', 'usa-trio', 'fenben-powder', 'iverheal', 'ivermectin-paste'];
const trendingProducts = trendingIds
  .map((id) => MOCK_PRODUCTS.find((product) => product.id === id))
  .filter((product): product is Product => Boolean(product));

export default function ProductShowcase() {
  return <ProductShelf title="Trending Now" products={trendingProducts} tinted />;
}
