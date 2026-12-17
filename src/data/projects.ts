import type { ImageKey } from '../config/images';

export const projectCategories = ['Residential', 'Commercial', 'Lighting', 'Switchboards', 'Renovations', 'Outdoor Electrical'] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  suburb: string;
  image: ImageKey;
  summary: string;
  /** true until replaced with a real job — shows a "Sample project" tag. */
  placeholder: boolean;
};

/**
 * PLACEHOLDER PROJECTS — replace each entry with a real job (title, suburb,
 * summary and photo) and set `placeholder: false`. Only publish work you did.
 */
export const projects: Project[] = [
  { id: 'p1', title: 'Kitchen pendant and LED strip lighting', category: 'Lighting', suburb: '[Suburb]', image: 'lighting', summary: '[Describe the brief, what was installed and the result.]', placeholder: true },
  { id: 'p2', title: 'Fuse board to modern switchboard upgrade', category: 'Switchboards', suburb: '[Suburb]', image: 'switchboard', summary: '[Describe the old board, the upgrade and safety improvements.]', placeholder: true },
  { id: 'p3', title: 'Whole-home electrical fit-out', category: 'Residential', suburb: '[Suburb]', image: 'residential', summary: '[Describe the home, scope of work and finishes.]', placeholder: true },
  { id: 'p4', title: 'Office LED lighting upgrade', category: 'Commercial', suburb: '[Suburb]', image: 'commercial', summary: '[Describe the tenancy, lighting installed and outcome.]', placeholder: true },
  { id: 'p5', title: 'Garden path and bollard lighting', category: 'Outdoor Electrical', suburb: '[Suburb]', image: 'outdoor', summary: '[Describe the garden, fittings and controls used.]', placeholder: true },
  { id: 'p6', title: 'Period home renovation rewire', category: 'Renovations', suburb: '[Suburb]', image: 'renovation', summary: '[Describe the renovation and electrical scope.]', placeholder: true },
  { id: 'p7', title: 'Living room downlight layout', category: 'Lighting', suburb: '[Suburb]', image: 'downlights', summary: '[Describe the layout, fittings and dimming.]', placeholder: true },
  { id: 'p8', title: 'Home EV charger installation', category: 'Residential', suburb: '[Suburb]', image: 'evCharger', summary: '[Describe the charger, supply and installation.]', placeholder: true },
  { id: 'p9', title: 'Office data and network cabling', category: 'Commercial', suburb: '[Suburb]', image: 'data', summary: '[Describe the data points, cabinet and testing.]', placeholder: true },
  { id: 'p10', title: 'Switchboard and safety switch upgrade', category: 'Switchboards', suburb: '[Suburb]', image: 'whyUs', summary: '[Describe the switchboard work completed.]', placeholder: true },
  { id: 'p11', title: 'Extension rough-in and fit-off', category: 'Renovations', suburb: '[Suburb]', image: 'repairs', summary: '[Describe the extension electrical scope.]', placeholder: true },
  { id: 'p12', title: 'Facade and entry lighting', category: 'Outdoor Electrical', suburb: '[Suburb]', image: 'ctaBand', summary: '[Describe the exterior lighting installed.]', placeholder: true },
];
