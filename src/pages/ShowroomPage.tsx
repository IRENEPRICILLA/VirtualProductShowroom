import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { fetchCategories, fetchProducts } from '@/lib/data';
import type { Category, Product } from '@/lib/types';
import ProductCard from '@/components/ProductCard';

type SortKey = 'featured' | 'newest' | 'name' | 'price_asc' | 'price_desc';

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'name', label: 'Name A-Z' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
];

export default function ShowroomPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortKey>('featured');
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [visible, setVisible] = useState(8);

  const categorySlug = searchParams.get('category') ?? 'all';

  useEffect(() => {
    (async () => {
      try {
        const [p, c] = await Promise.all([fetchProducts({ onlyPublished: true }), fetchCategories()]);
        setProducts(p);
        setCategories(c);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    let list = products.filter((p) => categorySlug === 'all' || categories.find((c) => c.id === p.category_id)?.slug === categorySlug);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q) ||
          p.full_description.toLowerCase().includes(q)
      );
    }
    if (maxPrice != null) {
      list = list.filter((p) => p.price != null && p.price <= maxPrice);
    }
    switch (sort) {
      case 'featured':
        list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
      case 'newest':
        list = [...list].sort((a, b) => b.created_at.localeCompare(a.created_at));
        break;
      case 'name':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price_asc':
        list = [...list].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
        break;
      case 'price_desc':
        list = [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
        break;
    }
    return list;
  }, [products, categories, categorySlug, search, sort, maxPrice]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-brass-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Could not load the collection</h1>
        <p className="mt-3 text-ink-500">Please refresh the page and try again.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold">The collection</h1>
      <p className="mt-2 text-ink-500">Every piece, ready to inspect in 3D.</p>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisible(8);
            }}
            placeholder="Search pieces and descriptions"
            aria-label="Search products"
            className="input pl-11"
          />
        </div>
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="h-4 w-4 text-ink-400" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort products"
            className="input w-auto"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <select
            value={maxPrice ?? ''}
            onChange={(e) => {
              setMaxPrice(e.target.value ? Number(e.target.value) : null);
              setVisible(8);
            }}
            aria-label="Filter by price"
            className="input w-auto"
          >
            <option value="">Any price</option>
            <option value="500">Under $500</option>
            <option value="1000">Under $1,000</option>
            <option value="2000">Under $2,000</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setSearchParams({})}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            categorySlug === 'all' ? 'bg-ink-900 text-ink-50' : 'border border-ink-200 text-ink-600 hover:border-ink-900'
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSearchParams({ category: c.slug })}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              categorySlug === c.slug ? 'bg-ink-900 text-ink-50' : 'border border-ink-200 text-ink-600 hover:border-ink-900'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-ink-200 py-20 text-center">
          <p className="font-display text-xl font-semibold">No pieces match</p>
          <p className="mt-2 text-sm text-ink-500">Try a different search or clear the filters.</p>
          <button
            onClick={() => {
              setSearch('');
              setMaxPrice(null);
              setSearchParams({});
            }}
            className="btn-ghost mt-6"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.slice(0, visible).map((p) => (
              <ProductCard key={p.id} product={p} categoryName={categories.find((c) => c.id === p.category_id)?.name} />
            ))}
          </div>
          {visible < filtered.length && (
            <div className="mt-12 text-center">
              <button onClick={() => setVisible((v) => v + 8)} className="btn-primary">
                Load more ({filtered.length - visible} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
