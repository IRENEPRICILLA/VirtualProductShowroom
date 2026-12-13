import { Link } from 'react-router-dom';
import { Box, Mail, MapPin, Phone, Instagram, Twitter, Linkedin } from 'lucide-react';
import type { ShowroomSettings } from '@/lib/types';

export default function SiteFooter({ settings }: { settings: ShowroomSettings | null }) {
  return (
    <footer className="border-t border-ink-800 bg-ink-950 text-ink-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ink-50">
            <Box className="h-6 w-6 text-brass-500" strokeWidth={1.8} />
            Aurel
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
            An independent design studio and interactive 3D showroom for original furniture, lighting and sound pieces.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="rounded-full border border-ink-800 p-2.5 text-ink-400 transition hover:border-brass-500 hover:text-brass-500"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: '/showroom', label: 'Showroom' },
              { to: '/categories', label: 'Categories' },
              { to: '/about', label: 'About' },
              { to: '/contact', label: 'Contact' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-brass-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-brass-500" />
              <a href={`mailto:${settings?.contact_email || 'hello@aurelshowroom.com'}`} className="transition hover:text-brass-400">
                {settings?.contact_email || 'hello@aurelshowroom.com'}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-brass-500" />
              {settings?.contact_phone || '+1 (555) 010-2400'}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-500" />
              <span>{settings?.contact_address || '18 Foundry Lane, Studio 4, Portland OR'}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-800 py-6 text-center text-xs text-ink-500">
        © {new Date().getFullYear()} Aurel Studio. All rights reserved.
      </div>
    </footer>
  );
}
