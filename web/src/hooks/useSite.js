import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api.js';

export function useSiteSettings() {
  return useQuery({
    queryKey: ['site-settings'],
    queryFn: () => api.get('/api/public/site-settings'),
    staleTime: 5 * 60_000,
  });
}

export function useMenu(location) {
  return useQuery({
    queryKey: ['menu', location],
    queryFn: () => api.get(`/api/public/menus/${location}`),
    staleTime: 5 * 60_000,
  });
}
