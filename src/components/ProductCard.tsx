import { Link } from 'react-router-dom';
import { ArrowRight, Box } from 'lucide-react';
import type { Product } from '@/lib/types';
import { AVAILABILITY_LABELS } from '@/lib/types';

export function formatPrice(price: number | null): string {
  if (price == null) return 'Contact for price';
  return `$${price.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export default function ProductCard({ product, categoryName }: { product: Product; categoryName?: string }) {
  return (
    <Link
      to={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-ink-100">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.model_kind !== 'none' && (
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-ink-900/70 px-2.5 py-1 text-[11px] font-medium text-ink-50 backdrop-blur">
            <Box className="h-3 w-3" />
            3D
          </div>
        )}
        {product.featured && (
          <div className="absolute right-3 top-3 rounded-full bg-brass-500 px-2.5 py-1 text-[11px] font-semibold text-ink-950">
            Featured
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {categoryName && (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-brass-700">{categoryName}</span>
        )}
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink-900">{product.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-500">{product.short_description}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-sm font-semibold text-ink-900">{formatPrice(product.price)}</span>
          <span className="text-[11px] text-ink-400">{AVAILABILITY_LABELS[product.availability]}</span>
        </div>
      </div>
    </Link>
  );
}
