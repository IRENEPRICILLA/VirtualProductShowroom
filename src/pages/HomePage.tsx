import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, ChevronRight, Sparkles } from 'lucide-react';
import { fetchCategories, fetchProducts, fetchSettings } from '@/lib/data';
import type { Category, Product, ShowroomSettings } from '@/lib/types';
import ProductCard from '@/components/ProductCard';

const HERO_IMAGE =
  'https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<ShowroomSettings | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [p, c, s] = await Promise.all([
          fetchProducts({ onlyPublished: true }),
          fetchCategories(),
          fetchSettings(),
        ]);
        setProducts(p);
        setCategories(c);
        setSettings(s);
      } catch {
        setError(true);
      }
    })();
  }, []);

  const featured = products.filter((p) => p.featured).slice(0, 3);
  const recent = products.slice(0, 4);
  const hero = settings?.hero_title
    ? { title: settings.hero_title, sub: settings.hero_subtitle }
    : {
        title: 'Design that surrounds you',
        sub: 'An immersive gallery of original furniture, lighting and sound pieces. Walk the collection in 3D, inspect every detail, and enquire directly with the studio.',
      };

  return (
    <div>
      {error && (
        <div className="bg-red-50 px-4 py-3 text-center text-sm text-red-800">
          Something went wrong loading the catalogue. Please refresh the page.
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950 text-ink-50">
        <img
          src={settings?.hero_image_url || HERO_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 md:py-36 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-50/20 px-4 py-1.5 text-xs font-medium tracking-wide text-brass-300">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive 3D showroom
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg">{hero.sub}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/showroom"
                className="btn-accent"
              >
                Explore Showroom
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="btn-ghost-light">
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold">Featured pieces</h2>
              <p className="mt-2 text-ink-500">A short list from the current collection.</p>
            </div>
            <Link to="/showroom" className="hidden items-center gap-1 text-sm font-medium text-ink-700 hover:text-ink-900 sm:inline-flex">
              All pieces
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} categoryName={categories.find((c) => c.id === p.category_id)?.name} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-ink-100 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold">Browse by category</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to={`/showroom?category=${c.slug}`}
                  className="group relative overflow-hidden rounded-2xl"
                >
                  <div className="aspect-[4/3]">
                    <img
                      src={c.image_url}
                      alt={c.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 to-transparent" />
                  <div className="absolute bottom-0 p-5">
                    <h3 className="font-display text-lg font-semibold text-white">{c.name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-ink-200 opacity-0 transition group-hover:opacity-100">
                      Explore <ChevronRight className="h-3 w-3" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3D showcase */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-ink-900 p-8 text-ink-50 md:grid-cols-2 md:p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brass-500/15 px-4 py-1.5 text-xs font-medium text-brass-300">
              <Box className="h-3.5 w-3.5" />
              Study every angle
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold">A showroom you can turn in your hands</h2>
            <p className="mt-4 leading-relaxed text-ink-300">
              Every piece marked 3D can be rotated, zoomed and inspected from above and below. On
              supported headset browsers, the same viewer steps into full virtual reality. No headset
              needed for the standard experience.
            </p>
            <Link to="/showroom" className="btn-accent mt-8">
              Try the 3D viewer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.pexels.com/photos/38014632/pexels-photo-38014632.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Floor lamp shown in the interactive viewer"
              loading="lazy"
              className="h-72 w-full object-cover md:h-80"
            />
          </div>
        </div>
      </section>

      {/* Recently added */}
      {recent.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-semibold">Recently added</h2>
            <Link to="/showroom" className="hidden items-center gap-1 text-sm font-medium text-ink-700 hover:text-ink-900 sm:inline-flex">
              View all
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recent.map((p) => (
              <ProductCard key={p.id} product={p} categoryName={categories.find((c) => c.id === p.category_id)?.name} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
