import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Box, Lock, Mail, ShieldAlert } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useReducedMotion } from '@/hooks/useMotion';

export default function AdminLoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const reduced = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error: err } = await signIn(email.trim(), password);
    setLoading(false);
    if (err) {
      setError(err === 'Invalid login credentials' ? 'Incorrect email or password.' : err);
      return;
    }
    navigate('/admin', { replace: true });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink-950 px-4">
      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 45% at 20% 25%, rgba(59,130,246,0.25), transparent 60%), radial-gradient(ellipse 45% 40% at 80% 70%, rgba(217,70,239,0.2), transparent 60%)',
          }}
        />
      )}
      <div className="relative w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 font-display text-xl font-semibold text-ink-50">
          <Box className="h-6 w-6 text-brass-500" strokeWidth={1.8} />
          Aurel
        </Link>
        <div className="rounded-3xl border border-ink-50/10 bg-ink-900/80 p-8 shadow-2xl backdrop-blur">
          <h1 className="font-display text-2xl font-semibold text-ink-50">Studio admin</h1>
          <p className="mt-1 text-sm text-ink-400">Sign in to manage the showroom.</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="admin-email" className="label text-ink-400">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input border-ink-50/10 bg-ink-950/60 pl-11 text-ink-50 placeholder-ink-600"
                  placeholder="you@studio.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className="label text-ink-400">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input border-ink-50/10 bg-ink-950/60 pl-11 text-ink-50 placeholder-ink-600"
                  placeholder="Your password"
                />
              </div>
            </div>
            {error && (
              <div className="flex items-start gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}
            <button type="submit" disabled={loading} className="btn-accent w-full">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
