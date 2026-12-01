import usaMedical from '../assets/images/brand-usa-medical.svg';
import wholeFoods365 from '../assets/images/brand-365.png';
import apricotPower from '../assets/images/brand-apricot.png';

const brands = [
  { name: 'USA Medical', logo: usaMedical },
  { name: '365 by Whole Foods Market', logo: wholeFoods365 },
  { name: 'Apricot Power', logo: apricotPower },
];

const renderLogos = (decorative = false) => brands.map(({ name, logo }) => (
  <li key={name} className="flex shrink-0 items-center justify-center px-6 py-4 sm:px-10">
    <img src={logo} alt={decorative ? '' : name} className="h-14 w-32 object-contain sm:h-16 sm:w-40" />
  </li>
));

export default function StoreTicker() {
  return (
    <section aria-label="Brands in the catalog" className="bg-white text-[#123c36]">
      <div className="relative">
        <div className="store-ticker w-full min-w-0 overflow-hidden">
          <div className="store-ticker-track flex w-max">
            <ul className="store-ticker-list flex min-w-[100vw] items-center justify-around">
              {renderLogos()}
            </ul>
            <ul aria-hidden="true" className="store-ticker-copy flex min-w-[100vw] items-center justify-around">
              {renderLogos(true)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
