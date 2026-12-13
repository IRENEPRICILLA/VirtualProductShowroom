import { supabase } from './supabase';
import type { Category, Product, Enquiry, EventKind, ShowroomSettings, ProductEvent, AdminActivity } from './types';

function sessionFingerprint(): string {
  let id = sessionStorage.getItem('vr_session_id');
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem('vr_session_id', id);
  }
  return id;
}

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');
  if (error) throw error;
  return data ?? [];
}

export async function fetchProducts(options?: { onlyPublished?: boolean }): Promise<Product[]> {
  let query = supabase.from('products').select('*').order('created_at', { ascending: false });
  if (options?.onlyPublished) query = query.eq('published', true);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Product[];
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return (data as Product) ?? null;
}

export async function fetchSettings(): Promise<ShowroomSettings | null> {
  const { data, error } = await supabase
    .from('showroom_settings')
    .select('*')
    .eq('id', true)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function submitEnquiry(input: {
  product_id: string | null;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}): Promise<void> {
  const { error } = await supabase.from('enquiries').insert({
    product_id: input.product_id,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    company: input.company.trim(),
    message: input.message.trim(),
  });
  if (error) throw error;
}

export async function trackEvent(productId: string | null, kind: EventKind): Promise<void> {
  const { error } = await supabase.from('product_events').insert({
    product_id: productId,
    kind,
    session_id: sessionFingerprint(),
  });
  if (error) {
    // Never let analytics break the visitor experience.
    console.warn('event tracking skipped', error.message);
  }
}

export async function fetchEvents(): Promise<ProductEvent[]> {
  const { data, error } = await supabase
    .from('product_events')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(2000);
  if (error) throw error;
  return data ?? [];
}

export async function fetchEnquiries(): Promise<Enquiry[]> {
  const { data, error } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function updateEnquiryStatus(id: string, status: Enquiry['status']): Promise<void> {
  const { error } = await supabase
    .from('enquiries')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) throw error;
}

export async function fetchActivity(): Promise<AdminActivity[]> {
  const { data, error } = await supabase
    .from('admin_activity')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);
  if (error) throw error;
  return data ?? [];
}

export async function logActivity(action: string, entity: string, details: string, actor: string): Promise<void> {
  const { error } = await supabase.from('admin_activity').insert({ action, entity, details, actor });
  if (error) console.warn('activity log skipped', error.message);
}
