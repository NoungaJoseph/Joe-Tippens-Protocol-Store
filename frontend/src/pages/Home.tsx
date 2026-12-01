import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import ProductShelf from '../components/ProductShelf';
import StoreTicker from '../components/StoreTicker';
import SocialShare from '../components/SocialShare';
import TopTrendingSearch from '../components/TopTrendingSearch';
import ProductShowcase from '../components/ProductShowcase';
import FAQ from '../components/FAQ';
import supportPhoto from '../assets/images/order-support.jpg';
import packagingPhoto from '../assets/images/usa-medical-trio.webp';
import shippingPhoto from '../assets/images/shipping-guide.jpg';
import blogPhoto from '../assets/images/blog-bg.jpg';

const listingGuide = [
    { title: 'Check the brand or manufacturer', text: 'Compare the name in the listing with the name printed on the packaging.' },
    { title: 'Compare strength and pack size', text: 'Check the strength and the amount in the pack separately. Similar-looking listings may have different options.' },
    { title: 'Look for prescription requirements', text: 'Open the product details to check whether the listing is marked as requiring a prescription.' },
];

const resources = [
    { title: 'Browse the blog', text: 'Find articles and updates from Pure Protocol.', image: blogPhoto, path: '/blog' },
    { title: 'Shipping and delivery', text: 'Check the shipping policy before placing an order.', image: shippingPhoto, path: '/shipping-policy' },
];
import HeroBanner from '../components/HeroBanner';
import premiumQualityImage from '../assets/DESIGN PHASE/premium quality.png';
import securePaymentsImage from '../assets/DESIGN PHASE/secure payments.png';
import supportImage from '../assets/DESIGN PHASE/247service.png';
import fastDeliveryImage from '../assets/DESIGN PHASE/fast delivery.png';
import useSEO from '../utils/useSEO';

const Home: React.FC = () => {
    useSEO({
        title: 'Pure Protocol | Product Catalog',
        description: 'Browse the Pure Protocol catalog, compare product details, and find shipping, order tracking, and customer support information.',
        canonical: '/',
        keywords: 'Joe Tippens Protocol, Fenbendazole, Ivermectin, PureProtocol, Mebendazole, Cancer Adjunct Protocol, Vitamin B17, Online Pharmacy',
    });

    const featureHighlights = [
        {
            title: 'Premium Quality',
            description: 'Verified and high-efficacy pharmaceutical supplements.',
            image: premiumQualityImage,
            alt: 'Premium quality',
        },
        {
            title: 'Secure Payments',
            description: 'Encrypted transactions via secure payment gateways.',
            image: securePaymentsImage,
            alt: 'Secure payments',
        },
        {
            title: '24/7 Support',
            description: 'Dedicated expert support whenever you need assistance.',
            image: supportImage,
            alt: '24/7 support',
        },
        {
            title: 'Fast Delivery',
            description: 'Express shipping on all protocol orders.',
            image: fastDeliveryImage,
            alt: 'Fast delivery',
        },
    ];

    const mostLoved = MOCK_PRODUCTS.filter((product) =>
        ['120-day-protocol', 'usa-trio', 'iverjohn-3mg', 'iverjohn-6mg', 'covimectin-tablet-12mg', 'fenben-powder', 'mebendazole-500-mg-ivermectin-25mg', 'fenbendazole-tablet'].includes(product.id)
    );

    const featured = MOCK_PRODUCTS.filter((product) =>
        ['fenben-tabs', 'ivermectin-tabs', 'cbd-oil-kids', 'vit-b17-cup', 'ivecop-standard-tablet', 'ivermectin-paste-dewormer', 'ivermectin-tablet', 'covilife-40mg-tablet-ivermectin', 'ivermectin-injection-1'].includes(product.id)
    );

    const newArrivals = MOCK_PRODUCTS.filter((product) =>
        ['iverjohn-3mg', 'iverjohn-6mg', 'covimectin-tablet-12mg', 'ivecop-standard-tablet', 'ozempic-025'].includes(product.id)
    );

    return (
        <div className="flex flex-col bg-white fade-in">
            <HeroBanner />
            <StoreTicker />
            <TopTrendingSearch />

            <ProductShelf title="New Arrivals" products={newArrivals} />
            <section className="bg-[#f6f5ef]">
                <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
                    <img src={packagingPhoto} alt="Product boxes and bottles with the brand, strength, and quantity printed on their labels" loading="lazy" decoding="async" className="aspect-[4/3] w-full bg-white object-contain" />
                    <div>
                        <h2 className="font-serif text-3xl font-bold text-[#123c36] sm:text-4xl">How to read a product listing</h2>
                        <dl className="mt-5 divide-y divide-[#d8ded5]">
                            {listingGuide.map(({ title, text }) => (
                                <div key={title} className="py-3">
                                    <dt className="text-lg font-semibold text-[#123c36]">{title}</dt>
                                    <dd className="mt-1 leading-7 text-slate-700">{text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            <section className="border-y border-[#e3eae4] bg-[#f4f8f4] py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featureHighlights.map((feature) => (
                            <div key={feature.title} className="flex flex-col items-center rounded-2xl border border-[#e3eae4] bg-white p-5 text-center">
                                <img
                                    src={feature.image}
                                    alt={feature.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-20 w-20 object-contain mb-4"
                                />
                                <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <ProductShowcase />

            <ProductShelf title="Popular Collections" products={mostLoved} />
            <ProductShelf title="Featured Products" products={featured} tinted />

            <section className="bg-[#123c36] text-white">
                <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
                    <div className="self-center px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                        <h2 className="font-serif text-3xl font-bold sm:text-4xl">Need help with an order?</h2>
                        <p className="mt-3 max-w-md leading-7 text-teal-50">Here’s what to check from checkout to delivery.</p>
                        <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7 text-teal-50">
                            <li>Review your items and shipping address at checkout.</li>
                            <li>Look for your shipment confirmation.</li>
                            <li>Use your tracking details to follow the delivery.</li>
                        </ol>
                        <div className="mt-6 flex flex-wrap items-center gap-5">
                            <Link to="/contact" className="rounded-xl bg-white px-5 py-3 font-semibold text-[#123c36]">Contact support</Link>
                            <Link to="/track-order" className="font-semibold underline underline-offset-4">Track an order</Link>
                            <Link to="/shipping-policy" className="font-semibold underline underline-offset-4">Shipping policy</Link>
                        </div>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[25rem]">
                        <img src={supportPhoto} alt="" width="1200" height="1200" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#123c36] via-transparent to-transparent lg:bg-gradient-to-r" />
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                <h2 className="mb-6 font-serif text-3xl font-bold text-[#123c36] sm:text-4xl">Guides and resources</h2>
                <div className="grid gap-8 sm:grid-cols-2">
                    {resources.map(({ title, text, image, path }) => (
                        <article key={path}>
                            <Link to={path} className="group block">
                                <img src={image} alt="" loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
                                <h3 className="mt-4 text-xl font-semibold text-[#123c36] group-hover:underline">{title}</h3>
                            </Link>
                            <p className="mt-2 leading-7 text-slate-700">{text}</p>
                        </article>
                    ))}
                </div>
            </section>
            <FAQ />

            <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-100 bg-[linear-gradient(135deg,_#f7fff9_0%,_#ffffff_44%,_#eef7ff_100%)] p-8 shadow-[0_24px_80px_rgba(15,23,42,0.06)] md:p-12">
                    <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
                        <div className="text-center lg:text-left">
                            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-emerald-700">
                                Share PureProtocol
                            </span>
                            <h2 className="mt-5 text-3xl font-black tracking-[-0.04em] text-slate-900 md:text-5xl">
                                Help more people discover trusted wellness products.
                            </h2>
                            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                                Share the store directly to social platforms or copy the link and send it anywhere. Every action below uses a real share destination.
                            </p>
                        </div>

                        <div className="flex justify-center lg:justify-end">
                            <SocialShare
                                url={window.location.origin}
                                title="PureProtocol - Professional Health Solutions"
                                className="max-w-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
