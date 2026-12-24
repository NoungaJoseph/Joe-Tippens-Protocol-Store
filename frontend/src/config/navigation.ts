export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/all-pills' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Blog', path: '/blog' },
];

const CATEGORY_IMAGES: Record<string, string> = {
  'Anti Cancer': antiCancerImage, Cancer: antiCancerImage, 'Anti Fungal': antiFungalImage, 'Anti-Parasites': wormImage,
  'Cardiac Care': cardiacImage, CBD: herbalImage, 'Colon Care': colonImage,
  'Erectile Dysfunction': edImage, 'HIV-AIDS': hivAidsImage, Injections: lifeSavingImage,
  Ivermectin: ivermectinImage, Oncology: antiCancerImage, Protocols: lifeSavingImage,
  Semaglutide: weightLossImage, Supplements: nutritionImage, Allergy: allergyImage,
  Acne: acneCareImage, Alzheimer: alzheimerImage, Addiction: addictionImage,
  Antibiotics: antiBioticImage, 'Anti Malarial': malariaImage, 'Anti Migraine': migraineImage,
  'Anti Parkinsonian': parkinsonImage, 'Anti Viral': viralImage, Asthma: asthmaImage,
  'Blood Related': bloodImage, 'Birth Control': birthControlImage, 'COVID Care': covidImage,
  'Eye Care': eyeCareImage, 'Hair Care': hairCareImage, Gastro: gastroImage,
  Fitness: fitnessImage, 'Kidney & Liver': kidneyImage, Hormones: hormoneImage,
  'Weight Loss': weightLossImage, Urology: urologyImage, Thyroid: thyroidImage,
  'Skin Care': skinImage, Respiratory: respiratoryCareImage, 'Orthopedic Care': orthoImage,
  'Edema Care': oedemaImage, Anxiety: anxietyImage, 'Women’s Health': womenImage,
  'Sleeping Disorders': sleepImage, Arthritis: arthritisImage,
};

export const CATALOG_CATEGORIES = [
  'Cancer', 'Anti Cancer', 'Anti Viral', 'Anti Fungal', 'Anti-Parasites', 'Asthma', 'Cardiac Care', 'CBD', 'Colon Care',
  'Erectile Dysfunction', 'HIV-AIDS', 'Injections', 'Ivermectin', 'Oncology',
  'Protocols', 'Respiratory', 'Semaglutide', 'Supplements',
].map((label) => ({ label, image: CATEGORY_IMAGES[label], path: `/all-pills?category=${encodeURIComponent(label)}` }));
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
import allergyImage from '../assets/trendind searchs/ALLERGY.png';
import alzheimerImage from '../assets/trendind searchs/ALZHEIMER.png';
import addictionImage from '../assets/trendind searchs/ADDICTION.png';
import asthmaImage from '../assets/trendind searchs/ASTHAMA.png';
import bloodImage from '../assets/trendind searchs/BLOOD RELATED.png';
import gastroImage from '../assets/trendind searchs/GASTRO.png';
import eyeCareImage from '../assets/trendind searchs/EYE CARE.png';
import hairCareImage from '../assets/trendind searchs/HAIR CARE.png';
import malariaImage from '../assets/trendind searchs/ANTI MALERIAL.png';
import migraineImage from '../assets/trendind searchs/ANTI MIGRAINE.png';
import parkinsonImage from '../assets/trendind searchs/ANTI PARKINSONIAN.png';
import viralImage from '../assets/trendind searchs/ANTI VIRAL.png';
import wormImage from '../assets/trendind searchs/ANTI WORM.png';
import arthritisImage from '../assets/trendind searchs/ARTHRITIS.png';
import anxietyImage from '../assets/trendind searchs/ANXIETY.png';
import birthControlImage from '../assets/trendind searchs/BIRTH CONTROL.png';
import covidImage from '../assets/trendind searchs/COVID CARE.png';
import fitnessImage from '../assets/trendind searchs/FITNESS.png';
import herbalImage from '../assets/trendind searchs/HERBAL Products.png';
import kidneyImage from '../assets/trendind searchs/KIDNEY_LIVER Medication.png';
import hormoneImage from '../assets/trendind searchs/HORMONES Care.png';
import lifeSavingImage from '../assets/trendind searchs/LIFE SAVING Drug.png';
import nutritionImage from '../assets/trendind searchs/NUTRITION Care.png';
import weightLossImage from '../assets/trendind searchs/WEIGHT LOSS Medication.png';
import urologyImage from '../assets/trendind searchs/UROLOGY Care.png';
import thyroidImage from '../assets/trendind searchs/THYROID CARE Medication.png';
import sleepImage from '../assets/trendind searchs/SLEEPING Disorder.png';
import skinImage from '../assets/trendind searchs/SKIN Care.png';
import respiratoryCareImage from '../assets/trendind searchs/RESPIRATORY.png';
import orthoImage from '../assets/trendind searchs/ORTHO Care.png';
import oedemaImage from '../assets/trendind searchs/OEDEMA Care.png';

