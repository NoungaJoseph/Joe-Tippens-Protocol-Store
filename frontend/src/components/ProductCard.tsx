import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);
  const productPath = `/product/${product.id}`;
  const sampleSeed = product.id.split('').reduce((seed, character) => ((seed * 31) + character.charCodeAt(0)) >>> 0, 7);
  const sampleRating = sampleSeed % 2 === 0 ? 5 : 3;
  const sampleReviewCount = 20 + (sampleSeed % 81);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect width=%22200%22 height=%22200%22 fill=%22%23f5f5f5%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2214%22 fill=%22%23999%22%3EImage Not Available%3C/text%3E%3C/svg%3E';

  return (
    <div className="store-product-card flex h-full min-w-0 flex-col">
      <Link
        to={productPath}
        className="store-product-image group mb-3 flex-shrink-0 sm:mb-4"
      >
        <div className="flex aspect-square items-center justify-center overflow-hidden bg-white p-2 sm:p-4">
          <img
            src={imageError ? fallbackImage : product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="flex-grow flex flex-col">
        <Link
          to={productPath}
          className="mb-2 flex min-h-[2.8rem] items-start text-sm font-semibold leading-snug text-[#123c36] hover:underline sm:min-h-[3rem] sm:text-lg"
        >
          {product.name}
        </Link>

        {product.brand && (
          <p className="mb-2 text-center text-xs font-medium text-gray-500 sm:mb-3 sm:text-left sm:text-sm">
            {product.brand}
          </p>
        )}

        <div className="product-rating" aria-label={`Rating: ${sampleRating} out of 5 from ${sampleReviewCount} reviews`}>
          <span className="product-rating-stars" aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} strokeWidth={1.5} fill={index < sampleRating ? 'currentColor' : 'none'} />)}
          </span>
          <span className="product-rating-value">{sampleRating}.0</span>
          <span className="product-rating-count">({sampleReviewCount})</span>
        </div>

        <div className="mb-3 sm:mb-6 mt-auto">
          <div className="flex items-center justify-center gap-2 sm:justify-start sm:gap-3">
            <span className="text-2xl font-black text-[#165c56] sm:text-3xl">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>

        {product.prescription ? (
          <Link to={productPath} className="store-product-action flex min-h-11 items-center justify-center rounded-xl border border-[#2b7f79] px-2 text-center text-sm font-semibold text-[#165c56] hover:bg-[#edf5f1]">
            Prescription details
          </Link>
        ) : <button
          onClick={handleAddToCart}
          className="store-product-action flex w-full items-center justify-center gap-2 rounded-xl border border-[#2b7f79] bg-white px-2 py-2 text-base font-bold text-[#165c56] transition-colors duration-150 hover:bg-[#165c56] hover:text-white active:bg-[#114945] sm:px-4 sm:py-3 sm:text-lg"
        >
          <ShoppingCart size={14} strokeWidth={2.5} />
          Add to Cart
        </button>}
      </div>
    </div>
  );
};

export default ProductCard;
