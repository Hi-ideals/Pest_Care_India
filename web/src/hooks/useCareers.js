import { useMutation } from '@tanstack/react-query';
import { api } from '../lib/api.js';

export function useCreateApplication() {
  return useMutation({
    mutationFn: (formData) => api.postForm('/api/public/careers', formData),
  });
}
