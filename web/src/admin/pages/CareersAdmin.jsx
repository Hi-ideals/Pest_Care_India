import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FileText, Briefcase } from 'lucide-react';
import { toast } from 'sonner';
import { adminApi } from '../lib/adminApi.js';
import { TINTS } from '../config/nav.js';
import { Button } from '../../components/ui/Button.jsx';
import { Input, Select } from '../../components/ui/Input.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Table, Thead, Tbody, Tr, Th, Td } from '../../components/ui/Table.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Dialog, DialogContent } from '../../components/ui/Dialog.jsx';
import { Spinner, ErrorState, EmptyState } from '../../components/ui/QueryState.jsx';
import { assetUrl } from '../../lib/assetUrl.js';

const STATUS_OPTIONS = ['NEW', 'REVIEWED', 'SHORTLISTED', 'REJECTED', 'HIRED'];
const STATUS_VARIANT = { NEW: 'info', REVIEWED: 'warning', SHORTLISTED: 'warning', HIRED: 'success', REJECTED: 'danger' };

export default function CareersAdmin() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['admin-careers', page, status, search],
    queryFn: () => adminApi.get('/api/admin/careers', { page, pageSize: 15, status, search }),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, newStatus }) => adminApi.put(`/api/admin/careers/${id}`, { status: newStatus }),
    onSuccess: (application) => {
      toast.success('Status updated');
      queryClient.invalidateQueries({ queryKey: ['admin-careers'] });
      setSelected(application);
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${TINTS.teal.bg}`}>
          <Briefcase className={`h-5 w-5 ${TINTS.teal.text}`} />
        </span>
        <h1 className="font-heading text-2xl font-bold text-slate-800">Job Applications</h1>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <Input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by name, email, position..."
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
        {data && data.items.length === 0 && <EmptyState message="No job applications yet." />}
        {data && data.items.length > 0 && (
          <Table>
            <Thead className={TINTS.teal.bg}>
              <Tr>
                <Th>Name</Th>
                <Th>Position</Th>
                <Th>Phone</Th>
                <Th>Status</Th>
                <Th>Received</Th>
                <Th className="text-right">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.items.map((application) => (
                <Tr key={application.id}>
                  <Td>{application.name}</Td>
                  <Td>{application.position}</Td>
                  <Td>{application.phone}</Td>
                  <Td>
                    <Badge variant={STATUS_VARIANT[application.status]}>{application.status}</Badge>
                  </Td>
                  <Td>{new Date(application.createdAt).toLocaleDateString()}</Td>
                  <Td className="text-right">
                    <Button variant="outline" size="sm" onClick={() => setSelected(application)}>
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

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <ApplicationDetail
            application={selected}
            onStatusChange={(newStatus) => statusMutation.mutate({ id: selected.id, newStatus })}
            isSaving={statusMutation.isPending}
          />
        )}
      </Dialog>
    </div>
  );
}

function ApplicationDetail({ application, onStatusChange, isSaving }) {
  return (
    <DialogContent title={application.name} description={application.position}>
      <div className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs uppercase text-slate-400">Email</p>
            <p>{application.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-400">Phone</p>
            <p>{application.phone}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-400">Experience</p>
            <p>{application.experience || '—'}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-slate-400">Applied</p>
            <p>{new Date(application.createdAt).toLocaleString()}</p>
          </div>
        </div>

        {application.message && (
          <div>
            <p className="text-xs uppercase text-slate-400">Cover Message</p>
            <p className="mt-1 rounded-md bg-slate-50 p-2">{application.message}</p>
          </div>
        )}

        {application.resumeUrl && (
          <a
            href={assetUrl(application.resumeUrl)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-brand-blue hover:bg-slate-50"
          >
            <FileText className="h-4 w-4" /> View Resume
          </a>
        )}

        <div>
          <p className="mb-1 text-xs uppercase text-slate-400">Status</p>
          <Select value={application.status} onChange={(e) => onStatusChange(e.target.value)} disabled={isSaving}>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
      </div>
    </DialogContent>
  );
}
