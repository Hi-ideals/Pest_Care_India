import { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Palette, Phone, Share2, Search, Settings } from 'lucide-react';
import { adminApi } from '../lib/adminApi.js';
import { TINTS } from '../config/nav.js';
import { cn } from '../../lib/cn.js';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card.jsx';
import { Input, Label, Textarea } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Spinner } from '../../components/ui/QueryState.jsx';
import { MediaPicker } from '../components/MediaPicker.jsx';

const FIELD_GROUPS = [
  {
    title: 'Branding',
    icon: Palette,
    tint: 'orange',
    fields: [
      ['siteName', 'Site Name', 'text'],
      ['tagline', 'Tagline', 'text'],
    ],
  },
  {
    title: 'Contact Details',
    icon: Phone,
    tint: 'green',
    fields: [
      ['phonePrimary', 'Primary Phone', 'text'],
      ['phoneSecondary', 'Secondary Phone', 'text'],
      ['whatsappNumber', 'WhatsApp Number', 'text', 'Include country code, e.g. 916364469651'],
      ['email', 'Email', 'text'],
      ['address', 'Address', 'textarea'],
      ['city', 'City', 'text'],
      ['state', 'State', 'text'],
      ['pincode', 'Pincode', 'text'],
      ['mapEmbedUrl', 'Google Maps Embed URL', 'text'],
    ],
  },
  {
    title: 'Social Links',
    icon: Share2,
    tint: 'purple',
    fields: [
      ['facebookUrl', 'Facebook URL', 'text'],
      ['instagramUrl', 'Instagram URL', 'text'],
      ['twitterUrl', 'Twitter URL', 'text'],
      ['linkedinUrl', 'LinkedIn URL', 'text'],
      ['youtubeUrl', 'YouTube URL', 'text'],
    ],
  },
  {
    title: 'Default SEO',
    icon: Search,
    tint: 'sky',
    fields: [
      ['defaultMetaTitle', 'Default Meta Title', 'text'],
      ['defaultMetaDescription', 'Default Meta Description', 'textarea'],
      ['googleAnalyticsId', 'Google Analytics ID', 'text'],
    ],
  },
];

export default function SiteSettings() {
  const queryClient = useQueryClient();
  const [values, setValues] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-site-settings'],
    queryFn: () => adminApi.get('/api/admin/site-settings'),
  });

  useEffect(() => {
    if (data) setValues(data);
  }, [data]);

  const mutation = useMutation({
    mutationFn: (payload) => adminApi.put('/api/admin/site-settings', payload),
    onSuccess: () => {
      toast.success('Site settings updated');
      queryClient.invalidateQueries({ queryKey: ['admin-site-settings'] });
    },
    onError: (err) => toast.error(err.message),
  });

  if (isLoading || !values) return <Spinner />;

  function setField(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { id, updatedAt, ...payload } = values;
    mutation.mutate(payload);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl', TINTS.rose.bg)}>
            <Settings className={cn('h-5 w-5', TINTS.rose.text)} />
          </span>
          <h1 className="font-heading text-2xl font-bold text-slate-800">Site Settings</h1>
        </div>
        <Button type="submit" variant="primary" disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <Card className="overflow-hidden">
        <div className={cn('h-1.5', TINTS.rose.solid)} />
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className={cn('h-4 w-4', TINTS.rose.text)} /> Logo &amp; Favicon
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <MediaPicker label="Logo" value={values.logoUrl} onChange={(v) => setField('logoUrl', v)} />
          <MediaPicker label="Favicon" value={values.faviconUrl} onChange={(v) => setField('faviconUrl', v)} />
        </CardContent>
      </Card>

      {FIELD_GROUPS.map((group) => {
        const tint = TINTS[group.tint] || TINTS.blue;
        return (
        <Card key={group.title} className="overflow-hidden">
          <div className={cn('h-1.5', tint.solid)} />
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <group.icon className={cn('h-4 w-4', tint.text)} /> {group.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {group.fields.map(([name, label, type, help]) => (
              <div key={name} className={type === 'textarea' ? 'sm:col-span-2' : ''}>
                <Label htmlFor={name}>{label}</Label>
                {type === 'textarea' ? (
                  <Textarea id={name} rows={3} value={values[name] || ''} onChange={(e) => setField(name, e.target.value)} />
                ) : (
                  <Input id={name} value={values[name] || ''} onChange={(e) => setField(name, e.target.value)} />
                )}
                {help && <p className="mt-1 text-xs text-slate-400">{help}</p>}
              </div>
            ))}
          </CardContent>
        </Card>
        );
      })}
    </form>
  );
}
