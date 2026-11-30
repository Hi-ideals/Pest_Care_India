import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useSiteSettings } from '../../hooks/useSite.js';
import { assetUrl } from '../../lib/assetUrl.js';
import { Button } from '../../components/ui/Button.jsx';
import { Input, Label } from '../../components/ui/Input.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const { data: settings } = useSiteSettings();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) return <Navigate to={location.state?.from || '/admin'} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const logoSrc = assetUrl(settings?.logoUrl);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-blue-dark via-brand-blue to-brand-green-dark p-12 text-white lg:flex">
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative flex items-center gap-3">
          <div className="rounded-xl bg-white p-2 shadow-lg">
            {logoSrc && <img src={logoSrc} alt="" className="h-10 w-auto" />}
          </div>
          <span className="font-heading text-xl font-bold">{settings?.siteName || 'Pest Care India'}</span>
        </div>

        <div className="relative max-w-sm">
          <h1 className="font-heading text-4xl font-extrabold leading-tight">Manage your website, your way.</h1>
          <p className="mt-4 text-blue-100">
            Update pests, services, leads, banners and every other piece of content on the public site from one place.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {['Draft & publish controls', 'Role-based access for your team', 'Real-time lead tracking'].map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-brand-orange" /> {point}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-blue-200">© {new Date().getFullYear()} {settings?.siteName || 'Pest Care India'}</p>
      </div>

      <div className="flex w-full items-center justify-center p-6 lg:w-1/2">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            {logoSrc && <img src={logoSrc} alt="" className="h-12 w-auto" />}
            <span className="font-heading text-lg font-bold text-brand-blue-dark">{settings?.siteName || 'Pest Care India'}</span>
          </div>

          <h2 className="font-heading text-2xl font-bold text-brand-blue-dark">Welcome back</h2>
          <p className="mt-1 text-sm text-slate-500">Sign in to the admin dashboard.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" />
              </div>
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
            <Button type="submit" variant="primary" className="h-11 w-full rounded-full text-base" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
