import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Download, MessageSquarePlus, Inbox } from 'lucide-react';
import { toast } from 'sonner';
import { adminApi, getToken, API_URL } from '../lib/adminApi.js';
import { TINTS } from '../config/nav.js';
import { Button } from '../../components/ui/Button.jsx';
import { Input, Select, Textarea } from '../../components/ui/Input.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Table, Thead, Tbody, Tr, Th, Td } from '../../components/ui/Table.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Dialog, DialogContent } from '../../components/ui/Dialog.jsx';
import { Spinner, ErrorState, EmptyState } from '../../components/ui/QueryState.jsx';

const STATUS_OPTIONS = ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'];
const STATUS_VARIANT = { NEW: 'info', CONTACTED: 'warning', QUALIFIED: 'warning', CONVERTED: 'success', LOST: 'danger' };

async function downloadCsv(status) {
  const token = getToken();
  const qs = status ? `?status=${status}` : '';
  const res = await fetch(`${API_URL}/api/admin/leads/export.csv${qs}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    toast.error('Failed to export CSV');
    return;
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'leads.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export default function LeadsAdmin() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['admin-leads', page, status, search],
    queryFn: () => adminApi.get('/api/admin/leads', { page, pageSize: 15, status, search }),
  });

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ['admin-leads'] });
  }

  const statusMutation = useMutation({
    mutationFn: ({ id, newStatus }) => adminApi.put(`/api/admin/leads/${id}`, { status: newStatus }),
    onSuccess: (lead) => {
      toast.success('Status updated');
      invalidate();
      setSelectedLead(lead);
    },
    onError: (err) => toast.error(err.message),
  });

  const noteMutation = useMutation({
    mutationFn: ({ id, note }) => adminApi.post(`/api/admin/leads/${id}/notes`, { note }),
    onSuccess: (lead) => {
      toast.success('Note added');
      invalidate();
      setSelectedLead(lead);
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${TINTS.blue.bg}`}>
            <Inbox className={`h-5 w-5 ${TINTS.blue.text}`} />
          </span>
          <h1 className="font-heading text-2xl font-bold text-slate-800">Leads</h1>
        </div>
        <Button variant="outline" onClick={() => downloadCsv(status)}>
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <Input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by name, phone, email..."
          className="max-w-xs"
        />
        <Select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="max-w-[160px]"
        >
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </div>

      <Card>
        {isLoading && <Spinner />}
        {isError && <ErrorState />}
        {data && data.items.length === 0 && <EmptyState message="No leads yet." />}
        {data && data.items.length > 0 && (
          <Table>
            <Thead className={TINTS.blue.bg}>
              <Tr>
                <Th>Name</Th>
                <Th>Phone</Th>
                <Th>Service</Th>
                <Th>Source</Th>
                <Th>Status</Th>
                <Th>Received</Th>
                <Th className="text-right">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.items.map((lead) => (
                <Tr key={lead.id}>
                  <Td>{lead.name}</Td>
                  <Td>{lead.phone}</Td>
                  <Td>{lead.service?.name || '—'}</Td>
                  <Td>{lead.source.replace(/_/g, ' ')}</Td>
                  <Td>
                    <Badge variant={STATUS_VARIANT[lead.status]}>{lead.status}</Badge>
                  </Td>
                  <Td>{new Date(lead.createdAt).toLocaleDateString()}</Td>
                  <Td className="text-right">
                    <Button variant="outline" size="sm" onClick={() => setSelectedLead(lead)}>
                      View
                    </Button>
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

      <Dialog open={Boolean(selectedLead)} onOpenChange={(open) => !open && setSelectedLead(null)}>
        {selectedLead && (
          <LeadDetail
            lead={selectedLead}
            onStatusChange={(newStatus) => statusMutation.mutate({ id: selectedLead.id, newStatus })}
            onAddNote={(note) => noteMutation.mutate({ id: selectedLead.id, note })}
            isSaving={statusMutation.isPending || noteMutation.isPending}
          />
        )}
      </Dialog>
    </div>
  );
}

function LeadDetail({ lead, onStatusChange, onAddNote, isSaving }) {
  const [note, setNote] = useState('');

  function handleAddNote(e) {
    e.preventDefault();
    if (!note.trim()) return;
    onAddNote(note.trim());
    setNote('');
  }

  return (
    <DialogContent title={lead.name} description={lead.phone}>
      <div className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs uppercase text-slate-400">Email</p>
            <p>{lead.email || '—'}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-400">Property Type</p>
            <p>{lead.propertyType}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-400">Service</p>
            <p>{lead.service?.name || '—'}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-400">Location</p>
            <p>{lead.location?.name || '—'}</p>
          </div>
        </div>

        {lead.message && (
          <div>
            <p className="text-xs uppercase text-slate-400">Message</p>
            <p className="mt-1 rounded-md bg-slate-50 p-2">{lead.message}</p>
          </div>
        )}

        <div>
          <p className="mb-1 text-xs uppercase text-slate-400">Status</p>
          <Select value={lead.status} onChange={(e) => onStatusChange(e.target.value)} disabled={isSaving}>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <p className="mb-2 text-xs uppercase text-slate-400">Notes</p>
          <div className="max-h-40 space-y-2 overflow-y-auto">
            {lead.notes?.length ? (
              lead.notes.map((n) => (
                <div key={n.id} className="rounded-md border border-slate-100 p-2">
                  <p>{n.note}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {n.author?.name || 'System'} · {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-slate-400">No notes yet.</p>
            )}
          </div>

          <form onSubmit={handleAddNote} className="mt-3 flex gap-2">
            <Textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note..."
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={isSaving} aria-label="Add note">
              <MessageSquarePlus className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </DialogContent>
  );
}
