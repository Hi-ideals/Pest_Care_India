import { useRef, useState } from 'react';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { Trash2, Upload, FolderOpen } from 'lucide-react';
import { toast } from 'sonner';
import { adminApi, API_URL } from '../lib/adminApi.js';
import { TINTS } from '../config/nav.js';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Spinner, ErrorState, EmptyState } from '../../components/ui/QueryState.jsx';

function assetUrl(path) {
  if (!path) return null;
  return path.startsWith('http') ? path : `${API_URL}${path}`;
}

export default function MediaLibrary() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const fileInputRef = useRef(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['admin-media', page, search],
    queryFn: () => adminApi.get('/api/admin/media', { page, pageSize: 24, search }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => adminApi.del(`/api/admin/media/${id}`),
    onSuccess: () => {
      toast.success('File deleted');
      queryClient.invalidateQueries({ queryKey: ['admin-media'] });
    },
    onError: (err) => toast.error(err.message),
  });

  const uploadMutation = useMutation({
    mutationFn: (file) => {
      const formData = new FormData();
      formData.append('file', file);
      return adminApi.post('/api/admin/media', formData);
    },
    onSuccess: () => {
      toast.success('File uploaded');
      queryClient.invalidateQueries({ queryKey: ['admin-media'] });
    },
    onError: (err) => toast.error(err.message),
  });

  function handleUpload(e) {
    const file = e.target.files?.[0];
    if (file) uploadMutation.mutate(file);
    e.target.value = '';
  }

  function copyUrl(url) {
    navigator.clipboard?.writeText(assetUrl(url));
    toast.success('URL copied');
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${TINTS.fuchsia.bg}`}>
            <FolderOpen className={`h-5 w-5 ${TINTS.fuchsia.text}`} />
          </span>
          <h1 className="font-heading text-2xl font-bold text-slate-800">Media Library</h1>
        </div>
        <div>
          <input ref={fileInputRef} type="file" accept="image/*,application/pdf" className="hidden" onChange={handleUpload} />
          <Button variant="primary" onClick={() => fileInputRef.current?.click()} disabled={uploadMutation.isPending}>
            <Upload className="h-4 w-4" /> {uploadMutation.isPending ? 'Uploading...' : 'Upload'}
          </Button>
        </div>
      </div>

      <Input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        placeholder="Search by filename or alt text..."
        className="mb-4 max-w-xs"
      />

      {isLoading && <Spinner />}
      {isError && <ErrorState />}
      {data && data.items.length === 0 && <EmptyState message="No media uploaded yet." />}

      {data && data.items.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {data.items.map((media) => (
            <Card key={media.id} className="overflow-hidden">
              <button
                type="button"
                className="aspect-square w-full bg-slate-50"
                onClick={() => copyUrl(media.url)}
                title="Click to copy URL"
              >
                <img src={assetUrl(media.url)} alt={media.alt || ''} className="h-full w-full object-cover" />
              </button>
              <div className="flex items-center justify-between gap-2 p-2">
                <p className="truncate text-xs text-slate-500" title={media.originalName}>
                  {media.originalName}
                </p>
                <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(media.id)} aria-label="Delete">
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {data && data.totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </Button>
          <span className="text-sm text-slate-500">
            Page {data.page} of {data.totalPages}
          </span>
          <Button variant="outline" size="sm" disabled={page >= data.totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
