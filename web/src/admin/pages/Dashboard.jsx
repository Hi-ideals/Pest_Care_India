import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Bug, Wrench, MapPin, Newspaper, Quote, Inbox, FileWarning, Sparkles } from 'lucide-react';
import { adminApi } from '../lib/adminApi.js';
import { cn } from '../../lib/cn.js';
import { useAuth } from '../context/AuthContext.jsx';
import { TINTS } from '../config/nav.js';
import { Card, CardContent } from '../../components/ui/Card.jsx';
import { Spinner } from '../../components/ui/QueryState.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

const STAT_CARDS = [
  { key: 'totalLeads', label: 'Total Leads', icon: Inbox, to: '/admin/leads', roles: ['SUPER_ADMIN', 'SALES'], tint: 'blue' },
  { key: 'newLeads', label: 'New Leads', icon: Sparkles, to: '/admin/leads', roles: ['SUPER_ADMIN', 'SALES'], tint: 'amber' },
  { key: 'pests', label: 'Pests', icon: Bug, to: '/admin/pests', roles: ['SUPER_ADMIN', 'EDITOR'], tint: 'red' },
  { key: 'services', label: 'Services', icon: Wrench, to: '/admin/services', roles: ['SUPER_ADMIN', 'EDITOR'], tint: 'sky' },
  { key: 'locations', label: 'Locations', icon: MapPin, to: '/admin/locations', roles: ['SUPER_ADMIN', 'EDITOR'], tint: 'green' },
  { key: 'blogPosts', label: 'Blog Posts', icon: Newspaper, to: '/admin/blog', roles: ['SUPER_ADMIN', 'EDITOR'], tint: 'orange' },
  { key: 'testimonials', label: 'Testimonials', icon: Quote, to: '/admin/testimonials', roles: ['SUPER_ADMIN', 'EDITOR'], tint: 'pink' },
  { key: 'draftContent', label: 'Drafts Pending Review', icon: FileWarning, to: '/admin/pages', roles: ['SUPER_ADMIN', 'EDITOR'], tint: 'purple' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => adminApi.get('/api/admin/dashboard'),
  });

  const cards = STAT_CARDS.filter((c) => c.roles.includes(user.role));

  return (
    <div>
      <div className="mb-6 rounded-2xl bg-gradient-to-r from-brand-blue-dark via-brand-blue to-brand-green-dark p-6 text-white shadow-lg">
        <h1 className="font-heading text-2xl font-bold">Welcome, {user.name} 👋</h1>
        <p className="mt-1 text-sm text-blue-50/90">Here's what's happening on the Pest Care India website.</p>
      </div>

      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {cards.map((card) => {
              const tint = TINTS[card.tint] || TINTS.blue;
              return (
                <Link key={card.key} to={card.to}>
                  <Card className="card-hover overflow-hidden p-0">
                    <div className={cn('h-1.5', tint.solid)} />
                    <div className="p-5">
                      <span className={cn('mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl', tint.bg)}>
                        <card.icon className={cn('h-5 w-5', tint.text)} />
                      </span>
                      <p className="font-heading text-2xl font-extrabold text-slate-800">{data?.counts?.[card.key] ?? 0}</p>
                      <p className="text-sm text-slate-500">{card.label}</p>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>

          {(user.role === 'SUPER_ADMIN' || user.role === 'SALES') && (
            <Card>
              <CardContent>
                <h2 className="font-heading mb-4 text-lg font-bold text-slate-800">Recent Leads</h2>
                <div className="space-y-2">
                  {data?.recentLeads?.length ? (
                    data.recentLeads.map((lead) => (
                      <div key={lead.id} className="flex items-center justify-between border-b border-slate-100 py-2 text-sm last:border-0">
                        <div>
                          <p className="font-semibold text-slate-700">{lead.name}</p>
                          <p className="text-slate-400">{lead.phone}</p>
                        </div>
                        <Badge variant={lead.status === 'NEW' ? 'info' : 'default'}>{lead.status}</Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">No leads yet.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
