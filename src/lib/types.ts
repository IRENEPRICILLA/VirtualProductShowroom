export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  created_at: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  price: number | null;
  availability: 'available' | 'made_to_order' | 'enquire';
  specs: ProductSpec[];
  image_url: string;
  gallery: string[];
  model_kind: string;
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export type EnquiryStatus = 'new' | 'contacted' | 'in_progress' | 'closed';

export interface Enquiry {
  id: string;
  product_id: string | null;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  status: EnquiryStatus;
  created_at: string;
  updated_at: string;
}

export type EventKind = 'view' | 'viewer_open' | 'enquiry';

export interface ProductEvent {
  id: number;
  product_id: string | null;
  kind: EventKind;
  session_id: string;
  created_at: string;
}

export interface AdminActivity {
  id: number;
  actor: string;
  action: string;
  entity: string;
  details: string;
  created_at: string;
}

export interface ShowroomSettings {
  id: boolean;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  about_text: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  role: 'customer' | 'admin';
  created_at: string;
}

export const AVAILABILITY_LABELS: Record<Product['availability'], string> = {
  available: 'Available',
  made_to_order: 'Made to order',
  enquire: 'Enquire for availability',
};

export const ENQUIRY_STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  in_progress: 'In Progress',
  closed: 'Closed',
};
