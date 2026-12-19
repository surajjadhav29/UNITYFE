import { absoluteUrl } from './site';

export function carBreadcrumbJsonLd(carLabel: string, carId: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: absoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Buy used cars',
        item: absoluteUrl('/buy'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: carLabel,
        item: absoluteUrl(`/cars/${carId}`),
      },
    ],
  };
}