import { ArrowRight, ClipboardList, MessageCircle, PackageSearch } from 'lucide-react';
import { Link } from 'react-router-dom';
import packagingPhoto from '../assets/images/usa-medical-trio.webp';
import deliveryPhoto from '../assets/images/shipping-guide.jpg';
import useSEO from '../utils/useSEO';

const standards = [
    { icon: ClipboardList, title: 'Product details you can compare', text: 'Use the product page to check the brand, pack options, price, and whether the listing is marked as requiring a prescription.' },
    { icon: PackageSearch, title: 'Shipping information before you order', text: 'Read the shipping policy before checkout and use the tracking page when you need an update.' },
    { icon: MessageCircle, title: 'A clear way to get help', text: 'Contact support if you have a question about a listing, an order, or the next step.' },
];

export default function About() {
    useSEO({
        title: 'About us | Pure Protocol',
        description: 'Read the Pure Protocol story, from our roots in 1987 to how we organize product details, shipping information, and order support today.',
        canonical: '/about',
        jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About Pure Protocol',
            url: 'https://pureprotocols.com/about',
            about: { '@id': 'https://pureprotocols.com/#organization' },
        },
    });

    return (
        <div className="bg-white text-slate-700">
            <section className="bg-[#edf5f1] text-[#123c36]">
                <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
                    <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">About Pure Protocol</h1>
                    <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
                        Our story traces back to 1987. A concern for people’s health and well-being has guided what we’ve worked toward since then.
                    </p>
                    <Link to="/all-pills" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#165c56] px-5 py-3 font-semibold text-white hover:bg-[#123c36]">
                        Browse the catalog <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>
            </section>

            <section aria-labelledby="our-story" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
                <div className="max-w-3xl">
                    <h2 id="our-story" className="font-serif text-3xl font-bold text-[#123c36] sm:text-5xl">Our story</h2>
                    <div className="mt-8 space-y-8 text-lg leading-8">
                        <div>
                            <h3 className="font-serif text-2xl font-bold text-[#123c36]">Where it began in 1987</h3>
                            <p className="mt-3">We trace our beginnings to 1987 and a goal that still guides us today: to support people’s health and well-being. The question behind that goal was a practical one. How can we make it easier for people to find the information they need when they’re trying to make a decision for themselves or someone they care about?</p>
                            <p className="mt-4">That question stayed with us as Pure Protocol took shape. It still informs how we think about the store, from what goes on a product page to how someone gets help after placing an order.</p>
                        </div>
                        <div className="border-t border-[#d8e5dc] pt-8">
                            <h3 className="font-serif text-2xl font-bold text-[#123c36]">The problems that shaped the store</h3>
                            <p className="mt-3">One challenge was making similar products easier to tell apart. Two packages may look alike while their strength, pack size, or purchase requirements differ. A name and a photo can only tell part of the story. People need enough detail to compare their options and know what to ask about before they order.</p>
                            <p className="mt-4">Another challenge was making sure people knew where to turn after checkout. Questions about delivery or tracking can come up days later. We brought the shipping policy, order tracking, and support links into the same storefront so customers have a clear place to start.</p>
                        </div>
                        <div className="border-t border-[#d8e5dc] pt-8">
                            <h3 className="font-serif text-2xl font-bold text-[#123c36]">How we carry that work forward</h3>
                            <p className="mt-3">Today, Pure Protocol organizes products into categories and gives each listing room for the details that help people compare it with others. The homepage includes a short guide to reading product listings, and the contact page gives customers a way to ask about a particular item or order.</p>
                            <p className="mt-4">We judge the storefront by how easily someone can answer three questions: What am I looking at? What should I check before ordering? Where can I get help? Those are the questions we want every part of Pure Protocol to answer clearly.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#f6f5ef]">
                <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-20">
                    <img src={packagingPhoto} alt="Catalog products with manufacturer names and quantities printed on the packaging" width="1000" height="1000" loading="lazy" decoding="async" className="aspect-[4/3] w-full bg-white object-contain" />
                    <div>
                        <h2 className="font-serif text-3xl font-bold text-[#123c36] sm:text-4xl">The brands in our catalog</h2>
                        <p className="mt-5 text-lg leading-8">The catalog includes products labeled by brands such as USA Medical and 365 by Whole Foods Market. We show brand information on listings so customers can compare it with the product packaging.</p>
                        <p className="mt-4 text-lg leading-8">If you have a question about the manufacturer or source of a specific item, contact us with the product name or listing link.</p>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
                <h2 className="font-serif text-3xl font-bold text-[#123c36] sm:text-4xl">What we focus on for U.S. customers</h2>
                <ul className="mt-8 grid gap-8 md:grid-cols-3">
                    {standards.map(({ icon: Icon, title, text }) => (
                        <li key={title} className="border-t border-[#cdded4] pt-5">
                            <Icon size={32} strokeWidth={1.5} aria-hidden="true" className="mb-4 text-[#165c56]" />
                            <h3 className="text-xl font-semibold text-[#123c36]">{title}</h3>
                            <p className="mt-2 leading-7">{text}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="grid bg-[#edf5f1] lg:grid-cols-2">
                <img src={deliveryPhoto} alt="Delivery worker with parcels beside a van" width="1200" height="800" loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover lg:aspect-auto lg:h-full" />
                <div className="max-w-[40rem] self-center px-5 py-12 sm:px-8 lg:px-14">
                    <h2 className="font-serif text-3xl font-bold text-[#123c36] sm:text-4xl">Questions about your order?</h2>
                    <p className="mt-4 text-lg leading-8">Check the shipping policy for delivery information or contact support about a specific order.</p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                        <Link to="/contact" className="rounded-lg bg-[#165c56] px-5 py-3 font-semibold text-white hover:bg-[#123c36]">Contact support</Link>
                        <Link to="/shipping-policy" className="font-semibold text-[#165c56] underline underline-offset-4">Shipping policy</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
