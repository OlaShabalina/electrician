/**
 * IMAGE SLOTS
 * Every image on the site is referenced here by slot name. The files shipped in
 * /public/images are generated on-brand placeholders (see scripts/generate-images.py).
 * To use real photography, drop your photo into /public/images and change the
 * path for that slot — e.g. hero: 'images/hero-site-photo.jpg'.
 *
 * Recommended: JPG or WebP, 2000px wide for heroes, 1200px for cards,
 * under ~300 KB each. Always update the alt text to describe the real photo.
 */
export type ImageSlot = { src: string; alt: string; placeholder?: boolean };

const p = (src: string, alt: string): ImageSlot => ({ src: `images/${src}`, alt, placeholder: true });

export const images = {
  hero: p('hero.svg', 'Modern Melbourne interior with architectural pendant and linear lighting'),
  about: p('about.svg', 'Electrician’s workspace with switchboard and tools'),
  whyUs: p('why-us.svg', 'Newly installed switchboard with neatly labelled circuits'),
  ctaBand: p('cta.svg', 'Melbourne home at dusk with warm interior lighting'),

  residential: p('residential.svg', 'Contemporary home exterior with lit windows at dusk'),
  commercial: p('commercial.svg', 'Commercial office ceiling with linear LED lighting'),
  repairs: p('repairs.svg', 'Electrical cabling being repaired inside a wall cavity'),
  lighting: p('lighting.svg', 'Cluster of warm pendant lights over a kitchen bench'),
  switchboard: p('switchboard.svg', 'Modern switchboard with circuit breakers and safety switches'),
  powerpoints: p('powerpoints.svg', 'Double power point installed on a painted wall'),
  smokeAlarms: p('smoke-alarms.svg', 'Hardwired smoke alarm mounted on a ceiling'),
  ceilingFans: p('ceiling-fans.svg', 'Ceiling fan installed in a living room'),
  evCharger: p('ev-charger.svg', 'Wall-mounted EV charger in a home garage'),
  inspections: p('inspections.svg', 'Electrician testing circuits with a multimeter'),
  data: p('data.svg', 'Network patch panel with structured data cabling'),
  emergency: p('emergency.svg', 'Torchlight on an electrical panel during a power outage'),
  outdoor: p('outdoor.svg', 'Garden path lit by low bollard lights at night'),
  renovation: p('renovation.svg', 'Exposed framing and new wiring during a home renovation'),
  downlights: p('downlights.svg', 'Living room ceiling with rows of LED downlights'),
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;
