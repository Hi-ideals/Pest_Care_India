import { useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { adminApi, API_URL } from '../lib/adminApi.js';
import { Dialog, DialogContent, DialogTrigger } from '../../components/ui/Dialog.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Spinner } from '../../components/ui/QueryState.jsx';

function assetUrl(path) {
  if (!path) return null;
  return path.startsWith('http') ? path : `${API_URL}${path}`;
}

export function MediaPicker({ value, onChange, label = 'Image' }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      <div className="flex items-center gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-50">
          {value && <img src={assetUrl(value)} alt="" className="h-full w-full object-cover" />}
        </div>
        <Input value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="/uploads/... or https://" />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button type="button" variant="outline" size="sm">
              Browse
            </Button>
          </DialogTrigger>
          <DialogContent title="Media Library" className="max-w-2xl">
            <MediaBrowser
              onSelect={(url) => {
                onChange(url);
                setOpen(false);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function MediaBrowser({ onSelect }) {
  const fileInputRef = useRef(null);
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['admin-media-picker'],
    queryFn: () => adminApi.get('/api/admin/media', { pageSize: 60 }),
  });

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const media = await adminApi.post('/api/admin/media', formData);
      await queryClient.invalidateQueries({ queryKey: ['admin-media-picker'] });
      toast.success('Image uploaded');
      onSelect(media.url);
    } catch (err) {
      toast.error(err.message);
    } finally {
      e.target.value = '';
    }
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        <Button type="button" size="sm" onClick={() => fileInputRef.current?.click()}>
          Upload New
        </Button>
      </div>

      {isLoading && <Spinner />}

      <div className="grid max-h-96 grid-cols-4 gap-3 overflow-y-auto">
        {data?.items?.map((media) => (
          <button
            key={media.id}
            type="button"
            onClick={() => onSelect(media.url)}
            className="aspect-square overflow-hidden rounded-md border border-slate-200 bg-slate-50 hover:ring-2 hover:ring-brand-blue"
          >
            <img src={assetUrl(media.url)} alt={media.alt || ''} className="h-full w-full object-cover" />
          </button>
        ))}
        {data?.items?.length === 0 && <p className="col-span-4 py-8 text-center text-sm text-slate-500">No media yet.</p>}
      </div>
    </div>
  );
}
