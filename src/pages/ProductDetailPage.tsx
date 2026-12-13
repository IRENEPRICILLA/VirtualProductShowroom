import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Box, CheckCircle2, Clock, Send } from 'lucide-react';
import { fetchProductBySlug, fetchProducts, fetchCategories, trackEvent, submitEnquiry } from '@/lib/data';
import type { Category, Product } from '@/lib/types';
import { AVAILABILITY_LABELS } from '@/lib/types';
import ProductCard, { formatPrice } from '@/components/ProductCard';
import ProductViewer, { MODEL_OPTIONS } from '@/components/three/ProductViewer';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [categoryName, setCategoryName] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [activeImage, setActiveImage] = useState<string>('');
  const [show3D, setShow3D] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setLoading(true);
    setSent(false);
    setShow3D(false);
    (async () => {
      try {
        const p = await fetchProductBySlug(slug ?? '');
        if (!p || !p.published) {
          setNotFound(true);
          return;
        }
        setProduct(p);
        setActiveImage(p.image_url);
        const [cats, all] = await Promise.all([fetchCategories(), fetchProducts({ onlyPublished: true })]);
        const cat = cats.find((c) => c.id === p.category_id);
        setCategoryName(cat?.name ?? '');
        setRelated(all.filter((x) => x.category_id === p.category_id && x.id !== p.id).slice(0, 4));
        trackEvent(p.id, 'view');
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink-200 border-t-brass-500" />
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Piece not found</h1>
        <p className="mt-3 text-ink-500">It may have been renamed or removed from the collection.</p>
        <Link to="/showroom" className="btn-primary mt-8">
          Back to showroom
        </Link>
      </div>
    );
  }

  const images = [product.image_url, ...(product.gallery ?? [])].filter(Boolean);
  const modelLabel = MODEL_OPTIONS.find((m) => m.value === product.model_kind)?.label ?? 'None';
  const has3D = product.model_kind !== 'none';

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in your name, email and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setSending(true);
    try {
      await submitEnquiry({ product_id: product.id, ...form });
      await trackEvent(product.id, 'enquiry');
      setSent(true);
    } catch {
      setFormError('Sending failed. Please try again in a moment.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/showroom" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition hover:text-ink-900">
        <ArrowLeft className="h-4 w-4" />
        Back to collection
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* Viewer / gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-ink-100">
            {show3D && has3D ? (
              <ProductViewer modelKind={product.model_kind} productName={product.name} productSlug={product.slug} imageUrl={activeImage} />
            ) : (
              <>
                <img src={activeImage} alt={product.name} className="h-full w-full object-cover" />
                {has3D && (
                  <button
                    onClick={() => setShow3D(true)}
                    className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink-900/85 px-5 py-2.5 text-sm font-medium text-ink-50 backdrop-blur transition hover:bg-ink-900"
                  >
                    <Box className="h-4 w-4" />
                    View in 3D
                  </button>
                )}
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {images.map((img) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(img)}
                  className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition ${
                    activeImage === img ? 'border-brass-500' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  aria-label="Show image"
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {categoryName && (
            <span className="text-xs font-semibold uppercase tracking-wider text-brass-700">{categoryName}</span>
          )}
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight">{product.name}</h1>
          <p className="mt-3 text-lg text-ink-500">{product.short_description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
            {product.availability === 'available' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {AVAILABILITY_LABELS.available}
              </span>
            )}
            {product.availability === 'made_to_order' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-3 py-1 text-xs font-medium text-ink-700">
                <Clock className="h-3.5 w-3.5" />
                {AVAILABILITY_LABELS.made_to_order}
              </span>
            )}
            {product.availability === 'enquire' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brass-100 px-3 py-1 text-xs font-medium text-brass-800">
                Enquire for availability
              </span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-ink-700">{product.full_description}</p>

          {(product.specs ?? []).length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500">Specifications</h2>
              <dl className="mt-4 divide-y divide-ink-100 rounded-2xl border border-ink-100 bg-white">
                {(product.specs ?? []).map((s, i) => (
                  <div key={i} className="flex justify-between gap-4 px-5 py-3 text-sm">
                    <dt className="text-ink-500">{s.label}</dt>
                    <dd className="text-right font-medium text-ink-900">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <p className="mt-3 text-xs text-ink-400">3D model: {modelLabel}</p>

          {/* Enquiry */}
          <div className="mt-10 rounded-3xl bg-ink-100 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold">Send an enquiry</h2>
            {sent ? (
              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-green-50 p-4 text-sm text-green-800">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                Thank you. Your enquiry has been received and the studio will reply by email.
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-name" className="label">Name *</label>
                  <input id="enq-name" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div>
                  <label htmlFor="enq-email" className="label">Email *</label>
                  <input id="enq-email" type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div>
                  <label htmlFor="enq-phone" className="label">Phone</label>
                  <input id="enq-phone" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="enq-company" className="label">Company</label>
                  <input id="enq-company" className="input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="enq-msg" className="label">Message *</label>
                  <textarea id="enq-msg" rows={4} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
                </div>
                {formError && <p className="sm:col-span-2 text-sm text-red-700">{formError}</p>}
                <button type="submit" disabled={sending} className="btn-primary sm:col-span-2">
                  <Send className="h-4 w-4" />
                  {sending ? 'Sending…' : 'Send enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold">More in {categoryName || 'the collection'}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} categoryName={categoryName} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
