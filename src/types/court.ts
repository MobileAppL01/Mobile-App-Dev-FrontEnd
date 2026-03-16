// src/types/court.ts
export interface Court {
  id: number;
  locationId?: number;
  name: string;
  address: string;
  rating: number;
  pricePerHour: number;
  openTime?: string;
  closeTime?: string;
  image: any;
  phone?: string;
  description?: string;
  isSkeleton?: boolean;
  status?: string;
}

export interface FilterParams {
  searchText?: string;
  city?: string;
  district?: string;
  min?: number;
  max?: number;
  sort?: 'price_asc' | 'price_desc' | null;
}