import { useState, useEffect, useCallback } from 'react';
import { locationService } from '../services/locationService';
import { BASE_URL } from '../services/axiosInstance';
import { useNotificationStore } from '../store/useNotificationStore';
import { Court, FilterParams } from '../types/court';
import { LocationDTO } from '../types/location';
import { getCourtImageSource } from '../utils/imageHelper';

const ITEMS_PER_PAGE = 6;

export const useCourtLogic = () => {
  const [courtsData, setCourtsData] = useState<Court[]>([]);
  const [filteredData, setFilteredData] = useState<Court[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentFilters, setCurrentFilters] = useState<FilterParams>({});

  // Helper: Map API Response to UI Model
  const mapLocationToCourt = (loc: LocationDTO): Court => {
    let baseUrl = BASE_URL.replace(/\/v1$/, "");
    let candidate = null;

    if ((loc as any).image?.trim()) candidate = (loc as any).image;
    else if ((loc as any).images?.[0]) {
      const first = (loc as any).images[0];
      candidate = typeof first === 'string' ? first : first.secureUrl;
    }

    const imageUri = candidate
      ? (candidate.startsWith('http') ? candidate : `${baseUrl}/files/${candidate}`)
      : null;

    return {
      id: loc.id,
      locationId: loc.id,
      name: loc.name,
      address: loc.address,
      rating: loc.rating || 5,
      pricePerHour: loc.pricePerHour,
      openTime: "06:00",
      closeTime: "22:00",
      image: imageUri ? { uri: imageUri } : { uri: null },
      phone: "0123456789",
      description: "Sân cầu lông chất lượng cao...",
      status: loc.status
    };
  };

  const fetchCourts = useCallback(async (filters: FilterParams = {}) => {
    try {
      setIsLoading(true);
      setCurrentFilters(filters); // Save current filters

      // 1. Fetch
      const rawData = await locationService.getAllLocations();
      
      // 2. Map
      let mapped = rawData.map(mapLocationToCourt);

      // 3. Filter (Client-side logic)
      const query = filters.searchText?.toLowerCase();
      if (query) {
        mapped = mapped.filter(c => 
          c.name.toLowerCase().includes(query) || c.address.toLowerCase().includes(query)
        );
      }

      if (filters.city) mapped = mapped.filter(c => c.address.toLowerCase().includes(filters.city!.toLowerCase()));
      if (filters.district) mapped = mapped.filter(c => c.address.toLowerCase().includes(filters.district!.toLowerCase()));
      if (filters.min) mapped = mapped.filter(c => c.pricePerHour >= filters.min!);
      if (filters.max) mapped = mapped.filter(c => c.pricePerHour <= filters.max!);

      // 4. Sort
      if (filters.sort === 'price_asc') mapped.sort((a, b) => a.pricePerHour - b.pricePerHour);
      if (filters.sort === 'price_desc') mapped.sort((a, b) => b.pricePerHour - a.pricePerHour);

      setFilteredData(mapped);
      setCourtsData(mapped); // Or keep raw if needed elsewhere
      setCurrentPage(1);
    } catch (error) {
      console.error("Fetch error:", error);
      useNotificationStore.getState().showNotification("Lỗi tải danh sách sân", "error");
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchCourts(currentFilters);
  }, [fetchCourts, currentFilters]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const currentCourts = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return {
    courts: currentCourts,
    isLoading,
    refreshing,
    totalPages,
    currentPage,
    setCurrentPage,
    onRefresh,
    fetchCourts,
  };
};