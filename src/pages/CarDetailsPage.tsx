import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchPublicCarById, mapPublicApiCarToWebsiteCar } from '../api/publicCarsApi';
import { CarDetailsArticles } from '../features/car-details/components/CarDetailsArticles';
import { CarDetailsGallery } from '../features/car-details/components/CarDetailsGallery';
import { CarDetailsInterestAside } from '../features/car-details/components/CarDetailsInterestAside';
import { CarDetailsMetaHeader } from '../features/car-details/components/CarDetailsMetaHeader';
import { CarDetailsNotFound } from '../features/car-details/components/CarDetailsNotFound';
import { CarDetailsSimilar } from '../features/car-details/components/CarDetailsSimilar';
import { useWebsiteStock, useWebsiteStockInvalidation } from '../hooks/useWebsiteStock';
import type { Car } from '../types/car.types';
import { formatINR } from '../utils/format';
import { carBreadcrumbJsonLd } from '../seo/breadcrumbJsonLd';
import { jsonLdGraph } from '../seo/jsonLdGraph';
import { vehicleJsonLd } from '../seo/organizationJsonLd';
import { usePageMeta } from '../seo/usePageMeta';
import styles from './CarDetailsPage.module.css';

export function CarDetailsPage() {
  const { id } = useParams();
  const stock = useWebsiteStock();
  const [car, setCar] = useState<Car | null | undefined>(undefined);

  const loadCar = useCallback(() => {
    if (!id) {
      setCar(null);
      return;
    }
    setCar(undefined);
    void fetchPublicCarById(id)
      .then((row) => setCar(row ? mapPublicApiCarToWebsiteCar(row) : null))
      .catch(() => setCar(null));
  }, [id]);

  useEffect(() => {
    loadCar();
  }, [loadCar]);

  useWebsiteStockInvalidation(loadCar);

  const title = car ? `${car.year} ${car.brand} ${car.model}` : '';
  const metaDescription = car
    ? `${title} for ${formatINR(car.price)} in ${car.location}. ${car.description}`
    : undefined;

  const jsonLd = useMemo(() => {
    if (!car) return undefined;
    return jsonLdGraph(
      vehicleJsonLd({
        name: title,
        description: car.description,
        image: car.image,
        images: car.images,
        priceInr: car.price,
        path: `/cars/${car.id}`,
        brand: car.brand,
        model: car.model,
        year: car.year,
        fuelType: car.fuelType,
        transmission: car.transmission,
        kilometres: car.kilometres,
      }),
      carBreadcrumbJsonLd(title, car.id),
    );
  }, [car, title]);

  usePageMeta({
    enabled: Boolean(car),
    title: car ? `${car.brand} ${car.model} (${car.year})` : undefined,
    description: metaDescription,
    path: car ? `/cars/${car.id}` : undefined,
    ogImage: car?.image,
    jsonLd,
  });

  if (car === undefined) {
    return (
      <section className={styles.section}>
        <div className="container">
          <p className={styles.back}>Loading vehicle…</p>
        </div>
      </section>
    );
  }

  if (!car) {
    return <CarDetailsNotFound />;
  }

  const similar = [
    ...stock.filter((item) => item.id !== car.id && item.bodyType === car.bodyType),
    ...stock.filter((item) => item.id !== car.id && item.bodyType !== car.bodyType),
  ].slice(0, 3);

  return (
    <section className={styles.section}>
      <div className="container">
        <Link to="/cars" className={styles.back}>
          <ArrowLeft size={18} strokeWidth={2.25} aria-hidden />
          Back to listings
        </Link>

        <div className={styles.top}>
          <div className={styles.main}>
            <CarDetailsGallery car={car} />
            <CarDetailsMetaHeader car={car} title={title} />
            <CarDetailsArticles car={car} title={title} />
          </div>
          <CarDetailsInterestAside car={car} />
        </div>

        <CarDetailsSimilar similar={similar} />
      </div>
    </section>
  );
}