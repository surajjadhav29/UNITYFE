import { BUSINESS } from '../data/business';
import { SITE_NAME, absoluteUrl } from './site';

export function autoDealerJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: SITE_NAME,
    legalName: BUSINESS.legalName,
    url: absoluteUrl('/'),
    image: absoluteUrl('/images/unity-motors-yard.png'),
    logo: absoluteUrl('/images/unity-logo.png'),
    telephone: BUSINESS.phoneTel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shreehans Nagar, Kondhwa',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411037',
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Su 10:30-20:30',
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.472848,
      longitude: 73.8749108,
    },
    areaServed: BUSINESS.areas.map((area) => ({
      '@type': 'City',
      name: `${area}, Pune`,
    })),
    priceRange: '₹₹',
    keywords:
      'used cars Pune, second hand cars Kondhwa, Unity Auto Solution, pre owned cars Maharashtra',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS.rating,
      reviewCount: BUSINESS.reviewCount,
    },
    sameAs: [BUSINESS.instagram, BUSINESS.mapsUrl],
  };
}

export function vehicleJsonLd(input: {
  name: string;
  description: string;
  image: string;
  images?: string[];
  priceInr: number;
  path: string;
  brand: string;
  model: string;
  year: number;
  fuelType: string;
  transmission: string;
  kilometres: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: input.name,
    description: input.description,
    image: (input.images?.length ? input.images : [input.image]).map((img) =>
      img.startsWith('http') ? img : absoluteUrl(img),
    ),
    brand: { '@type': 'Brand', name: input.brand },
    model: input.model,
    vehicleModelDate: String(input.year),
    fuelType: input.fuelType,
    vehicleTransmission: input.transmission,
    mileageFromOdometer: {
      '@type': 'QuantitativeValue',
      value: input.kilometres,
      unitCode: 'KMT',
    },
    offers: {
      '@type': 'Offer',
      price: input.priceInr,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: absoluteUrl(input.path),
    },
  };
}