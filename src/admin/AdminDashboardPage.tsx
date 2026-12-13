import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Eye,
  FolderOpen,
  Inbox,
  LogOut,
  RefreshCw,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAuth } from '@/lib/auth';
import {
  fetchActivity,
  fetchCategories,
  fetchEnquiries,
  fetchEvents,
  fetchProducts,
} from '@/lib/data';
import type { AdminActivity, Category, Enquiry, Product, ProductEvent } from '@/lib/types';
import { ENQUIRY_STATUS_LABELS } from '@/lib/types';
import AdminBackground3D from '@/admin/AdminBackground3D';
import TiltCard from '@/admin/TiltCard';

interface StatDef {
  label: string;
  value: number | string;
  icon: typeof Eye;
  gradient: string;
  glow: string;
}

export default function AdminDashboardPage() {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [events, setEvents] = useState<ProductEvent[]>([]);
  const [activity, setActivity] = useState<AdminActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;
    (async () => {
      try {
        const [p, c, e, ev, a] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
          fetchEnquiries(),
          fetchEvents(),
          fetchActivity(),
        ]);
        setProducts(p);
        setCategories(c);
        setEnquiries(e);
        setEvents(ev);
        setActivity(a);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [isAdmin]);

  const stats: StatDef[] = useMemo(
    () => [
      {
        label: 'Products',
        value: products.length,
        icon: Box,
        gradient: 'from-blue-500 to-indigo-600',
        glow: 'rgba(59,130,246,0.3)',
      },
      {
        label: 'Categories',
        value: categories.length,
        icon: FolderOpen,
        gradient: 'from-fuchsia-500 to-purple-600',
        glow: 'rgba(217,70,239,0.3)',
      },
      {
        label: 'Enquiries',
        value: enquiries.length,
        icon: Inbox,
        gradient: 'from-cyan-400 to-blue-600',
        glow: 'rgba(34,211,238,0.3)',
      },
      {
        label: 'Product views',
        value: events.filter((e) => e.kind === 'view').length,
        icon: Eye,
        gradient: 'from-violet-500 to-fuchsia-600',
        glow: 'rgba(139,92,246,0.3)',
      },
    ],
    [products, categories, enquiries, events]
  );

  const enquiriesChart = useMemo(() => {
    const days: { day: string; count: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      days.push({
        day: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        count: enquiries.filter((e) => e.created_at.slice(0, 10) === key).length,
      });
    }
    return days;
  }, [enquiries]);

  const topProductsChart = useMemo(() => {
    const counts = new Map<string, number>();
    events
      .filter((e) => e.kind === 'view' && e.product_id)
      .forEach((e) => counts.set(e.product_id!, (counts.get(e.product_id!) ?? 0) + 1));
    return [...counts.entries()]
      .map(([id, count]) => ({ name: products.find((p) => p.id === id)?.name ?? 'Unknown', count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [events, products]);

  if (authLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-950">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-800 border-t-brass-500" />
      </div>
    );
  }

  if (!authLoading && !isAdmin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ink-950 px-4 text-center">
        <div className="rounded-full bg-red-500/10 p-4">
          <TrendingUp className="h-8 w-8 text-red-400" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-semibold text-ink-50">Access restricted</h1>
        <p className="mt-2 max-w-sm text-sm text-ink-400">
          This area is for studio administrators. Your account does not have admin access.
        </p>
        <Link to="/" className="btn-ghost-light mt-8">
          Back to showroom
        </Link>
      </div>
    );
  }

  const chartTooltipStyle = {
    backgroundColor: '#1b1917',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: '#f6f5f3',
    fontSize: '12px',
  };

  return (
    <div className="relative min-h-screen bg-ink-950 text-ink-50">
      <AdminBackground3D />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Studio dashboard</p>
            <h1 className="mt-1 font-display text-3xl font-semibold">Overview</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-ink-400 sm:block">{user.email}</span>
            <Link to="/" className="btn-ghost-light !px-4 !py-2 text-xs">
              View site
            </Link>
            <button onClick={() => signOut()} className="btn-ghost-light !px-4 !py-2 text-xs">
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-8 rounded-2xl bg-red-500/10 p-4 text-sm text-red-300">
            Could not load dashboard data. Please refresh the page.
          </div>
        )}

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-800 border-t-cyan-400" />
          </div>
        ) : (
          <>
            {/* Stat cards with 3D tilt */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <TiltCard key={s.label} glowColor={s.glow}>
                  <div className="relative overflow-hidden rounded-2xl border border-ink-50/10 bg-ink-900/70 p-6 backdrop-blur">
                    <div
                      className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${s.gradient} opacity-20 blur-2xl`}
                    />
                    <div
                      className={`inline-flex rounded-xl bg-gradient-to-br ${s.gradient} p-3 shadow-lg`}
                    >
                      <s.icon className="h-5 w-5 text-white" />
                    </div>
                    <p className="mt-4 text-sm text-ink-400">{s.label}</p>
                    <p className="mt-1 font-display text-3xl font-semibold">{s.value}</p>
                  </div>
                </TiltCard>
              ))}
            </div>

            {/* Charts */}
            <div className="mt-8 grid gap-6 lg:grid-cols-5">
              <TiltCard className="lg:col-span-3" glowColor="rgba(59,130,246,0.2)">
                <div className="h-full rounded-2xl border border-ink-50/10 bg-ink-900/70 p-6 backdrop-blur">
                  <h2 className="font-display text-lg font-semibold">Enquiries - last 14 days</h2>
                  {enquiriesChart.every((d) => d.count === 0) ? (
                    <div className="flex h-64 flex-col items-center justify-center text-center">
                      <Inbox className="h-8 w-8 text-ink-700" />
                      <p className="mt-3 text-sm text-ink-500">
                        No enquiries yet. New enquiries will chart here as they arrive.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6 h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={enquiriesChart}>
                          <defs>
                            <linearGradient id="enqGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.6} />
                              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                          <XAxis dataKey="day" tick={{ fill: '#8d8172', fontSize: 11 }} axisLine={false} tickLine={false} interval={3} />
                          <YAxis tick={{ fill: '#8d8172', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} width={28} />
                          <Tooltip contentStyle={chartTooltipStyle} />
                          <Area type="monotone" dataKey="count" stroke="#22d3ee" strokeWidth={2} fill="url(#enqGrad)" name="Enquiries" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </TiltCard>

              <TiltCard className="lg:col-span-2" glowColor="rgba(217,70,239,0.2)">
                <div className="h-full rounded-2xl border border-ink-50/10 bg-ink-900/70 p-6 backdrop-blur">
                  <h2 className="font-display text-lg font-semibold">Most viewed pieces</h2>
                  {topProductsChart.length === 0 ? (
                    <div className="flex h-64 flex-col items-center justify-center text-center">
                      <Eye className="h-8 w-8 text-ink-700" />
                      <p className="mt-3 text-sm text-ink-500">
                        No product views recorded yet. Views appear here as visitors browse.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6 h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={topProductsChart} layout="vertical" margin={{ left: 10 }}>
                          <defs>
                            <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#8b5cf6" />
                              <stop offset="100%" stopColor="#d946ef" />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="rgba(255,255,255,0.06)" horizontal={false} />
                          <XAxis type="number" tick={{ fill: '#8d8172', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                          <YAxis type="category" dataKey="name" tick={{ fill: '#d4cec6', fontSize: 11 }} axisLine={false} tickLine={false} width={120} />
                          <Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                          <Bar dataKey="count" fill="url(#barGrad)" radius={[0, 8, 8, 0]} name="Views" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </TiltCard>
            </div>

            {/* Recent enquiries + activity */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-ink-50/10 bg-ink-900/70 p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">Recent enquiries</h2>
                  <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-medium text-cyan-300">
                    {enquiries.filter((e) => e.status === 'new').length} new
                  </span>
                </div>
                {enquiries.length === 0 ? (
                  <p className="mt-6 text-sm text-ink-500">No enquiries yet.</p>
                ) : (
                  <ul className="mt-4 divide-y divide-ink-50/5">
                    {enquiries.slice(0, 5).map((e) => (
                      <li key={e.id} className="flex items-center justify-between gap-4 py-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{e.name}</p>
                          <p className="truncate text-xs text-ink-500">
                            {products.find((p) => p.id === e.product_id)?.name ?? 'General enquiry'}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                            e.status === 'new'
                              ? 'bg-cyan-500/15 text-cyan-300'
                              : e.status === 'closed'
                                ? 'bg-ink-50/10 text-ink-400'
                                : 'bg-fuchsia-500/15 text-fuchsia-300'
                          }`}
                        >
                          {ENQUIRY_STATUS_LABELS[e.status]}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-2xl border border-ink-50/10 bg-ink-900/70 p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">Activity log</h2>
                  <RefreshCw className="h-4 w-4 text-ink-600" />
                </div>
                {activity.length === 0 ? (
                  <p className="mt-6 text-sm text-ink-500">No admin changes recorded yet.</p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {activity.slice(0, 5).map((a) => (
                      <li key={a.id} className="flex items-start gap-3 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-fuchsia-400" />
                        <div>
                          <p className="text-ink-200">
                            {a.action} <span className="text-ink-400">{a.entity}</span>
                          </p>
                          <p className="text-xs text-ink-600">
                            {a.actor} - {new Date(a.created_at).toLocaleString()}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
