import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { hasProductsForCatalogPath } from '../utils/catalogVisibility';
import acneCareImage from '../assets/trendind searchs/ACNE Care.png';
import diabeticCareImage from '../assets/trendind searchs/DAIBETIC.png';
import hivAidsImage from '../assets/trendind searchs/HIVAIDS.png';
import respiratoryImage from '../assets/trendind searchs/RESPIRATORY.png';
import bladderImage from '../assets/trendind searchs/BLADDER.png';
import womenImage from '../assets/trendind searchs/WOMEN.png';
import antiFungalImage from '../assets/trendind searchs/ANTI FUNGAL.png';
import antiBioticImage from '../assets/trendind searchs/ANTI BIOTIC.png';
import ivermectinImage from '../assets/trendind searchs/IVERMECTIN Tablets.png';
import edImage from '../assets/trendind searchs/ERECTILE disfunction.png';
import cardiacImage from '../assets/trendind searchs/CARDIAC CARE.png';
import colonImage from '../assets/trendind searchs/COLON CARE.png';
import antiCancerImage from '../assets/trendind searchs/ANTI CANCER.png';
import antiViralImage from '../assets/trendind searchs/ANTI VIRAL.png';

interface CategoryCard {
  id: string;
  title: string;
  subtitle: string;
  illustration: string;
  href: string;
}

const TopTrendingSearch: React.FC = () => {

  const categories: CategoryCard[] = [
    {
      id: 'acne',
      title: 'ACNE',
      subtitle: 'Care',
      illustration: acneCareImage,
      href: '/all-pills?search=acne',
    },
    {
      id: 'diabetic',
      title: 'DIABETIC',
      subtitle: 'Care',
      illustration: diabeticCareImage,
      href: '/all-pills?search=diabetic',
    },
    {
      id: 'hiv',
      title: 'HIV/AIDS',
      subtitle: 'Care',
      illustration: hivAidsImage,
      href: '/all-pills?category=HIV-AIDS',
    },
    {
      id: 'respiratory',
      title: 'RESPIRATORY',
      subtitle: 'Care',
      illustration: respiratoryImage,
      href: '/all-pills?category=Respiratory',
    },
    {
      id: 'bladder',
      title: 'BLADDER',
      subtitle: 'Prostate',
      illustration: bladderImage,
      href: '/all-pills?search=bladder',
    },
    {
      id: 'women',
      title: 'WOMEN',
      subtitle: 'Health',
      illustration: womenImage,
      href: '/all-pills?search=women',
    },
    {
      id: 'antifungal',
      title: 'ANTI FUNGAL',
      subtitle: 'Medication',
      illustration: antiFungalImage,
      href: '/all-pills?category=Anti%20Fungal',
    },
    {
      id: 'antibiotic',
      title: 'ANTI BIOTIC',
      subtitle: 'Medication',
      illustration: antiBioticImage,
      href: '/all-pills?search=antibiotic',
    },
    {
      id: 'ivermectin',
      title: 'IVERMECTIN',
      subtitle: 'Tablets',
      illustration: ivermectinImage,
      href: '/all-pills?category=Ivermectin',
    },
    {
      id: 'ed',
      title: 'ERECTILE',
      subtitle: 'Dysfunction',
      illustration: edImage,
      href: '/all-pills?category=Erectile%20Dysfunction',
    },
    {
      id: 'cardiac',
      title: 'CARDIAC',
      subtitle: 'Care',
      illustration: cardiacImage,
      href: '/all-pills?category=Cardiac%20Care',
    },
    {
      id: 'colon',
      title: 'COLON',
      subtitle: 'Care',
      illustration: colonImage,
      href: '/all-pills?category=Colon%20Care',
    },
    {
      id: 'cancer',
      title: 'CANCER',
      subtitle: 'Protocol & Care',
      illustration: antiCancerImage,
      href: '/all-pills?category=Cancer',
    },
    {
      id: 'anticancer',
      title: 'ANTI CANCER',
      subtitle: 'Medication',
      illustration: antiCancerImage,
      href: '/all-pills?category=Anti%20Cancer',
    },
    {
      id: 'antiviral',
      title: 'ANTI VIRAL',
      subtitle: 'Medication',
      illustration: antiViralImage,
      href: '/all-pills?category=Anti%20Viral',
    },
  ];
  const visibleCategories = useMemo(
    () => categories.filter((category) => hasProductsForCatalogPath(MOCK_PRODUCTS, category.href)),
    []
  );

  return (
    <section className="w-full bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>

      {/* Section Title */}
      <div className="category-heading mx-auto mb-8 max-w-7xl">
        <div><span className="premium-kicker">A GOOD PLACE TO START</span><h2>Top healthcare picks <span aria-hidden="true">✦</span></h2><p>Browse trusted categories and find your way around the catalog.</p></div>
      </div>

      {/* Categories Grid */}
      <div className="mx-auto mb-12 max-w-7xl">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {visibleCategories.map((category) => {
            return (
              <Link key={category.id} to={category.href} className="block no-underline">
                <div
                  className="category-card relative flex min-h-28 items-start overflow-hidden rounded-xl border border-[#dce8df] bg-[#f5f8f4] p-4 transition-colors hover:border-[#72978a] hover:bg-[#eaf3ec] sm:min-h-32 sm:p-5"
                >
                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="max-w-[11ch] text-sm font-extrabold leading-snug text-[#123c36] sm:text-base">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                      {category.subtitle}
                    </p>
                    <span className="category-card-link">View category <span aria-hidden="true">→</span></span>
                  </div>

                  <img
                    loading="lazy"
                    decoding="async"
                    src={category.illustration}
                    alt={`${category.title} ${category.subtitle}`}
                    className="absolute bottom-0 right-2 h-12 w-12 object-contain opacity-90 sm:right-3 sm:h-16 sm:w-16"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* All Category Button */}
      <div className="text-center">
        <Link to="/all-pills"
            className="inline-block px-8 py-3 rounded-xl font-semibold text-white text-lg transition-all duration-300 hover:brightness-110 active:scale-95"
            style={{ backgroundColor: '#2f5d50' }}
          >
            View all categories
        </Link>
      </div>

    </section>
  );
};

export default TopTrendingSearch;
