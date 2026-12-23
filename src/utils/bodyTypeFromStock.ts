import type { BodyType, Car } from '../types/car.types';

const BODY_BLURBS: Record<BodyType, string> = {
  Hatchback: 'City-friendly, easy to park',
  Sedan: 'Comfort for daily commutes',
  SUV: 'Space for family & highways',
};

const HOME_BLURBS: Record<BodyType, string> = {
  Hatchback: 'City-friendly daily drivers',
  Sedan: 'Comfort for longer Pune runs',
  SUV: 'Space for family & weekend trips',
};

/** First in-stock photo for a body style from the public API catalog. */
export function stockImageForBodyType(stock: Car[], bodyType: BodyType): string {
  const match = stock.find((car) => car.bodyType === bodyType && car.image?.trim());
  return match?.image ?? '';
}

export function bodyTypeExploreTiles(
  stock: Car[],
  variant: 'buy' | 'home',
): { type: BodyType; image: string; blurb: string }[] {
  const blurbs = variant === 'home' ? HOME_BLURBS : BODY_BLURBS;
  const types: BodyType[] = ['Hatchback', 'Sedan', 'SUV'];
  return types.map((type) => ({
    type,
    image: stockImageForBodyType(stock, type),
    blurb: blurbs[type],
  }));
}