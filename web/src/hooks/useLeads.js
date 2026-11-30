import { useMutation } from '@tanstack/react-query';
import { api } from '../lib/api.js';

export function useCreateLead() {
  return useMutation({
    mutationFn: (data) => api.post('/api/public/leads', data),
  });
}
