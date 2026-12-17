/**
 * PLACEHOLDER TESTIMONIALS
 * These are layout samples only and are clearly labelled on the site.
 * Replace with genuine reviews (with the customer's permission) and set
 * `placeholder: false`. Never publish invented reviews — it misleads customers
 * and can breach Australian Consumer Law.
 */
export type Testimonial = { name: string; suburb: string; rating: number; text: string; service: string; placeholder: boolean };

export const testimonials: Testimonial[] = [
  { name: '[Customer name]', suburb: '[Suburb]', rating: 5, service: '[Service]', placeholder: true, text: '[Replace with a genuine customer review. Ask happy customers if you can quote their Google review here, along with their first name and suburb.]' },
  { name: '[Customer name]', suburb: '[Suburb]', rating: 5, service: '[Service]', placeholder: true, text: '[Replace with a genuine customer review. Reviews that mention the specific job, timeliness and tidiness are the most persuasive.]' },
  { name: '[Customer name]', suburb: '[Suburb]', rating: 5, service: '[Service]', placeholder: true, text: '[Replace with a genuine customer review. Keep each review to two or three sentences for the best layout.]' },
];

export const hasRealTestimonials = testimonials.some((t) => !t.placeholder);
