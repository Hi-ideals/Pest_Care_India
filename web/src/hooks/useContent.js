import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api.js';

export function usePests(params) {
  return useQuery({ queryKey: ['pests', params], queryFn: () => api.get('/api/public/pests', params) });
}

export function usePest(slug) {
  return useQuery({
    queryKey: ['pest', slug],
    queryFn: () => api.get(`/api/public/pests/${slug}`),
    enabled: Boolean(slug),
  });
}

export function useServices(params) {
  return useQuery({ queryKey: ['services', params], queryFn: () => api.get('/api/public/services', params) });
}

export function useService(slug) {
  return useQuery({
    queryKey: ['service', slug],
    queryFn: () => api.get(`/api/public/services/${slug}`),
    enabled: Boolean(slug),
  });
}

export function useLocations() {
  return useQuery({ queryKey: ['locations'], queryFn: () => api.get('/api/public/locations') });
}

export function useLocation(slug) {
  return useQuery({
    queryKey: ['location', slug],
    queryFn: () => api.get(`/api/public/locations/${slug}`),
    enabled: Boolean(slug),
  });
}

export function useBlogCategories() {
  return useQuery({ queryKey: ['blog-categories'], queryFn: () => api.get('/api/public/blog-categories') });
}

export function useBlogPosts(params) {
  return useQuery({ queryKey: ['blog-posts', params], queryFn: () => api.get('/api/public/blog-posts', params) });
}

export function useBlogPost(slug) {
  return useQuery({
    queryKey: ['blog-post', slug],
    queryFn: () => api.get(`/api/public/blog-posts/${slug}`),
    enabled: Boolean(slug),
  });
}

export function useFaqs(params) {
  return useQuery({ queryKey: ['faqs', params], queryFn: () => api.get('/api/public/faqs', params) });
}

export function useTestimonials(params) {
  return useQuery({ queryKey: ['testimonials', params], queryFn: () => api.get('/api/public/testimonials', params) });
}

export function useBanners(page = 'home') {
  return useQuery({ queryKey: ['banners', page], queryFn: () => api.get('/api/public/banners', { page }) });
}

export function useGalleryImages(params) {
  return useQuery({ queryKey: ['gallery', params], queryFn: () => api.get('/api/public/gallery', params) });
}

export function useStats() {
  return useQuery({ queryKey: ['stats'], queryFn: () => api.get('/api/public/stats') });
}

export function usePage(slug) {
  return useQuery({
    queryKey: ['page', slug],
    queryFn: () => api.get(`/api/public/pages/${slug}`),
    enabled: Boolean(slug),
  });
}
