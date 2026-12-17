import type { FAQ } from './services';

export type Region = 'north' | 'east';

export type SuburbPage = {
  council: string;
  postcode: string;
  metaDescription: string;
  intro: string;
  localContext: { heading: string; body: string };
  focusServices: string[]; // service ids most relevant locally
  focusNote: string;
  nearby: string[]; // suburb names
  faqs: FAQ[];
};

export type Suburb = { name: string; slug: string; region: Region; page?: SuburbPage };

const s = (name: string, region: Region, page?: SuburbPage): Suburb => ({
  name,
  region,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
  page,
});

/**
 * To add a new suburb landing page, give a suburb a `page` object with genuinely
 * local content. Routes, sitemap entries and internal links are created automatically.
 * Avoid copying text between suburbs — thin, duplicated pages hurt rankings.
 */
export const suburbs: Suburb[] = [
  s('Preston', 'north', {
    council: 'City of Darebin',
    postcode: '3072',
    metaDescription: 'Licensed electrician in Preston 3072. Rewiring, switchboard upgrades, lighting and repairs for Preston homes and High Street businesses. Request a free quote.',
    intro: 'Preston is one of the north’s most varied suburbs — Victorian and Edwardian cottages, interwar weatherboards, post-war brick homes and newer apartments around High Street all sit within a few blocks of each other. Each comes with its own electrical needs, and we’re set up for all of them.',
    localContext: {
      heading: 'Older homes, modern demands',
      body: 'Plenty of Preston homes are on their second or third renovation, and it’s common to find a mix of old and new wiring behind the walls. Before adding a kitchen, an extension or an EV charger, it pays to have the switchboard and existing circuits checked. For shops and cafés along High Street and around the market precinct, we schedule work outside trading hours where we can.',
    },
    focusServices: ['switchboards', 'residential', 'lighting', 'commercial'],
    focusNote: 'Most requested in Preston: switchboard upgrades in older homes, renovation electrical, and lighting upgrades.',
    nearby: ['Reservoir', 'Northcote', 'Thornbury', 'Coburg', 'Fairfield'],
    faqs: [
      { q: 'Do you work on period homes in Preston?', a: 'Yes. We regularly work in older Preston homes, including those with original wiring, and we take care with ornate ceilings and period features when running new cabling.' },
      { q: 'Can you do work for businesses on High Street?', a: 'Yes. We work with shop owners and landlords on lighting, power and maintenance, and plan disruptive work around opening hours.' },
    ],
  }),
  s('Reservoir', 'north', {
    council: 'City of Darebin',
    postcode: '3073',
    metaDescription: 'Electrician in Reservoir 3073 for rewiring, safety switches, power points and new townhouse electrical. Licensed, local service. Get a free quote.',
    intro: 'Reservoir is largely made up of post-war brick and weatherboard homes on generous blocks, with a growing number of townhouse developments as older lots are subdivided. Whether you’re keeping and updating the original house or building new, we can help with the electrical.',
    localContext: {
      heading: 'Updating post-war homes',
      body: 'Many Reservoir homes were built in the 1950s and 60s with far fewer circuits than today’s households need. The most common jobs we see are adding power points, installing safety switches, replacing old fuse boards and upgrading lighting. On subdivided blocks, we also work with builders and owners on new dwellings and separate supply arrangements.',
    },
    focusServices: ['switchboards', 'powerpoints', 'residential', 'smoke-alarms'],
    focusNote: 'Popular in Reservoir: safety switch and switchboard upgrades, extra power points and smoke alarm installation for rentals.',
    nearby: ['Preston', 'Thomastown', 'Bundoora', 'Kingsbury', 'Fawkner'],
    faqs: [
      { q: 'My Reservoir home still has ceramic fuses — is that a problem?', a: 'Not necessarily dangerous on its own, but older fuse boards generally lack safety switches and room for new circuits. We can inspect it and recommend whether an upgrade makes sense.' },
      { q: 'Do you work on new townhouse builds?', a: 'Yes. We can work with your builder on rough-in and fit-off for new dwellings.' },
    ],
  }),
  s('Epping', 'north', {
    council: 'City of Whittlesea',
    postcode: '3076',
    metaDescription: 'Local electrician in Epping 3076. EV chargers, lighting, ceiling fans, data cabling and repairs for Epping homes and businesses. Free quotes.',
    intro: 'Epping combines established streets from the 1970s and 80s with newer estates and a busy commercial and retail area. We help Epping households and businesses with everything from ceiling fans and outdoor lighting to EV chargers and fit-outs.',
    localContext: {
      heading: 'Newer homes, new upgrades',
      body: 'In newer Epping homes the wiring is generally in good shape, so most requests are about adding things: EV chargers in the garage, ceiling fans before summer, alfresco lighting, data points for working from home, and extra outdoor power. In established streets we also do a fair amount of switchboard and lighting upgrades. Local businesses call us for maintenance, lighting and fit-out work.',
    },
    focusServices: ['ev-charger', 'ceiling-fans', 'lighting', 'data'],
    focusNote: 'Common in Epping: EV charger installation, ceiling fans, outdoor lighting and home office data points.',
    nearby: ['Mill Park', 'Thomastown', 'South Morang', 'Wollert', 'Lalor'],
    faqs: [
      { q: 'Can you install an EV charger in my Epping garage?', a: 'Yes. We’ll check your switchboard and supply first, then recommend a charger and location that suits your parking.' },
      { q: 'Do you install outdoor ceiling fans?', a: 'Yes — we install fans rated for outdoor and alfresco areas.' },
    ],
  }),
  s('Coburg', 'north', {
    council: 'Merri-bek City Council',
    postcode: '3058',
    metaDescription: 'Electrician in Coburg 3058 for rewiring, lighting design, switchboards and renovation electrical in period and modern homes. Request a quote.',
    intro: 'Coburg’s streets are full of character — Victorian and Edwardian homes, interwar bungalows and a steady stream of renovations and new townhouses. We help Coburg owners bring older electrical systems up to date and get the lighting right in renovated spaces.',
    localContext: {
      heading: 'Renovations done right',
      body: 'Renovating a Coburg period home usually means opening walls and ceilings, which is the ideal time to replace old wiring, add circuits and plan lighting properly. We’re happy to work alongside your builder and designer, and to talk through options for retaining period features while adding modern power and lighting. For businesses around Sydney Road we offer flexible scheduling.',
    },
    focusServices: ['residential', 'lighting', 'switchboards', 'data'],
    focusNote: 'Frequent Coburg jobs: renovation rewires, feature and LED lighting, switchboard upgrades and data cabling.',
    nearby: ['Brunswick', 'Pascoe Vale', 'Preston', 'Fawkner', 'Pascoe Vale South'],
    faqs: [
      { q: 'Can you keep my original ceiling roses and light fittings?', a: 'Often, yes. Where it’s safe, we can rewire behind existing period features or recommend compliant reproductions.' },
      { q: 'Do you work with builders on Coburg renovations?', a: 'Yes. We regularly coordinate with builders on rough-in and fit-off stages.' },
    ],
  }),
  s('Bundoora', 'north', {
    council: 'Cities of Darebin, Banyule & Whittlesea',
    postcode: '3083',
    metaDescription: 'Electrician in Bundoora 3083. Rental safety checks, smoke alarms, repairs, lighting and switchboards for homes, landlords and businesses. Get a quote.',
    intro: 'Bundoora spans three council areas and is home to university campuses, a large rental market and plenty of family homes from the 1960s onwards. We work with Bundoora homeowners, landlords and property managers on safety, repairs and upgrades.',
    localContext: {
      heading: 'Support for landlords and property managers',
      body: 'With a high proportion of rental properties, many Bundoora jobs involve smoke alarm checks and replacements, electrical safety checks, and responsive repairs. Victorian rental providers must arrange electrical safety checks every two years and annual smoke alarm checks — we can help keep these on schedule and provide records. Owner-occupiers call us for lighting, switchboard and renovation work.',
    },
    focusServices: ['inspections', 'smoke-alarms', 'repairs', 'switchboards'],
    focusNote: 'Most requested in Bundoora: rental electrical safety checks, smoke alarms, repairs and switchboard upgrades.',
    nearby: ['Mill Park', 'Greensborough', 'Reservoir', 'Kingsbury', 'Macleod'],
    faqs: [
      { q: 'Can you coordinate access with tenants?', a: 'Yes. We can liaise with property managers and tenants to arrange access times.' },
      { q: 'Do you provide records for electrical safety checks?', a: 'Yes. We provide written records of safety checks for your files.' },
    ],
  }),
  s('Doncaster', 'east', {
    council: 'City of Manningham',
    postcode: '3108',
    metaDescription: 'Electrician in Doncaster 3108. Lighting, EV chargers, switchboards and new home electrical for Doncaster homes and businesses. Request a free quote.',
    intro: 'Doncaster’s established streets of 1960s and 70s brick homes are steadily being joined by large new homes and townhouses. We help Doncaster owners modernise original houses and fit out new builds with lighting, power and smart controls.',
    localContext: {
      heading: 'From original homes to new builds',
      body: 'In older Doncaster homes, typical requests include switchboard upgrades, LED lighting and extra power for modern kitchens. In new and rebuilt homes, it’s often feature and architectural lighting, EV chargers, data cabling and outdoor lighting for entertaining areas. Hilly blocks and multi-level homes can make cable runs more complex, so we plan routes carefully.',
    },
    focusServices: ['lighting', 'ev-charger', 'switchboards', 'data'],
    focusNote: 'Popular in Doncaster: architectural lighting, EV chargers, switchboard upgrades and home network cabling.',
    nearby: ['Templestowe', 'Doncaster East', 'Donvale', 'Balwyn North', 'Box Hill North'],
    faqs: [
      { q: 'Can you help design lighting for a new Doncaster home?', a: 'Yes. We can recommend lighting layouts and work with your builder or designer from the planning stage.' },
      { q: 'Do you install EV chargers in multi-level homes?', a: 'Yes. We’ll plan the cable route from the switchboard to your garage and recommend a suitable charger.' },
    ],
  }),
  s('Box Hill', 'east', {
    council: 'City of Whitehorse',
    postcode: '3128',
    metaDescription: 'Electrician in Box Hill 3128 for apartments, homes and businesses. Repairs, commercial electrical, lighting and data cabling. Licensed local service.',
    intro: 'Box Hill is one of Melbourne’s busiest activity centres, with high-rise apartments, offices, shops and restaurants surrounded by established residential streets. We provide electrical services for Box Hill households, businesses and property managers.',
    localContext: {
      heading: 'Apartments, offices and shopfronts',
      body: 'Apartment work often involves coordinating with building managers and owners corporations for access and switchroom work. For businesses around the central shopping and dining precinct, we handle lighting upgrades, power for equipment, data cabling and maintenance, scheduled around trading. In surrounding streets, we work on everything from repairs to renovations.',
    },
    focusServices: ['commercial', 'repairs', 'data', 'lighting'],
    focusNote: 'Common in Box Hill: commercial maintenance and fit-outs, apartment repairs, data cabling and LED lighting.',
    nearby: ['Blackburn', 'Mont Albert', 'Box Hill North', 'Burwood', 'Surrey Hills'],
    faqs: [
      { q: 'Do you work in apartment buildings?', a: 'Yes. We can coordinate with building management for access to switchrooms and common areas.' },
      { q: 'Can you work outside business hours in Box Hill?', a: 'Yes, where needed. We’ll agree times and any after-hours rates upfront.' },
    ],
  }),
  s('Ringwood', 'east', {
    council: 'City of Maroondah',
    postcode: '3134',
    metaDescription: 'Electrician in Ringwood 3134. Switchboards, smoke alarms, lighting, ceiling fans and commercial electrical for homes and businesses. Free quotes.',
    intro: 'Ringwood is a major hub for Melbourne’s outer east, with a large retail and commercial centre, newer apartments near the station and plenty of established family homes. We provide electrical services for Ringwood homes, landlords and businesses.',
    localContext: {
      heading: 'Established homes and a growing centre',
      body: 'In established Ringwood streets, many homes are due for switchboard upgrades, safety switches and lighting refreshes. Newer apartments and townhouses near the centre often need extra power points, data points and fans. For retail and commercial tenancies, we provide fit-out and maintenance services planned around trading.',
    },
    focusServices: ['switchboards', 'smoke-alarms', 'ceiling-fans', 'commercial'],
    focusNote: 'Frequent Ringwood jobs: switchboard upgrades, smoke alarms, ceiling fans and commercial maintenance.',
    nearby: ['Mitcham', 'Croydon', 'Heathmont', 'Ringwood East', 'Warranwood'],
    faqs: [
      { q: 'Do you install interconnected smoke alarms in Ringwood?', a: 'Yes. We install hardwired, interconnected smoke alarms so all alarms sound together.' },
      { q: 'Can you service retail tenancies?', a: 'Yes. We handle lighting, power and maintenance for retail and commercial tenancies.' },
    ],
  }),
  s('Blackburn', 'east', {
    council: 'City of Whitehorse',
    postcode: '3130',
    metaDescription: 'Electrician in Blackburn 3130. Garden and outdoor lighting, rewiring, switchboards and renovations for Blackburn’s leafy homes. Request a quote.',
    intro: 'Blackburn is known for its leafy streets, large trees and mid-century homes on generous blocks. We help Blackburn homeowners update original electrical systems and make the most of their gardens with well-designed outdoor lighting.',
    localContext: {
      heading: 'Mid-century homes and leafy gardens',
      body: 'Many Blackburn homes date from the post-war decades and have been extended over time, so it’s common to find a mix of wiring ages. Rewiring, switchboard upgrades and lighting refreshes are frequent requests. Outdoor lighting is also popular, and with established trees and vegetation we take care when choosing fitting locations and running cables through garden beds.',
    },
    focusServices: ['lighting', 'switchboards', 'residential', 'repairs'],
    focusNote: 'Popular in Blackburn: garden and outdoor lighting, switchboard upgrades, rewiring and renovation electrical.',
    nearby: ['Box Hill', 'Nunawading', 'Forest Hill', 'Blackburn North', 'Vermont'],
    faqs: [
      { q: 'Can you install garden lighting without disturbing established plants?', a: 'We plan cable routes and fitting positions to work with your garden and minimise disturbance.' },
      { q: 'Do you rewire mid-century homes?', a: 'Yes. We can assess your existing wiring and recommend a full or partial rewire.' },
    ],
  }),
  s('Glen Waverley', 'east', {
    council: 'City of Monash',
    postcode: '3150',
    metaDescription: 'Electrician in Glen Waverley 3150. New home electrical, lighting, EV chargers, data cabling and switchboards. Licensed and local. Free quotes.',
    intro: 'Glen Waverley’s established streets of 1960s and 70s homes are increasingly being rebuilt into larger modern houses and townhouses, alongside a busy dining and retail centre. We provide electrical services for Glen Waverley homes and businesses.',
    localContext: {
      heading: 'Knock-down rebuilds and upgrades',
      body: 'With many families rebuilding or extending, we often work on new home electrical — lighting layouts, power, data cabling, EV charger provisioning and smart controls. In original homes, switchboard upgrades and LED lighting are common. For restaurants and shops in the central precinct, we offer maintenance and fit-out work with flexible scheduling.',
    },
    focusServices: ['residential', 'lighting', 'ev-charger', 'data'],
    focusNote: 'Common in Glen Waverley: new home electrical, LED and feature lighting, EV chargers and data cabling.',
    nearby: ['Mount Waverley', 'Wheelers Hill', 'Burwood East', 'Vermont South', 'Notting Hill'],
    faqs: [
      { q: 'Can you pre-wire for an EV charger in a new build?', a: 'Yes. Planning EV charging during the build is simpler and often cheaper than retrofitting later.' },
      { q: 'Do you work on restaurant and retail fit-outs?', a: 'Yes. We work with business owners and shopfitters on commercial fit-outs.' },
    ],
  }),
  // Additional service-area suburbs (listed without dedicated pages — add a `page` to create one)
  s('Thomastown', 'north'),
  s('Brunswick', 'north'),
  s('Northcote', 'north'),
  s('Heidelberg', 'north'),
  s('Greensborough', 'north'),
  s('Mill Park', 'north'),
  s('Craigieburn', 'north'),
  s('Fairfield', 'north'),
  s('Pascoe Vale', 'north'),
  s('Fawkner', 'north'),
  s('Templestowe', 'east'),
  s('Mitcham', 'east'),
  s('Nunawading', 'east'),
  s('Balwyn', 'east'),
  s('Camberwell', 'east'),
  s('Wantirna', 'east'),
  s('Bayswater', 'east'),
  s('Burwood', 'east'),
  s('Vermont', 'east'),
  s('Donvale', 'east'),
];

export const northSuburbs = suburbs.filter((x) => x.region === 'north');
export const eastSuburbs = suburbs.filter((x) => x.region === 'east');
export const suburbPages = suburbs.filter((x): x is Suburb & { page: SuburbPage } => Boolean(x.page));
export const suburbPath = (x: Suburb) => (x.page ? `/electrician-${x.slug}` : `/service-areas#${x.slug}`);
export const suburbByName = (name: string) => suburbs.find((x) => x.name.toLowerCase() === name.toLowerCase());
