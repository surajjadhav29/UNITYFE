export type FuelType = 'Petrol' | 'Diesel' | 'CNG' | 'Electric';

export type Transmission = 'Manual' | 'Automatic';

export type BodyType = 'Hatchback' | 'Sedan' | 'SUV';

export type CarCategoryFilter = 'All Cars' | BodyType;

export type PriceSort = 'none' | 'price-asc' | 'price-desc' | 'year-desc';

export type BudgetRange = 'any' | 'under-5' | '5-10' | '10-15' | '15-plus';

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  kilometres: number;
  fuelType: FuelType;
  transmission: Transmission;
  price: number;
  location: string;
  bodyType: BodyType;
  /** Cover photo — same as `images[0]`. */
  image: string;
  /** All gallery photos for detail view. */
  images: string[];
  color: string;
  owners: number;
  description: string;
  /** Trim / variant line shown in grey on the title row */
  variant?: string;
  /** Short reg display on spec pills (e.g. MH-12) */
  registrationCode?: string;
}
