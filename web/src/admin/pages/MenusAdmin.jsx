import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Menu as MenuIcon } from 'lucide-react';
import { toast } from 'sonner';
import { adminApi } from '../lib/adminApi.js';
import { TINTS } from '../config/nav.js';
import { Button } from '../../components/ui/Button.jsx';
import { Input, Label, Select } from '../../components/ui/Input.jsx';
import { Switch } from '../../components/ui/Switch.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Table, Thead, Tbody, Tr, Th, Td } from '../../components/ui/Table.jsx';
import { Dialog, DialogContent } from '../../components/ui/Dialog.jsx';
import { Spinner, EmptyState } from '../../components/ui/QueryState.jsx';

const LOCATIONS = [
  { value: 'header', label: 'Header Menu' },
  { value: 'footer', label: 'Footer Menu' },
];

const EMPTY_ITEM = { label: '', url: '', order: 0, openInNewTab: false, parentId: '' };

export default function MenusAdmin() {
  const [location, setLocation] = useState('header');
  const [dialogItem, setDialogItem] = useState(null); // item being created/edited, or null
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-menu', location],
    queryFn: () => adminApi.get(`/api/admin/menus/${location}`),
  });

  const flatItems = (data?.items || []).flatMap((item) => [item, ...(item.children || [])]);

  const saveMutation = useMutation({
    mutationFn: (items) => adminApi.put(`/api/admin/menus/${location}/items`, { items }),
    onSuccess: () => {
      toast.success('Menu updated');
      queryClient.invalidateQueries({ queryKey: ['admin-menu', location] });
      setDialogItem(null);
    },
    onError: (err) => toast.error(err.message),
  });

  function buildPayload(nextItems) {
    return nextItems.map(({ id, label, url, order, openInNewTab, parentId }) => ({
      id: id?.startsWith('new-') ? undefined : id,
      label,
      url,
      order: Number(order) || 0,
      openInNewTab: Boolean(openInNewTab),
      parentId: parentId || null,
    }));
  }

  function handleSave(e) {
    e.preventDefault();
    const others = flatItems.filter((i) => i.id !== dialogItem.id);
    saveMutation.mutate(buildPayload([...others, dialogItem]));
  }

  function handleDelete(item) {
    if (!window.confirm(`Remove "${item.label}" from the menu?`)) return;
    const others = flatItems.filter((i) => i.id !== item.id && i.parentId !== item.id);
    saveMutation.mutate(buildPayload(others));
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${TINTS.slate.bg}`}>
            <MenuIcon className={`h-5 w-5 ${TINTS.slate.text}`} />
          </span>
          <h1 className="font-heading text-2xl font-bold text-slate-800">Menus</h1>
        </div>
        <Button variant="primary" onClick={() => setDialogItem({ ...EMPTY_ITEM, id: `new-${Date.now()}` })}>
          <Plus className="h-4 w-4" /> New Item
        </Button>
      </div>

      <div className="mb-4 flex gap-2">
        {LOCATIONS.map((loc) => (
          <button
            key={loc.value}
            type="button"
            onClick={() => setLocation(loc.value)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
              location === loc.value
                ? 'bg-gradient-to-r from-brand-blue to-brand-blue-dark text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {loc.label}
          </button>
        ))}
      </div>

      <Card>
        {isLoading && <Spinner />}
        {!isLoading && flatItems.length === 0 && <EmptyState message="No menu items yet." />}
        {!isLoading && flatItems.length > 0 && (
          <Table>
            <Thead className={TINTS.slate.bg}>
              <Tr>
                <Th>Label</Th>
                <Th>URL</Th>
                <Th>Order</Th>
                <Th>New Tab</Th>
                <Th className="text-right">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {flatItems
                .sort((a, b) => a.order - b.order)
                .map((item) => (
                  <Tr key={item.id}>
                    <Td>{item.parentId && <span className="mr-1 text-slate-300">↳</span>}{item.label}</Td>
                    <Td>{item.url}</Td>
                    <Td>{item.order}</Td>
                    <Td>{item.openInNewTab ? 'Yes' : 'No'}</Td>
                    <Td className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setDialogItem(item)} aria-label="Edit">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(item)} aria-label="Delete">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </Td>
                  </Tr>
                ))}
            </Tbody>
          </Table>
        )}
      </Card>

      <Dialog open={Boolean(dialogItem)} onOpenChange={(open) => !open && setDialogItem(null)}>
        {dialogItem && (
          <DialogContent title={dialogItem.id?.startsWith('new-') ? 'New Menu Item' : 'Edit Menu Item'}>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <Label htmlFor="label">Label</Label>
                <Input
                  id="label"
                  required
                  value={dialogItem.label}
                  onChange={(e) => setDialogItem((i) => ({ ...i, label: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="url">URL</Label>
                <Input
                  id="url"
                  required
                  placeholder="/pests"
                  value={dialogItem.url}
                  onChange={(e) => setDialogItem((i) => ({ ...i, url: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="order">Order</Label>
                  <Input
                    id="order"
                    type="number"
                    value={dialogItem.order}
                    onChange={(e) => setDialogItem((i) => ({ ...i, order: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="parentId">Parent Item</Label>
                  <Select
                    id="parentId"
                    value={dialogItem.parentId || ''}
                    onChange={(e) => setDialogItem((i) => ({ ...i, parentId: e.target.value }))}
                  >
                    <option value="">None (top-level)</option>
                    {flatItems
                      .filter((i) => i.id !== dialogItem.id && !i.parentId)
                      .map((i) => (
                        <option key={i.id} value={i.id}>
                          {i.label}
                        </option>
                      ))}
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2">
                <Label className="mb-0">Open in new tab</Label>
                <Switch
                  checked={Boolean(dialogItem.openInNewTab)}
                  onCheckedChange={(v) => setDialogItem((i) => ({ ...i, openInNewTab: v }))}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setDialogItem(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={saveMutation.isPending}>
                  {saveMutation.isPending ? 'Saving...' : 'Save'}
                </Button>
              </div>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
