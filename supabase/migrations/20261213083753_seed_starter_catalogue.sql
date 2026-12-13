/*
# Seed starter catalogue: 4 categories, 12 products

1. Data
- 4 categories: Seating, Tables & Storage, Lighting, Audio & Objects.
- 12 products with name, slug, descriptions, nullable price (some null -> "Enquire for price"),
  availability, specs (jsonb array of {label,value}), image_url + gallery (Pexels, licensed),
  model_kind mapping to built-in parametric 3D models, featured flags.
- Idempotent via ON CONFLICT (slug) DO UPDATE so re-runs refresh content safely.

2. Security
- No policy changes; seeds respect existing RLS (service role applies this migration).
*/

INSERT INTO public.categories (id, name, slug, description, image_url) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Seating', 'seating', 'Lounge chairs and seating sculpted for long evenings.', 'https://images.pexels.com/photos/13718035/pexels-photo-13718035.png?auto=compress&cs=tinysrgb&h=650&w=940'),
  ('11111111-1111-1111-1111-111111111102', 'Tables & Storage', 'tables-storage', 'Side tables and consoles with quiet, lasting presence.', 'https://images.pexels.com/photos/26593542/pexels-photo-26593542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  ('11111111-1111-1111-1111-111111111103', 'Lighting', 'lighting', 'Lights that shape a room after dusk.', 'https://images.pexels.com/photos/38014632/pexels-photo-38014632.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  ('11111111-1111-1111-1111-111111111104', 'Audio & Objects', 'audio-objects', 'Sound and sculptural pieces for the shelf and desk.', 'https://images.pexels.com/photos/33298190/pexels-photo-33298190.jpeg?auto=compress&cs=tinysrgb&h=650&w=940')
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url;

INSERT INTO public.products
  (category_id, name, slug, short_description, full_description, price, availability, specs, image_url, gallery, model_kind, featured, published)
VALUES
  ('11111111-1111-1111-1111-111111111101', 'Vondel Lounge Chair', 'vondel-lounge-chair',
   'A low wooden lounge chair with soft grey upholstery.',
   'The Vondel pairs a solid oak frame with a hand-tufted wool seat. Its low profile and reclined angle were refined over a dozen prototypes to hold the spine without effort. Finished with a natural hardwax oil that deepens with age.',
   1290.00, 'available',
   '[{"label":"Frame","value":"Solid white oak"},{"label":"Upholstery","value":"Wool blend, slate"},{"label":"Dimensions","value":"78 W x 74 D x 72 H cm"},{"label":"Weight","value":"11.2 kg"}]'::jsonb,
   'https://images.pexels.com/photos/13718035/pexels-photo-13718035.png?auto=compress&cs=tinysrgb&h=650&w=940',
   '["https://images.pexels.com/photos/17488645/pexels-photo-17488645.png?auto=compress&cs=tinysrgb&h=650&w=940","https://images.pexels.com/photos/17488642/pexels-photo-17488642.png?auto=compress&cs=tinysrgb&h=650&w=940"]'::jsonb,
   'chair', true, true),

  ('11111111-1111-1111-1111-111111111101', 'Aalto Armchair', 'aalto-armchair',
   'An armchair with clean lines and a warm oak frame.',
   'Aalto extends our seating study: an upright yet relaxed armchair with gently flared arms and a removable linen cover. Built in small batches in our Portland workshop.',
   980.00, 'made_to_order',
   '[{"label":"Frame","value":"Oak, smoked finish"},{"label":"Upholstery","value":"Removable linen"},{"label":"Dimensions","value":"80 W x 76 D x 78 H cm"}]'::jsonb,
   'https://images.pexels.com/photos/11112735/pexels-photo-11112735.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '["https://images.pexels.com/photos/17488642/pexels-photo-17488642.png?auto=compress&cs=tinysrgb&h=650&w=940"]'::jsonb,
   'chair', false, true),

  ('11111111-1111-1111-1111-111111111101', 'Solvei Woven Chair', 'solvei-woven-chair',
   'A sculptural woven lounge chair in warm ochre.',
   'Solvei wraps a powder-coated steel frame in hand-woven cord, a two-day process for each chair. The ochre tone is our studio signature; it softens beautifully under lamplight.',
   1450.00, 'enquire',
   '[{"label":"Frame","value":"Powder-coated steel"},{"label":"Weave","value":"Hand-woven cord"},{"label":"Dimensions","value":"70 W x 72 D x 80 H cm"}]'::jsonb,
   'https://images.pexels.com/photos/31361660/pexels-photo-31361660.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '[]'::jsonb,
   'chair', false, true),

  ('11111111-1111-1111-1111-111111111102', 'Meridian Side Table', 'meridian-side-table',
   'A round oak side table on a turned pedestal.',
   'Meridian is a study in circles: a generously thick top resting on a single turned column and a weighted brass foot. Sits equally well beside a chair or alone as a plinth.',
   620.00, 'available',
   '[{"label":"Top","value":"Oak, oiled"},{"label":"Foot","value":"Solid brass"},{"label":"Dimensions","value":"62 dia x 55 H cm"}]'::jsonb,
   'https://images.pexels.com/photos/26593542/pexels-photo-26593542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '["https://images.pexels.com/photos/35414220/pexels-photo-35414220.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"]'::jsonb,
   'table', true, true),

  ('11111111-1111-1111-1111-111111111102', 'Fjord Console', 'fjord-console',
   'A slim walnut console with brass pulls.',
   'Fjord keeps media and entryway clutter behind two quiet doors. The carcass is walnut veneer over solid edges; the pulls are machined brass, left to patinate.',
   1890.00, 'made_to_order',
   '[{"label":"Body","value":"Walnut veneer, solid edges"},{"label":"Hardware","value":"Machined brass"},{"label":"Dimensions","value":"140 W x 42 D x 72 H cm"}]'::jsonb,
   'https://images.pexels.com/photos/20035935/pexels-photo-20035935.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '[]'::jsonb,
   'console', false, true),

  ('11111111-1111-1111-1111-111111111102', 'Sten Stool', 'sten-stool',
   'A rustic painted-leg stool in solid ash.',
   'Sten began as a workshop offcut project: a thick ash seat with contrast painted legs, sized to work as stool, side table or plant stand.',
   240.00, 'available',
   '[{"label":"Seat","value":"Solid ash"},{"label":"Legs","value":"Painted beech"},{"label":"Dimensions","value":"38 W x 38 D x 45 H cm"}]'::jsonb,
   'https://images.pexels.com/photos/11112743/pexels-photo-11112743.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '[]'::jsonb,
   'table', false, true),

  ('11111111-1111-1111-1111-111111111103', 'Lyra Floor Lamp', 'lyra-floor-lamp',
   'A brass stem floor lamp with a linen cone shade.',
   'Lyra stands nearly six feet tall with a hairline brass stem and a hand-sewn linen cone. The dimmable warm source washes a wall without hotspots.',
   840.00, 'available',
   '[{"label":"Stem","value":"Brushed brass"},{"label":"Shade","value":"Hand-sewn linen"},{"label":"Dimensions","value":"32 dia x 172 H cm"},{"label":"Light source","value":"E26, dimmable"}]'::jsonb,
   'https://images.pexels.com/photos/38014632/pexels-photo-38014632.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '["https://images.pexels.com/photos/38014636/pexels-photo-38014636.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"]'::jsonb,
   'lamp', true, true),

  ('11111111-1111-1111-1111-111111111103', 'Nook Reading Lamp', 'nook-reading-lamp',
   'A compact lamp tuned for reading corners.',
   'Nook throws a focused, warm pool of light exactly where a book sits. The weighted base keeps it steady on a narrow side table; the switch is a satisfying brass toggle.',
   320.00, 'available',
   '[{"label":"Body","value":"Steel, matte ink"},{"label":"Switch","value":"Brass toggle"},{"label":"Dimensions","value":"24 dia x 48 H cm"}]'::jsonb,
   'https://images.pexels.com/photos/40468174/pexels-photo-40468174.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '[]'::jsonb,
   'lamp', false, true),

  ('11111111-1111-1111-1111-111111111104', 'Orbit Floor Speaker', 'orbit-floor-speaker',
   'A cylindrical floorstanding speaker with brass trim.',
   'Orbit fills a room from a single column: a 360-degree array tuned for even coverage, dressed in matte charcoal with a machined brass ring. Pairs over Bluetooth or line-in.',
   2190.00, 'enquire',
   '[{"label":"Enclosure","value":"Matte charcoal, sealed"},{"label":"Trim","value":"Machined brass"},{"label":"Dimensions","value":"36 dia x 110 H cm"},{"label":"Connectivity","value":"Bluetooth 5.2, line-in"}]'::jsonb,
   'https://images.pexels.com/photos/33298190/pexels-photo-33298190.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '["https://images.pexels.com/photos/29581125/pexels-photo-29581125.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"]'::jsonb,
   'speaker', true, true),

  ('11111111-1111-1111-1111-111111111104', 'Field Headphones', 'field-headphones',
   'Over-ear headphones with a machined frame.',
   'Field is our take on a studio classic: a sprung steel band, memory-foam cups and a single-braided cable. Tuned flat for long listening sessions.',
   390.00, 'available',
   '[{"label":"Band","value":"Sprung steel"},{"label":"Cups","value":"Memory foam, leatherette"},{"label":"Battery","value":"40 h, USB-C"}]'::jsonb,
   'https://images.pexels.com/photos/3394653/pexels-photo-3394653.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '["https://images.pexels.com/photos/9058879/pexels-photo-9058879.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"]'::jsonb,
   'headphones', false, true),

  ('11111111-1111-1111-1111-111111111104', 'Terra Vase', 'terra-vase',
   'A hand-thrown stoneware vase in warm sand.',
   'Each Terra is thrown on the wheel and lightly ribbed by hand, so no two share the same profile. Watertight without glaze on the exterior.',
   130.00, 'available',
   '[{"label":"Material","value":"Stoneware, unglazed"},{"label":"Dimensions","value":"22 dia x 30 H cm"},{"label":"Care","value":"Hand wash"}]'::jsonb,
   'https://images.pexels.com/photos/29904622/pexels-photo-29904622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   '["https://images.pexels.com/photos/15028227/pexels-photo-15028227.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"]'::jsonb,
   'vase', false, true),

  ('11111111-1111-1111-1111-111111111104', 'Munin Sphere Vase', 'munin-sphere-vase',
   'A spherical white vase on a quiet stem.',
   'Munin balances a full sphere on a narrow neck, a shape that flatters single stems. Finished in matte porcelain white.',
   95.00, 'available',
   '[{"label":"Material","value":"Porcelain, matte white"},{"label":"Dimensions","value":"18 dia x 26 H cm"}]'::jsonb,
   'https://images.pexels.com/photos/32473239/pexels-photo-32473239.png?auto=compress&cs=tinysrgb&h=650&w=940',
   '[]'::jsonb,
   'vase', false, true)
ON CONFLICT (slug) DO UPDATE SET
  category_id = EXCLUDED.category_id,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  price = EXCLUDED.price,
  availability = EXCLUDED.availability,
  specs = EXCLUDED.specs,
  image_url = EXCLUDED.image_url,
  gallery = EXCLUDED.gallery,
  model_kind = EXCLUDED.model_kind,
  featured = EXCLUDED.featured;
