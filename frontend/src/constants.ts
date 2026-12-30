import { Product, Review } from './types';
import { IVERMECTIN_COLLECTION_PRODUCTS } from './ivermectinCollection';
import { ED_COLLECTION_PRODUCTS } from './edCollection';
import { HIV_COLLECTION_PRODUCTS } from './hivCollection';
import { COLON_CARE_COLLECTION_PRODUCTS } from './colonCareCollection';
import { ANTI_FUNGAL_COLLECTION_PRODUCTS } from './antiFungalCollection';
import { CARDIAC_COLLECTION_PRODUCTS } from './cardiacCollection';
import { ANTI_CANCER_COLLECTION_PRODUCTS } from './antiCancerCollection';

// Import Images
import onco1 from './assets/images/onco-adjunct-pathway-1.webp';
import onco2 from './assets/images/onco-adjunct-pathway-2.webp';
import onco3 from './assets/images/onco-adjunct-pathway-3.webp';
import onco4 from './assets/images/onco-adjunct-pathway-4.webp';
import onco5 from './assets/images/onco-adjunct-pathway-5.webp';

// Protocol Images
import proto1 from './assets/products/protocol/1.webp';
import proto2 from './assets/products/protocol/2.jpeg';
import proto3 from './assets/products/protocol/3.avif';
import proto4 from './assets/products/protocol/4.jpg';
import proto5 from './assets/products/protocol/5.jpeg';
import proto6 from './assets/products/protocol/6.jpeg';
import proto7 from './assets/products/protocol/7.webp';
import proto8 from './assets/products/protocol/8.jpeg';
import proto9 from './assets/products/protocol/9.webp';
import proto10 from './assets/products/protocol/10.webp';
import proto11 from './assets/products/protocol/11.webp';
import proto12 from './assets/products/protocol/12.jpg';
import proto13 from './assets/products/protocol/13.jpeg';

import vitB50 from './assets/images/vitamin-b50.jpg';
import vitB17Caps from './assets/images/vitamin-b17-caps.jpg';
import cbdOil from './assets/images/cbd-oil.webp';
import cisplatin from './assets/images/cisplatin-injection.jpg';
import doxorex from './assets/images/doxorex-50.jpg';
import fenbenPowder from './assets/images/fenbendazole-powder.jpg';
import fenbenTabs from './assets/images/fenbendazole-tablets.jpg';
import gemcitabine from './assets/images/gemcitabine.webp';
import imatinib from './assets/images/imatinib.jpg';
import iverheal from './assets/images/iverheal-6.jpg';
import ivermectinPaste from './assets/images/ivermectin-paste.jpg';
import ivermectinTabs from './assets/images/ivermectin-12.avif';
import livingoodB from './assets/images/livingood-b-complex.jpg';
import mebendazole from './assets/images/mebendazole.jpeg';
import milkThistle from './assets/images/milk-thistle.jpeg';
import multiLongevity from './assets/images/multivitamin-longevity.jpg';
import ozempic025 from './assets/images/ozempic-025.png';
import ozempic05 from './assets/images/ozempic-05.jpg';
import ozempic1 from './assets/images/ozempic-1.jpg';
import paclitaxel from './assets/images/paclitaxel.jpg';
import prohealthNad from './assets/images/prohealth-nad.jpg';
import rituximab from './assets/images/rituximab.jpeg';
import rybelsus14 from './assets/images/rybelsus-14.png';
import rybelsus3 from './assets/images/rybelsus-3.webp';
import rybelsus7 from './assets/images/rybelsus-7.bmp';
import safeguardPaste from './assets/images/safeguard-paste.jpg';
import tamoxifen from './assets/images/tamoxifen.jpg';
import trastuzumab from './assets/images/trastuzumab.jpeg';
import usaTrio from './assets/images/usa-medical-trio.webp';
import vitBComplex from './assets/images/usa-medical-b-complex.jpg';
import vitB17Cup from './assets/images/vitamin-b17-cup.jpg';
import abPhyllineImg from './assets/products/ab-phylline-acebrophylline.avif';
import alaspanImage from './assets/products/alaspan-loratadine-10mg.jpg';
import allegra180Image from './assets/products/allegra-180mg-fexofenadine.jpg';
import allegra120Image from './assets/products/allegra-180mg-gallery-2.jpg';
import allegra30Image from './assets/products/allegra-180mg-gallery-3.jpg';
import allegraNasalImage from './assets/products/allegra-nasal-duo-spray.png';

// Blog Images (Local)
import blogJoe from './assets/images/blog/blog-joe.png';
import blogFenben from './assets/images/blog/blog-fenben.png';
import blogCbd from './assets/images/blog/blog-cbd.png';
import blogB17 from './assets/images/blog/blog-b17.png';
import blog5 from './assets/images/blog/blog-5.jpg';
import blog6 from './assets/images/blog/blog-6.jpg';
import blog7 from './assets/images/blog/blog-7.jpg';
import blog8 from './assets/images/blog/blog-8.jpg';
import blog9 from './assets/images/blog/blog-9.jpg';
import blog10 from './assets/images/blog/blog-10.jpg';
import blog11 from './assets/images/blog/blog-11.jpg';
import blog12 from './assets/images/blog/blog-12.jpg';
import blog13 from './assets/images/blog/blog-13.jpg';
import blog14 from './assets/images/blog/blog-14.jpg';
import blog15 from './assets/images/blog/blog-15.jpg';

// Helper to generate random reviews
const generateReviews = (productId: string, requestedCount: number): Review[] => {
  let count = requestedCount;
  if (count < 4) count = Math.floor(Math.random() * 5) + 4; // 4 to 8
  if (count > 15) count = Math.floor(Math.random() * 5) + 11; // 11 to 15

  const names = ["Sarah M.", "John D.", "Michael R.", "Emily K.", "Robert B.", "Jessica T.", "David W.", "Jennifer L.", "William H.", "Elizabeth S."];
  const sentiments = [
    "Absolutely amazing product. It changed my life!",
    "Very effective and fast shipping. Highly recommend.",
    "Good quality, standard packaging. Will order again.",
    "Helped me a lot with my protocol. Thank you!",
    "Genuine product, verified by my doctor.",
    "Great customer service, they helped me with dosage.",
    "Fast delivery and discreet packaging.",
    "Starting to feel the difference after 2 weeks.",
    "Exactly what I was looking for.",
    "Best price I found online for this quality."
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: `rev-${productId}-${i}`,
    author: names[i % names.length],
    date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toLocaleDateString(),
    rating: 5, // Force high rating as per user request (mostly 5 stars)
    content: sentiments[i % sentiments.length]
  }));
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "onco-adjunct",
    name: "Onco-Adjunct Pathway",
    brand: "Onco-Adjunct",
    price: 250.00,
    oldPrice: 300.00,
    prescription: false,
    image: onco1,
    images: [onco1, onco2, onco3, onco4, onco5],
    description: "Onco-Adjunct Pathway are a series of supplements designed to support cancer treatment and overall health.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 4,
    reviewsData: generateReviews("onco-adjunct", 4)
  },
  {
    id: "120-day-protocol",
    name: "120 Days Cancer Protocol",
    brand: "In Stock",
    price: 750.00,
    prescription: false,
    image: proto1,
    images: [proto1, proto2, proto3, proto4, proto5, proto6, proto7, proto8, proto9, proto10, proto11, proto12, proto13],
    description: "1. •Here’s a general overview of the updated Joe Tippens Protocol and the typical dosages for each supplement:\n\n. Fenbendazole\n- Typical dosage: 444mg per day.\n\n. Ivermectin\n- Typical dosage: 12mg to 15mg per day.\n\n. Vitamin B17 (Amygdalin)\n- Typical dosage: 100mg to 500mg per day, taken orally.\n\n. Vitamin E\n- Typical dosage: 400 IU to 800 IU per day.\n\n. Milk Thistle/TUDCA\n- Typical dosage: 150mg to 300mg of Milk Thistle extract per day, and 500mg to 1000mg of TUDCA per day.\n\n. FECO (Full Extract Cannabis Oil)\n- Typical dosage: varies widely depending on the individual and the specific product; start with a low dose (e.g., 1/4 teaspoon) and gradually increase as needed.\n\n. Turkey Tail Mushroom\n- Typical dosage: 500mg to 2000mg per day of the dried mushroom or extract.\n\n. Onco Adjunct Pathways (OAPs)\n\nOnco Adjunct Pathway 1 (OAP1)\n- Typical dosage: 2-3 capsules per day.\n\nOnco Adjunct Pathway 2 (OAP2)\n- Typical dosage: 2-3 capsules per day.\n\nOnco Adjunct Pathway 3 (OAP3)\n- Typical dosage: 2-3 capsules per day.\n\nOnco Adjunct Pathway 4 (OAP4)\n- Typical dosage: 2-3 capsules per day.",
    category: 'Protocols',
    categories: ['Cancer', 'Anti Cancer', 'Anti Viral'],
    rating: 5.0,
    reviews: 12,
    reviewsData: generateReviews("120-day-protocol", 12)
  },
  {
    id: "ab-phylline-acebrophylline",
    name: "AB PHYLLINE (ACEBROPHYLLINE)",
    brand: "Pure Protocol",
    price: 100.00,
    prescription: false,
    image: abPhyllineImg,
    images: [abPhyllineImg],
    description: "AB Phylline is an effective bronchodilator used to treat asthma and other respiratory conditions. It contains Acebrophylline, a potent bronchodilator that helps open airways and reduce inflammation. AB Phylline also helps reduce coughing, chest tightness, and wheezing. This medication is easy to take and comes in an affordable, convenient form. Buy AB Phylline now from our online store for fast delivery in the USA.",
    category: 'Respiratory',
    categories: ['Respiratory', 'Asthma'],
    rating: 5.0,
    reviews: 0,
    reviewsData: []
  },
  {
    id: "alaspan-loratadine-10mg",
    name: "Alaspan 10 mg (Loratadine)",
    brand: "Alaspan",
    price: 35.00,
    prescription: true,
    image: alaspanImage,
    images: [alaspanImage],
    description: "Alaspan contains loratadine 10 mg, an antihistamine used to relieve symptoms of allergic rhinitis and hives. The package shown contains 2 × 5 × 10 tablets. Use only as directed by the product label or a qualified healthcare professional. Check the packaging and local prescription requirements before use.",
    category: 'Respiratory',
    categories: ['Respiratory'],
    rating: 5.0,
    reviews: 0,
    reviewsData: []
  },
  {
    id: "allegra-180mg-fexofenadine",
    name: "Allegra (Fexofenadine)",
    brand: "Allegra",
    price: 42.00,
    prescription: true,
    image: allegra180Image,
    images: [allegra180Image, allegra120Image, allegra30Image],
    description: "Allegra contains fexofenadine hydrochloride, an antihistamine used to relieve symptoms associated with allergies. The product gallery shows 30 mg, 120 mg, and 180 mg tablet pack options, each pictured as a 10-tablet pack. Select the strength shown on the packaging and follow the product label or advice from a qualified healthcare professional. Check local prescription requirements.",
    options: [{ label: 'Strength', choices: [
      { text: '180 mg', image: allegra180Image },
      { text: '120 mg', image: allegra120Image },
      { text: '30 mg', image: allegra30Image },
    ] }],
    category: 'Respiratory',
    categories: ['Respiratory', 'Allergy'],
    rating: 5.0,
    reviews: 0,
    reviewsData: []
  },
  {
    id: "allegra-nasal-duo-spray",
    name: "Allegra Nasal Duo Spray (Fluticasone / Azelastine)",
    brand: "Allegra",
    price: 32.00,
    prescription: true,
    image: allegraNasalImage,
    images: [allegraNasalImage],
    description: "Allegra Nasal Duo is a combination nasal spray containing fluticasone and azelastine. The supplied image shows a 7 g bottle labeled for 70 metered doses. Use according to the product instructions and a healthcare professional’s guidance. Check local prescription requirements.",
    category: 'Respiratory',
    categories: ['Respiratory', 'Allergy'],
    rating: 5.0,
    reviews: 0,
    reviewsData: []
  },
  {
    id: "vit-b50",
    name: "365 by Whole Foods Market, Vitamin B50 Complex, 90 Veg Capsules",
    brand: "365 by Whole Foods",
    price: 100.00,
    prescription: false,
    image: vitB50,
    description: "Vitamin B50 Complex supplement.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 3,
    reviewsData: generateReviews("vit-b50", 3)
  },
  {
    id: "vit-b17-caps",
    name: "Asterveda Vitamin B17 Amygdalin 99.5% Apricot Extract Organic Natural - 60 Capsules",
    brand: "Asterveda",
    price: 200.00,
    prescription: false,
    image: vitB17Caps,
    description: "High purity Vitamin B17 capsules.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 5,
    reviewsData: generateReviews("vit-b17-caps", 5)
  },
  {
    id: "cbd-oil-kids",
    name: "CBD Oil",
    brand: "USA Medical",
    price: 75.00,
    prescription: false,
    image: cbdOil,
    description: "This 500 mg CBD Oil is a gentle introduction to the power of CBD. Calm your mind, relax your body, deepen your sleep, and support your mental health.",
    category: 'CBD',
    rating: 5.0,
    reviews: 8,
    options: [
      {
        label: "Strength",
        choices: [
          { text: "500mg (30ml/microdose)", price: 75.00 },
          { text: "800mg (average strength)", price: 120.00 },
          { text: "1000mg (30ml/low strength)", price: 150.00 },
          { text: "3000mg (30ml/full strength)", price: 300.00 },
          { text: "8000mg full spectrum", price: 500.00 }
        ]
      }
    ],
    reviewsData: generateReviews("cbd-oil-kids", 8)
  },
  {
    id: "cisplatin",
    name: "Cisplatin Injection",
    brand: "Generic",
    price: 200.00,
    prescription: true,
    image: cisplatin,
    description: "Cisplatin 50mg Injection is a medicine that is used for the treatment of Cancer Of Ovary, Testis Cancer, Head And Neck Cancer, Bladder Cancer, Cervical Cancer, Lung Cancer. Works by inhibiting the growth of cancerous cells.",
    category: 'Injections',
    rating: 5.0,
    reviews: 3,
    reviewsData: generateReviews("cisplatin", 3)
  },
  {
    id: "doxorex",
    name: "DOXOREX50 - DOXORUBICIN-HYDROCHLORIDE",
    brand: "Doxorex",
    price: 200.00,
    prescription: true,
    image: doxorex,
    description: "Doxorubicin Hydrochloride injection.",
    category: 'Injections',
    rating: 5.0,
    reviews: 4,
    reviewsData: generateReviews("doxorex", 4)
  },
  {
    id: "fenben-powder",
    name: "Fenbendazole 100g Powder",
    brand: "Fenben Lab",
    price: 113.00,
    prescription: false,
    image: fenbenPowder,
    description: "Pure powder form.",
    category: 'Anti-Parasites',
    rating: 5.0,
    reviews: 20,
    options: [
      {
        label: "Size",
        choices: [
          { text: "100g", price: 113.00 },
          { text: "250g", price: 227.00 }
        ]
      }
    ],
    reviewsData: generateReviews("fenben-powder", 20)
  },
  {
    id: "fenben-tabs",
    name: "Fenbendazole Tablets",
    brand: "Fenben Lab",
    price: 120.00,
    prescription: false,
    image: fenbenTabs,
    description: "Purity >99%, by Fenben Lab, Certified Third-Party Laboratory Tested, Analysis Report Included, 90 capsules.",
    category: 'Anti-Parasites',
    rating: 5.0,
    reviews: 35,
    options: [
      {
        label: "Strength",
        choices: [
          { text: "222mg", price: 120.00 },
          { text: "444mg", price: 210.00 }
        ]
      }
    ],
    reviewsData: generateReviews("fenben-tabs", 35)
  },
  {
    id: "gemcitabine",
    name: "Gemcitabine Piece",
    brand: "Generic",
    price: 200.00,
    prescription: true,
    image: gemcitabine,
    description: "Gemcitabine is used in combination with carboplatin to treat ovarian cancer.",
    category: 'Injections',
    rating: 5.0,
    reviews: 3,
    reviewsData: generateReviews("gemcitabine", 3)
  },
  {
    id: "imatinib",
    name: "Imatinib Mesylate Tabs",
    brand: "Generic",
    price: 150.00,
    prescription: true,
    image: imatinib,
    description: "Imatinib Mesylate Tablets.",
    category: 'Oncology',
    rating: 5.0,
    reviews: 6,
    options: [
      {
        label: "Weight",
        choices: [
          { text: "100mg", price: 150.00 },
          { text: "400mg", price: 360.00 }
        ]
      }
    ],
    reviewsData: generateReviews("imatinib", 6)
  },
  {
    id: "iverheal",
    name: "Iverheal USP Tablet (Ivermectin)",
    brand: "Iverheal",
    price: 126.00,
    prescription: true,
    image: iverheal,
    description: "Iverheal USP Tablet is an oral ivermectin product used for selected parasitic infections under medical guidance.",
    category: 'Ivermectin',
    rating: 5.0,
    reviews: 15,
    options: [
      {
        label: "Pack Size",
        choices: [
          { text: "30 tablet", price: 126.00 },
          { text: "50 tablet", price: 144.00 },
          { text: "100 tablet", price: 171.00 },
          { text: "200 tablet", price: 216.00 },
          { text: "500 tablet", price: 336.00 }
        ]
      }
    ],
    reviewsData: generateReviews("iverheal", 15)
  },
  {
    id: "ivermectin-paste",
    name: "Ivermectin Paste Dewormer",
    brand: "Generic",
    price: 35.00,
    prescription: false,
    image: ivermectinPaste,
    description: "Ivermectin Paste Dewormer for broad parasite-control programs when used with proper dosing guidance.",
    category: 'Anti-Parasites',
    rating: 5.0,
    reviews: 9,
    options: [
      {
        label: "Pack Size",
        choices: [
          { text: "1 Tube", price: 35.00 },
          { text: "2 Tube", price: 53.00 },
          { text: "4 Tube", price: 89.00 },
          { text: "6 Tube", price: 125.00 }
        ]
      }
    ],
    reviewsData: generateReviews("ivermectin-paste", 9)
  },
  {
    id: "ivermectin-tabs",
    name: "Ivecop standard tablet (Ivermectin)",
    brand: "Generic",
    price: 260.00,
    prescription: true,
    image: ivermectinTabs,
    description: "Ivecop standard tablet (Ivermectin) used for physician-guided treatment of selected parasitic infections.",
    category: 'Ivermectin',
    rating: 5.0,
    reviews: 22,
    options: [
      {
        label: "Pack Size",
        choices: [
          { text: "100", price: 260.00 },
          { text: "200", price: 350.00 },
          { text: "300", price: 440.00 },
          { text: "400", price: 530.00 },
          { text: "500", price: 620.00 }
        ]
      }
    ],
    reviewsData: generateReviews("ivermectin-tabs", 22)
  },
  {
    id: "livingood-b",
    name: "Livingood Daily Vitamin B Complex Capsules",
    brand: "Livingood",
    price: 100.00,
    prescription: false,
    image: livingoodB,
    description: "Daily Vitamin B Complex Capsules.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 4,
    reviewsData: generateReviews("livingood-b", 4)
  },
  {
    id: "mebendazole",
    name: "Mebendazole",
    brand: "Generic",
    price: 180.00,
    prescription: false,
    image: mebendazole,
    description: "Mebendazole is a type of medicine for treating worms. Helps a lot in dealing with cancer cells.",
    category: 'Anti-Parasites',
    rating: 5.0,
    reviews: 7,
    reviewsData: generateReviews("mebendazole", 7)
  },
  {
    id: "milk-thistle",
    name: "MILK THISTLE",
    brand: "Generic",
    price: 65.00,
    oldPrice: 75.00,
    prescription: false,
    image: milkThistle,
    description: "Milk thistle protects your liver. It may help prevent age-related decline in brain function. It may improve cancer treatment.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 5,
    reviewsData: generateReviews("milk-thistle", 5)
  },
  {
    id: "multi-longevity",
    name: "Multivitamin Longevity Powder for Healthy Aging",
    brand: "Generic",
    price: 117.00,
    prescription: false,
    image: multiLongevity,
    description: "Whole Body Health and Immune Support - Digestive and Gut Health.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 3,
    reviewsData: generateReviews("multi-longevity", 3)
  },
  {
    id: "ozempic-025",
    name: "Ozempic 0.25MG (Semaglutide)",
    brand: "Ozempic",
    price: 350.00,
    oldPrice: 450.00,
    prescription: true,
    image: ozempic025,
    description: "Indication: Weight Loss",
    category: 'Semaglutide',
    rating: 5.0,
    reviews: 8,
    reviewsData: generateReviews("ozempic-025", 8)
  },
  {
    id: "ozempic-05",
    name: "Ozempic 0.5MG (Semaglutide)",
    brand: "Ozempic",
    price: 365.00,
    oldPrice: 450.00,
    prescription: true,
    image: ozempic05,
    description: "Indication: Weight Loss",
    category: 'Semaglutide',
    rating: 5.0,
    reviews: 10,
    reviewsData: generateReviews("ozempic-05", 10)
  },
  {
    id: "ozempic-1",
    name: "Ozempic 1MG (Semaglutide)",
    brand: "Ozempic",
    price: 389.00,
    oldPrice: 499.00,
    prescription: true,
    image: ozempic1,
    description: "Indication: Weight Loss",
    category: 'Semaglutide',
    rating: 5.0,
    reviews: 12,
    reviewsData: generateReviews("ozempic-1", 12)
  },
  {
    id: "paclitaxel",
    name: "Paclitaxel Injection - 300mg",
    brand: "TAXOMA",
    price: 200.00,
    prescription: true,
    image: paclitaxel,
    description: "Category: Lung Cancer, Breast Cancer. Dosage Form: Parenteral. Dose: 43.4 ml. Packaging Size: 300 mg.",
    category: 'Injections',
    rating: 5.0,
    reviews: 3,
    reviewsData: generateReviews("paclitaxel", 3)
  },
  {
    id: "prohealth-nad",
    name: "ProHealth NAD Triple Boost Ultra with 500mg Niagen NR",
    brand: "ProHealth",
    price: 100.00,
    prescription: false,
    image: prohealthNad,
    description: "ProHealth NAD Triple Boost Ultra with 500mg Niagen NR.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 4,
    reviewsData: generateReviews("prohealth-nad", 4)
  },
  {
    id: "rituximab",
    name: "Rituximab",
    brand: "Generic",
    price: 200.00,
    prescription: true,
    image: rituximab,
    description: "Rituximab is used to treat cancers of the white blood system such as leukemias and lymphomas.",
    category: 'Oncology',
    rating: 4.8,
    reviews: 5,
    reviewsData: generateReviews("rituximab", 5)
  },
  {
    id: "rybelsus-14",
    name: "RYBELSUS 14 MG",
    brand: "Rybelsus",
    price: 130.00,
    prescription: true,
    image: rybelsus14,
    description: "Indication: Type 2 Diabetes, weight loss",
    category: 'Semaglutide',
    rating: 5.0,
    reviews: 6,
    reviewsData: generateReviews("rybelsus-14", 6)
  },
  {
    id: "rybelsus-3",
    name: "RYBELSUS 3 MG",
    brand: "Rybelsus",
    price: 90.00,
    prescription: true,
    image: rybelsus3,
    description: "Indication: Type 2 Diabetes, weight loss",
    category: 'Semaglutide',
    rating: 5.0,
    reviews: 4,
    reviewsData: generateReviews("rybelsus-3", 4)
  },
  {
    id: "rybelsus-7",
    name: "RYBELSUS 7 MG",
    brand: "Rybelsus",
    price: 105.00,
    oldPrice: 110.00,
    prescription: true,
    image: rybelsus7,
    description: "Indication: Type 2 Diabetes, weight loss",
    category: 'Semaglutide',
    rating: 5.0,
    reviews: 5,
    reviewsData: generateReviews("rybelsus-7", 5)
  },
  {
    id: "safeguard-paste",
    name: "SafeGaurd (Fenbendazole) Paste",
    brand: "SafeGuard",
    price: 25.00,
    prescription: false,
    image: safeguardPaste,
    description: "SafeGaurd (Fenbendazole) Paste.",
    category: 'Anti-Parasites',
    rating: 5.0,
    reviews: 45,
    options: [
      {
        label: "Packs",
        choices: [
          { text: "1 pack", price: 25.00 },
          { text: "5 packs", price: 120.00 },
          { text: "10 packs", price: 230.00 }
        ]
      }
    ],
    reviewsData: generateReviews("safeguard-paste", 45)
  },
  {
    id: "tamoxifen",
    name: "Tamoxifen",
    brand: "Generic",
    price: 250.00,
    prescription: true,
    image: tamoxifen,
    description: "Tamoxifen Citrate Tablets.",
    category: 'Oncology',
    rating: 5.0,
    reviews: 7,
    reviewsData: generateReviews("tamoxifen", 7)
  },
  {
    id: "trastuzumab",
    name: "Trastuzumab Drugs",
    brand: "Herceptin",
    price: 200.00,
    prescription: true,
    image: trastuzumab,
    description: "Trastuzumab Drugs.",
    category: 'Oncology',
    rating: 5.0,
    reviews: 4,
    reviewsData: generateReviews("trastuzumab", 4)
  },
  {
    id: "usa-trio",
    name: "USA Medical Signature Trio | The Ultimate Holistic Health Bundle",
    brand: "USA Medical",
    price: 300.00,
    prescription: false,
    image: usaTrio,
    description: "A potent, entirely holistic remedy intended to fully restore and rejuvenate your body and mind.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 15,
    reviewsData: generateReviews("usa-trio", 15)
  },
  {
    id: "vit-b-complex",
    name: "Vitamin B Complex",
    brand: "Generic",
    price: 100.00,
    prescription: false,
    image: vitBComplex,
    description: "Indication: Gummies",
    category: 'Supplements',
    rating: 5.0,
    reviews: 3,
    reviewsData: generateReviews("vit-b-complex", 3)
  },
  {
    id: "vit-b17-cup",
    name: "Vitamin B17",
    brand: "Apricot Power",
    price: 150.00,
    prescription: false,
    image: vitB17Cup,
    description: "Amygdalin supplement.",
    category: 'Supplements',
    rating: 5.0,
    reviews: 9,
    options: [
      {
        label: "Package",
        choices: [
          { text: "5 cups", price: 150.00 },
          { text: "10 cups", price: 250.00 },
          { text: "20 cups", price: 320.00 }
        ]
      }
    ],
    reviewsData: generateReviews("vit-b17-cup", 9)
  },
  ...IVERMECTIN_COLLECTION_PRODUCTS,
  ...ED_COLLECTION_PRODUCTS,
  ...HIV_COLLECTION_PRODUCTS,
  ...CARDIAC_COLLECTION_PRODUCTS,
  ...COLON_CARE_COLLECTION_PRODUCTS,
  ...ANTI_FUNGAL_COLLECTION_PRODUCTS,
  ...ANTI_CANCER_COLLECTION_PRODUCTS
].map(product => {
  return { ...product, rating: 0, reviews: 0, reviewsData: [] };
});

export const BLOG_POSTS = [
  {
    id: 16,
    title: "How to Compare Medicine Listings Online: Strength, Pack Size and Prescription Status",
    excerpt: "A practical checklist for reading a medicine listing and knowing which questions to ask before ordering.",
    content: `
      <p class="mb-4">Two medicine listings can look similar while describing different strengths, forms, or quantities. Before making a decision, read the complete product name and compare the active ingredient, strength, dosage form, manufacturer, and number of units in the pack. A price comparison only makes sense after those details match.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Look beyond the product photo</h2>
      <p class="mb-4">A photograph may show one packaging version while the written listing describes another. Check the listing details and ask the seller to clarify any mismatch. Confirm the expiration date and inspect the package when it arrives. If the medicine looks different from what you expected, ask a pharmacist before taking it.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Check prescription requirements</h2>
      <p class="mb-4">Prescription medicines should be supplied only with a valid prescription where required. The US FDA advises checking that an online pharmacy is appropriately licensed, has a pharmacist available for questions, and requires prescriptions for prescription medicines. Local rules vary by location.</p>
      <p class="mb-4">This guide helps you compare listings; it does not recommend a medicine or dose. Ask your clinician or pharmacist whether a product is appropriate for you, especially if you take other medicines.</p>
      <p class="mb-4"><strong>Source:</strong> <a href="https://www.fda.gov/drugs/besaferx-your-source-online-pharmacy-information/considering-online-pharmacy" target="_blank" rel="noopener noreferrer">FDA: Considering an Online Pharmacy?</a></p>
    `,
    image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?auto=format&fit=crop&w=1400&q=85',
    date: "December 2, 2026",
    author: "PureProtocol Editorial Team",
    category: "Shopping Guide"
  },
  {
    id: 17,
    title: "What a New Medicine Discovery Really Means: Reading Clinical Research",
    excerpt: "Learn the difference between a laboratory finding, a clinical trial, and an approved treatment.",
    content: `
      <p class="mb-4">A headline about a promising compound can be exciting, but an early finding is only the beginning. A laboratory experiment, an animal study, and a human clinical trial answer different questions. Results from one stage do not establish that a treatment is safe or effective for people.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Start with the study record</h2>
      <p class="mb-4">Look for the study population, the intervention tested, its phase, and the outcomes researchers measured. Check whether results are available, how many people participated, and whether the findings apply to the condition mentioned in the headline. ClinicalTrials.gov explains these fields in its guide to reading a study record.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">A promising result is not approval</h2>
      <p class="mb-4">Clinical trials often proceed through phases that examine different questions about safety and effectiveness. Multiple studies may be needed before standard care changes. Discuss any new claim with a qualified clinician before changing treatment or using a product for an unapproved purpose.</p>
      <p class="mb-4"><strong>Sources:</strong> <a href="https://clinicaltrials.gov/study-basics/learn-about-studies" target="_blank" rel="noopener noreferrer">ClinicalTrials.gov: Learn About Studies</a> and <a href="https://clinicaltrials.gov/study-basics/how-to-read-study-record" target="_blank" rel="noopener noreferrer">How to Read a Study Record</a>.</p>
    `,
    image: 'https://images.unsplash.com/photo-1576091160651-e028ca26a943?auto=format&fit=crop&w=1400&q=85',
    date: "December 2, 2026",
    author: "PureProtocol Editorial Team",
    category: "Research Literacy"
  },
  {
    id: 18,
    title: "After You Order: How to Keep Your Delivery Information Organized",
    excerpt: "A simple way to keep order numbers, shipping messages and support questions in one place.",
    content: `
      <p class="mb-4">After checkout, save your order confirmation and the email address used for the purchase. These details make it easier to look up an order or explain a question to support. Check the shipping policy for any delivery expectations that apply to your location.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Keep the key details together</h2>
      <p class="mb-4">Record the order ID, product names, quantities, shipping address, and any tracking reference you receive. If a tracking link is provided, use it for carrier updates. If a message looks suspicious, return to the store or carrier website directly instead of following an unfamiliar link.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">When to contact support</h2>
      <p class="mb-4">If the address needs correction or the package appears delayed, send support your order ID and a short description of the issue. Avoid sending payment details or sensitive medical information in an ordinary support message. When the package arrives, check that the contents and packaging match your order.</p>
      <p class="mb-4">Use our <a href="/track-order">order tracking page</a>, <a href="/shipping-policy">shipping policy</a>, or <a href="/contact">contact page</a> for the next step.</p>
    `,
    image: 'https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?auto=format&fit=crop&w=1400&q=85',
    date: "December 2, 2026",
    author: "PureProtocol Editorial Team",
    category: "Order Guide"
  },
  {
    id: 1,
    title: "Understanding the Joe Tippens Protocol",
    excerpt: "An in-depth look at the origin, components, and anecdotal success of the Joe Tippens cancer protocol.",
    content: `
      <p class="mb-4">The Joe Tippens Protocol gained international attention after Joe Tippens shared his remarkable story of recovery from terminal small-cell lung cancer. This alternative approach revolves around a combination of repurposed medications and specific supplements.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Core Components</h3>
      <p class="mb-4">The protocol typically includes Fenbendazole, Vitamin E, Curcumin, and CBD oil. Proponents believe these elements work synergistically to support the body's natural defenses and potentially inhibit the growth of abnormal cells.</p>
      <div class="bg-rose-50 p-6 rounded-xl border-l-4 border-rose-500 my-8">
        <h4 class="font-bold text-rose-800 mb-2">Key Insight</h4>
        <p class="text-rose-700 m-0">While primarily based on anecdotal evidence, the protocol has sparked numerous discussions in the medical community about the potential of repurposed drugs in oncology.</p>
      </div>
      <p class="mb-4">It is crucial for anyone considering this protocol to do so under the guidance of a healthcare professional, ensuring it complements their overall treatment strategy safely.</p>
    `,
    image: blogJoe,
    date: "December 20, 2025",
    author: "Protocol Specialist",
    category: "Protocols"
  },
  {
    id: 2,
    title: "Benefits of Fenbendazole for Human Health",
    excerpt: "Exploring the research and potential therapeutic applications of Fenbendazole beyond its traditional uses.",
    content: `
      <p class="mb-4">Fenbendazole, traditionally an anthelmintic used in veterinary medicine, has recently become a subject of intense research for its potential anti-cancer properties in humans.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Mechanism of Action</h3>
      <p class="mb-4">Cellular studies suggest that Fenbendazole may act as a microtubule-destabilizing agent, similar to some chemotherapy drugs, but with a different safety profile. It appears to interfere with glucose uptake in abnormal cells, effectively 'starving' them of their primary energy source.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Research and Safety</h3>
      <p class="mb-4">While clinical trials are ongoing, preliminary data and historical safety profiles provide a foundation for further exploration into its role as an adjunct therapy in integrative oncology.</p>
    `,
    image: blogFenben,
    date: "December 18, 2025",
    author: "Research Team",
    category: "Science"
  },
  {
    id: 3,
    title: "CBD Oil: Full Spectrum vs Isolate Guide",
    excerpt: "Learn the differences between Full Spectrum and Isolate CBD to choose the right option for your wellness journey.",
    content: `
      <p class="mb-4">Choosing the right CBD product can be confusing. The primary distinction lies in the extraction process and the final profile of cannabinoids present in the oil.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Full Spectrum: The Entourage Effect</h3>
      <p class="mb-4">Full spectrum CBD contains all naturally occurring compounds in the hemp plant, including trace amounts of THC. Many believe this creates an 'entourage effect' where the compounds work better together than alone.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">CBD Isolate: Pure and Simple</h3>
      <p class="mb-4">CBD isolate is 99% pure CBD with all other plant compounds removed. It's often preferred by those who want to avoid even trace amounts of THC or have specific sensitivities.</p>
    `,
    image: blogCbd,
    date: "December 15, 2025",
    author: "Wellness Expert",
    category: "CBD"
  },
  {
    id: 4,
    title: "Vitamin B17 and Immune System Support",
    excerpt: "Discover the myths and facts surrounding Amygdalin (B17) and its role in supporting cellular health.",
    content: `
      <p class="mb-4">Vitamin B17, also known as Amygdalin or Laetrile, is a compound found naturally in many plants, most notably in the seeds of apricots and bitter almonds.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Cellular Health</h3>
      <p class="mb-4">Proponents of B17 suggest it plays a role in supporting the body's internal surveillance system. In a controlled supplement regimen, it is often used for its potential to support overall immune function and cellular integrity.</p>
      <p class="mb-4">As with any concentrated supplement, purity and dosage are critical. We prioritize high-grade Amygdalin to ensure the best possible support for your wellness protocol.</p>
    `,
    image: blogB17,
    date: "December 12, 2025",
    author: "Nutritionist",
    category: "Supplements"
  },
  {
    id: 5,
    title: "The Critical Role of Zinc in Recovery",
    excerpt: "Why zinc is an essential mineral for cellular repair, immune response, and overall recovery during illness.",
    content: `
      <p class="mb-4">Zinc is a trace element that's necessary for a healthy immune system. A lack of zinc can make a person more susceptible to disease and illness.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Immune Function</h3>
      <p class="mb-4">Zinc is involved in numerous aspects of cellular metabolism. It is required for the catalytic activity of approximately 100 enzymes and it plays a role in immune function, protein synthesis, wound healing, DNA synthesis, and cell division.</p>
    `,
    image: blog5,
    date: "December 10, 2025",
    author: "Medical Team",
    category: "Wellness"
  },
  {
    id: 6,
    title: "5 Tips for Safe Online Pharmacy Shopping",
    excerpt: "Ensuring you receive genuine medications and supplements when ordering health products online.",
    content: `
      <p class="mb-4">Buying medicine online can be convenient and cost-effective, but it's important to know how to identify trustworthy sources.</p>
      <ul class="list-decimal pl-6 mb-6 space-y-4">
        <li><strong>Verify Credentials:</strong> Ensure the pharmacy is licensed and has verifiable contact info.</li>
        <li><strong>Check for Transparency:</strong> Look for detailed product information and third-party lab results.</li>
        <li><strong>Secure Payments:</strong> Only use websites with secure, encrypted payment gateways.</li>
        <li><strong>Read Reviews:</strong> Authentic customer feedback can provide insight into reliability.</li>
        <li><strong>Consult First:</strong> Always speak with your doctor before starting any new treatment found online.</li>
      </ul>
    `,
    image: blog6,
    date: "December 8, 2025",
    author: "Safety Officer",
    category: "Advice"
  },
  {
    id: 7,
    title: "How Ivermectin Works: A Comprehensive Guide",
    excerpt: "An objective look at Ivermectin's mechanisms of action and its emerging role in modern protocols.",
    content: `
      <p class="mb-4">Originally known for its potent anti-parasitic effects, Ivermectin is being re-evaluated for its potential broader biological activities, including anti-inflammatory and antiviral properties.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Mechanism</h3>
      <p class="mb-4">Research suggests Ivermectin may block certain transport proteins that abnormal cells or viruses use to move across cell membranes, effectively hindering their ability to replicate or maintain their structure.</p>
    `,
    image: blog7,
    date: "December 5, 2025",
    author: "Research Team",
    category: "Science"
  },
  {
    id: 8,
    title: "Boosting Immunity Naturally Through Diet",
    excerpt: "Focus on these key food groups to naturally strengthen your body's defensive capabilities.",
    content: `
      <p class="mb-4">Your diet plays a pivotal role in your immune health. Consuming foods rich in antioxidants, vitamins, and minerals can help your body fight off pathogens more effectively.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Superfoods for Immunity</h3>
      <p class="mb-4">Incorporate more citrus fruits for Vitamin C, red bell peppers for beta-carotene, and garlic for its immune-boosting sulfur compounds like allicin.</p>
    `,
    image: blog8,
    date: "December 3, 2025",
    author: "Dietitian",
    category: "Wellness"
  },
  {
    id: 9,
    title: "The Science Behind Anti-Parasitic Protocols",
    excerpt: "Why clearing parasites can be a foundational step in restoring metabolic health and vitality.",
    content: `
      <p class="mb-4">Chronic parasitic infections can subtly drain the body of nutrients and create systemic inflammation, which can complicate other health issues.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Protocol Integration</h3>
      <p class="mb-4">Strategic use of anti-parasitic agents aims to reduce this baseline stress on the body, potentially allowing higher-level recovery protocols to be more effective.</p>
    `,
    image: blog9,
    date: "December 1, 2025",
    author: "Medical Team",
    category: "Science"
  },
  {
    id: 10,
    title: "Gut Health and Its Impact on Mental Well-being",
    excerpt: "Understanding the gut-brain axis and how a healthy microbiome supports a stable mood and clear mind.",
    content: `
      <p class="mb-4">The gut is often called the 'second brain' because of the vast network of neurons and the complex interaction between gut bacteria and the nervous system.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">The Gut-Brain Axis</h3>
      <p class="mb-4">Bacteria in the gut produce neurotransmitters like serotonin and dopamine, which significantly influence mood and cognitive function. Maintaining a diverse microbiome through probiotics and fiber is essential for mental clarity.</p>
    `,
    image: blog10,
    date: "November 28, 2025",
    author: "Wellness Expert",
    category: "Health"
  },
  {
    id: 11,
    title: "Top Supplements for Longevity and Vitality",
    excerpt: "Our top picks for maintaining energy and health as you age, based on the latest longevity research.",
    content: `
      <p class="mb-4">Aging is a biological process that can be influenced by diet, lifestyle, and strategic supplementation.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Longevity Essentials</h3>
      <p class="mb-4">Key supplements like NAD+ boosters, Resveratrol, and Omega-3s are at the forefront of longevity science, helping to maintain cellular energy and reduce age-related inflammation.</p>
    `,
    image: blog11,
    date: "November 25, 2025",
    author: "Ageing Specialist",
    category: "Wellness"
  },
  {
    id: 12,
    title: "Managing Inflammation Through Anti-Inflammatory Diet",
    excerpt: "Chronic inflammation is at the root of many diseases. Learn how to tame it with your fork.",
    content: `
      <p class="mb-4">Inflammation is the body's natural response to injury or infection, but when it becomes chronic, it can lead to serious health problems.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Anti-Inflammatory Principles</h3>
      <p class="mb-4">Avoid processed sugars and trans fats, and load up on fatty fish, leafy greens, and colorful berries. Turmeric and ginger are also powerful natural anti-inflammatories to include in your daily routine.</p>
    `,
    image: blog12,
    date: "November 22, 2025",
    author: "Dietitian",
    category: "Health"
  },
  {
    id: 13,
    title: "Sleep Hygiene: The Foundation of Recovery",
    excerpt: "Why 'sleeping on it' is actually one of the best things you can do for your cellular repair and immune system.",
    content: `
      <p class="mb-4">During sleep, the body undergoes critical repair processes that don't happen while awake. From clearing brain toxins to repairing muscle tissue, sleep is non-negotiable for health.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Better Sleep Tips</h3>
      <p class="mb-4">Maintain a consistent schedule, cool down your room, and eliminate blue light exposure at least an hour before bed to optimize your melatonin production.</p>
    `,
    image: blog13,
    date: "November 20, 2025",
    author: "Sleep Coach",
    category: "Wellness"
  },
  {
    id: 14,
    title: "Stress Management Techniques for Chronic Patients",
    excerpt: "Compassionate advice and practical tools for managing the mental strain of long-term health journeys.",
    content: `
      <p class="mb-4">Facing a chronic illness is emotionally taxing. Managing stress is not just about feeling better mentally; it's about reducing the cortisol levels that can hinder physical healing.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Toolbox for Calm</h3>
      <p class="mb-4">Guided meditation, breathwork, and joining support groups can provide the necessary emotional scaffolding to manage the ups and downs of recovery.</p>
    `,
    image: blog14,
    date: "November 18, 2025",
    author: "Psychologist",
    category: "Advice"
  },
  {
    id: 15,
    title: "Holistic Approaches to Modern Wellness",
    excerpt: "Bridging the gap between traditional wisdom and modern science for a more complete picture of health.",
    content: `
      <p class="mb-4">Holistic health means looking at the whole person—body, mind, and spirit. It's about finding the balance between specialized medical treatments and foundational wellness practices.</p>
      <h3 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Interative Care</h3>
      <p class="mb-4">By combining cutting-edge medicine with ancient practices like acupuncture, proper nutrition, and movement, we can create a more resilient and vibrant life.</p>
    `,
    image: blog15,
    date: "November 15, 2025",
    author: "Wellness Expert",
    category: "Wellness"
  }
];
