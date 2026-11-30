import { useState } from 'react';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { adminApi } from '../lib/adminApi.js';
import { cn } from '../../lib/cn.js';
import { TINTS } from '../config/nav.js';
import { Button } from '../../components/ui/Button.jsx';
import { Input, Select } from '../../components/ui/Input.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Table, Thead, Tbody, Tr, Th, Td } from '../../components/ui/Table.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Dialog, DialogContent } from '../../components/ui/Dialog.jsx';
import { Spinner, ErrorState, EmptyState } from '../../components/ui/QueryState.jsx';
import { ResourceForm } from './ResourceForm.jsx';

const STATUS_VARIANT = { PUBLISHED: 'success', DRAFT: 'warning' };

function emptyValuesFromFields(fields) {
  const values = {};
  fields.forEach((f) => {
    if (f.type === 'section') return;
    if (f.defaultValue !== undefined) values[f.name] = f.defaultValue;
    else values[f.name] = f.type === 'switch' ? false : f.type === 'tags' ? [] : '';
  });
  return values;
}

export function ResourceCrudPage({ config }) {
  const { title, icon: Icon, tint, resource, queryKey, columns, fields, hasStatus = true, searchPlaceholder, transformAfterLoad, transformBeforeSubmit } = config;
  const tintColors = TINTS[tint] || TINTS.blue;
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [dialogState, setDialogState] = useState(null); // { mode: 'create'|'edit', values, id }

  const { data, isLoading, isError } = useQuery({
    queryKey: [queryKey, page, search, status],
    queryFn: () => adminApi.get(`/api/admin/${resource}`, { page, pageSize: 10, search, status }),
  });

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: [queryKey] });
  }

  const createMutation = useMutation({
    mutationFn: (values) => adminApi.post(`/api/admin/${resource}`, values),
    onSuccess: () => {
      toast.success(`${title} created`);
      invalidate();
      setDialogState(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, values }) => adminApi.put(`/api/admin/${resource}/${id}`, values),
    onSuccess: () => {
      toast.success(`${title} updated`);
      invalidate();
      setDialogState(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => adminApi.del(`/api/admin/${resource}/${id}`),
    onSuccess: () => {
      toast.success(`${title} deleted`);
      invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  function openCreate() {
    setDialogState({ mode: 'create', values: emptyValuesFromFields(fields) });
  }

  function openEdit(row) {
    const values = emptyValuesFromFields(fields);
    fields.forEach((f) => {
      if (f.type === 'section') return;
      if (row[f.name] !== undefined && row[f.name] !== null) values[f.name] = row[f.name];
    });
    setDialogState({ mode: 'edit', id: row.id, values: transformAfterLoad ? transformAfterLoad(values, row) : values });
  }

  function handleSubmit(e) {
    e.preventDefault();
    let payload = dialogState.values;
    if (transformBeforeSubmit) {
      try {
        payload = transformBeforeSubmit(payload);
      } catch (err) {
        toast.error(err.message);
        return;
      }
    }
    if (dialogState.mode === 'create') createMutation.mutate(payload);
    else updateMutation.mutate({ id: dialogState.id, values: payload });
  }

  function handleDelete(row) {
    if (window.confirm(`Delete "${row.name || row.title || row.label}"? This cannot be undone.`)) {
      deleteMutation.mutate(row.id);
    }
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {Icon && (
            <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl', tintColors.bg)}>
              <Icon className={cn('h-5 w-5', tintColors.text)} />
            </span>
          )}
          <h1 className="font-heading text-2xl font-bold text-slate-800">{title}</h1>
        </div>
        <Button variant="primary" onClick={openCreate}>
          <Plus className="h-4 w-4" /> New
        </Button>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <Input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder={searchPlaceholder || `Search ${title.toLowerCase()}...`}
          className="max-w-xs"
        />
        {hasStatus && (
          <Select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="max-w-[160px]"
          >
            <option value="">All statuses</option>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </Select>
        )}
      </div>

      <Card>
        {isLoading && <Spinner />}
        {isError && <ErrorState />}
        {data && data.items.length === 0 && <EmptyState />}
        {data && data.items.length > 0 && (
          <Table>
            <Thead className={tintColors.bg}>
              <Tr>
                {columns.map((col) => (
                  <Th key={col.key}>{col.label}</Th>
                ))}
                <Th className="text-right">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.items.map((row) => (
                <Tr key={row.id}>
                  {columns.map((col) => (
                    <Td key={col.key}>
                      {col.key === 'status' ? (
                        <Badge variant={STATUS_VARIANT[row.status] || 'default'}>{row.status}</Badge>
                      ) : col.render ? (
                        col.render(row)
                      ) : (
                        String(row[col.key] ?? '')
                      )}
                    </Td>
                  ))}
                  <Td className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(row)} aria-label="Edit">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(row)} aria-label="Delete">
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

      {data && data.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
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

      <Dialog open={Boolean(dialogState)} onOpenChange={(open) => !open && setDialogState(null)}>
        {dialogState && (
          <DialogContent title={dialogState.mode === 'create' ? `New ${title}` : `Edit ${title}`}>
            <form onSubmit={handleSubmit}>
              <ResourceForm
                fields={fields}
                values={dialogState.values}
                mode={dialogState.mode}
                onChange={(values) => setDialogState((s) => ({ ...s, values }))}
              />
              <div className="mt-6 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setDialogState(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save'}
                </Button>
              </div>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
