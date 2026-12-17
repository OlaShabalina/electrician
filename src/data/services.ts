import type { LucideIcon } from 'lucide-react';
import {
  House, Building2, Wrench, Lightbulb, Gauge, Plug, AlarmSmoke, Fan, EvCharger, ClipboardCheck, Network, Siren,
} from 'lucide-react';
import type { ImageKey } from '../config/images';

export type FAQ = { q: string; a: string };

export type ServiceDetail = {
  /** URL path segment under /services/ */
  path: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  sections: { heading: string; body: string; points?: string[] }[];
  problems: { title: string; body: string }[];
  faqs: FAQ[];
};

export type Service = {
  id: string;
  title: string;
  icon: LucideIcon;
  image: ImageKey;
  summary: string;
  description: string;
  includes: string[];
  benefits: string[];
  related: string[];
  detail?: ServiceDetail;
};

export const services: Service[] = [
  {
    id: 'residential',
    title: 'Residential Electrical',
    icon: House,
    image: 'residential',
    summary: 'Installations, repairs, upgrades and maintenance for houses, units and townhouses.',
    description:
      'From a single new power point to rewiring a whole house, we handle the electrical work homes need — done neatly, safely and to the Australian wiring rules. We work around your household, keep you updated, and leave the site clean.',
    includes: ['New circuits and rewiring', 'Lighting and power upgrades', 'Safety switch (RCD) installation', 'Renovation and extension electrical', 'Appliance circuits for ovens, cooktops and air conditioners'],
    benefits: ['Work completed by licensed electricians', 'Certificate of Electrical Safety issued where required', 'Clear quotes before work starts'],
    related: ['switchboards', 'lighting', 'powerpoints'],
    detail: {
      path: 'residential-electrician-melbourne',
      seoTitle: 'Residential Electrician Melbourne | North & East Suburbs',
      metaDescription:
        'Licensed residential electricians for homes across Melbourne’s northern and eastern suburbs. Repairs, rewiring, lighting, switchboards and renovations. Request a free quote.',
      h1: 'Residential Electrician in Melbourne',
      intro: [
        'Your home’s electrical system works hard every day, and most of it is hidden behind walls and ceilings. When something needs adding, fixing or upgrading, you want an electrician who turns up when they say, explains things plainly, and does work you never have to think about again.',
        'We look after houses, units and townhouses across Melbourne’s northern and eastern suburbs — from Federation-era homes with original wiring to brand-new builds that need a few extra circuits.',
      ],
      sections: [
        {
          heading: 'Electrical work for every room',
          body: 'Most home jobs fall into a few groups. Whatever yours is, we’ll scope it properly and give you a written quote before any work starts.',
          points: ['Extra power points, USB outlets and dedicated appliance circuits', 'Indoor and outdoor lighting, dimmers and LED upgrades', 'Switchboard upgrades and safety switches', 'Smoke alarms, ceiling fans and exhaust fans', 'Rewiring for older homes', 'Kitchen, bathroom and extension electrical'],
        },
        {
          heading: 'Older homes and rewiring',
          body: 'Many Melbourne homes still run on wiring and switchboards that were never designed for today’s appliances. Signs include rubberised or cloth-covered cable, ceramic fuses, and circuits that trip or run warm. We can inspect what you have and tell you honestly whether it needs replacing now, later, or not at all.',
        },
        {
          heading: 'Renovations and extensions',
          body: 'Bringing an electrician in early saves money. We can walk the plans with you or your builder, mark out lighting and power positions, run cabling at rough-in, then return for fit-off once walls are lined.',
        },
      ],
      problems: [
        { title: 'Circuits keep tripping', body: 'Usually a faulty appliance, an overloaded circuit or moisture getting in. We find the cause rather than just resetting it.' },
        { title: 'Not enough power points', body: 'Power boards and extension leads are a sign the room needs more outlets. Adding them is often quicker than people expect.' },
        { title: 'Flickering or dim lights', body: 'Can point to loose connections, incompatible dimmers or ageing fittings — worth checking before it gets worse.' },
        { title: 'Old fuse-style switchboard', body: 'Older boards often lack safety switches. An upgrade adds protection and capacity for modern appliances.' },
      ],
      faqs: [
        { q: 'Do you provide a Certificate of Electrical Safety?', a: 'Yes. In Victoria, a licensed electrician must issue a Certificate of Electrical Safety (CES) for prescribed electrical work. We provide one for all work that requires it.' },
        { q: 'Can you work on older homes with original wiring?', a: 'Yes. We regularly work in older homes. We’ll inspect the existing wiring and switchboard and explain any safety issues before recommending work.' },
        { q: 'How do quotes work?', a: 'Tell us about the job through the quote form or by phone. Simple jobs can often be quoted from photos; larger jobs usually need a quick site visit first.' },
        { q: 'Will you clean up after the job?', a: 'Yes. We use drop sheets where needed and take away offcuts and packaging when we’re done.' },
      ],
    },
  },
  {
    id: 'commercial',
    title: 'Commercial Electrical',
    icon: Building2,
    image: 'commercial',
    summary: 'Fit-outs, maintenance and upgrades for offices, retail, hospitality and light industrial sites.',
    description:
      'We work with business owners, facility and property managers, and builders on commercial electrical projects of all sizes. We plan around your trading hours, keep disruption down, and document our work clearly.',
    includes: ['Office and retail fit-outs', 'Three-phase power', 'Commercial LED lighting upgrades', 'Emergency and exit lighting', 'Planned maintenance and fault-finding'],
    benefits: ['Work scheduled around trading hours', 'Clear documentation for property managers', 'Single point of contact for your site'],
    related: ['lighting', 'data', 'inspections'],
    detail: {
      path: 'commercial-electrician-melbourne',
      seoTitle: 'Commercial Electrician Melbourne | Fit-outs & Maintenance',
      metaDescription:
        'Commercial electrical services for offices, retail and hospitality across Melbourne’s north and east. Fit-outs, three-phase, LED upgrades and maintenance. Get a quote.',
      h1: 'Commercial Electrician in Melbourne',
      intro: [
        'For a business, electrical problems cost more than the repair itself — they cost trading time. We help offices, shops, cafés, clinics, warehouses and strata properties keep their power, lighting and data running, with work planned around how you operate.',
        'Whether you’re fitting out a new tenancy, upgrading tired lighting, or need a reliable electrician on call for maintenance, we’ll give you a clear scope and keep you updated from start to finish.',
      ],
      sections: [
        {
          heading: 'What we do for businesses',
          body: 'Commercial work covers a broad range. Common requests include:',
          points: ['New tenancy and refurbishment fit-outs', 'Three-phase power for equipment and machinery', 'LED lighting upgrades to cut running costs', 'Emergency and exit lighting installation and testing', 'Data and network cabling', 'Switchboard upgrades and fault-finding'],
        },
        {
          heading: 'Working around your trading hours',
          body: 'We can schedule disruptive work before opening, after close or across weekends where needed, and we plan shutdowns in advance so you can notify staff and customers.',
        },
        {
          heading: 'For property and facility managers',
          body: 'We provide clear quotes, photos of completed work and the paperwork you need for your records, so it’s easy to approve jobs and keep compliance files up to date.',
        },
      ],
      problems: [
        { title: 'Lighting is outdated or expensive to run', body: 'Older fluorescent and halogen lighting can often be replaced with LED fittings that use less power and need less maintenance.' },
        { title: 'Not enough power for new equipment', body: 'New ovens, compressors or machinery may need dedicated circuits or three-phase supply. We assess capacity before you buy.' },
        { title: 'Recurring faults disrupting trade', body: 'Intermittent trips and outages need methodical fault-finding, not guesswork. We trace the root cause and fix it properly.' },
        { title: 'Tenancy changes', body: 'New layouts mean moving power, data and lighting. We work with your builder or shopfitter to keep the program on track.' },
      ],
      faqs: [
        { q: 'Can you work after hours?', a: 'Yes, where the job calls for it. We’ll agree times with you upfront and include any after-hours rates in the quote.' },
        { q: 'Do you work with builders and shopfitters?', a: 'Yes. We regularly coordinate with builders, shopfitters and other trades on fit-out programs.' },
        { q: 'Do you test emergency and exit lighting?', a: 'We install, maintain and test emergency and exit lighting. Ask us about the testing schedule that applies to your building.' },
      ],
    },
  },
  {
    id: 'repairs',
    title: 'Electrical Repairs & Maintenance',
    icon: Wrench,
    image: 'repairs',
    summary: 'Fault-finding and repairs for tripping circuits, dead outlets, lighting faults and more.',
    description:
      'When something stops working, we find out why. Our electricians trace faults methodically, explain what went wrong, and fix it properly so it doesn’t come back.',
    includes: ['Tripping safety switches and breakers', 'Dead or damaged power points', 'Lighting faults', 'Burning smells or hot fittings', 'Storm and water damage assessment'],
    benefits: ['Root cause found, not just reset', 'Plain-English explanation of the fault', 'Upfront pricing before repairs'],
    related: ['emergency', 'inspections', 'switchboards'],
    detail: {
      path: 'electrical-repairs-melbourne',
      seoTitle: 'Electrical Repairs Melbourne | Fault Finding & Fixes',
      metaDescription:
        'Electrical fault-finding and repairs across Melbourne’s north and east. Tripping circuits, dead power points, lighting faults and damaged wiring. Book a licensed electrician.',
      h1: 'Electrical Repairs in Melbourne',
      intro: [
        'Electrical faults are frustrating, and some are dangerous. A safety switch that keeps tripping, a power point that has stopped working or a light that buzzes are all your system telling you something is wrong.',
        'We find the cause, explain it in plain English and fix it properly — with a clear price before we start any repair.',
      ],
      sections: [
        {
          heading: 'How we find the fault',
          body: 'Good repairs start with good diagnosis. We isolate circuits, test insulation and connections, and check appliances on the affected circuit, so we fix the actual problem rather than the symptom.',
        },
        {
          heading: 'Common repairs',
          body: 'Some of the faults we’re called out for most often:',
          points: ['Safety switches (RCDs) tripping repeatedly', 'Power points or lights not working', 'Scorch marks, buzzing or warm switches and outlets', 'Damaged cables from renovations or pests', 'Outdoor fittings affected by weather', 'Faulty light switches and dimmers'],
        },
        {
          heading: 'When to stop using a circuit',
          body: 'If you notice a burning smell, scorch marks, sparking or a fitting that is hot to touch, switch off the circuit at the switchboard if it’s safe to do so, stop using it, and call a licensed electrician.',
        },
      ],
      problems: [
        { title: 'Safety switch keeps tripping', body: 'Often caused by a faulty appliance or moisture. We test each circuit and appliance to pinpoint it.' },
        { title: 'Half the house has no power', body: 'Could be a tripped protection device, a failed connection or a supply issue. We check your installation and advise if the distributor needs to be contacted.' },
        { title: 'Buzzing switches or outlets', body: 'Usually a loose or deteriorating connection — one to fix promptly, as it can overheat.' },
        { title: 'Lights flicker when appliances start', body: 'May indicate a loaded circuit or a poor connection. We’ll measure and advise.' },
      ],
      faqs: [
        { q: 'Should I keep resetting a tripping safety switch?', a: 'If it trips once and resets, it may have been a one-off. If it keeps tripping, it’s doing its job by detecting a fault — have an electrician find the cause.' },
        { q: 'Can you repair rather than replace?', a: 'Where a repair is safe and sensible, yes. If replacement is the better option we’ll explain why and give you the choice.' },
        { q: 'Do you charge a call-out fee?', a: 'Our pricing is explained when you book, before anyone arrives. [Business to confirm call-out pricing.]' },
      ],
    },
  },
  {
    id: 'lighting',
    title: 'Lighting Installation',
    icon: Lightbulb,
    image: 'lighting',
    summary: 'LED downlights, pendants, feature, architectural and outdoor lighting.',
    description:
      'Good lighting changes how a space feels and works. We install everything from LED downlight upgrades to pendant clusters, strip lighting, garden lighting and smart dimming.',
    includes: ['LED downlight upgrades', 'Pendants and feature lighting', 'LED strip and joinery lighting', 'Outdoor, garden and security lighting', 'Dimmers and smart lighting controls'],
    benefits: ['Lower running costs with LED', 'Lighting layouts planned with you', 'Compatible dimmers and drivers specified'],
    related: ['residential', 'renovation', 'commercial'],
    detail: {
      path: 'lighting-installation-melbourne',
      seoTitle: 'Lighting Installation Melbourne | LED, Feature & Outdoor',
      metaDescription:
        'Professional lighting installation across Melbourne’s northern and eastern suburbs. LED downlights, pendants, strip lighting and outdoor lighting. Free quotes.',
      h1: 'Lighting Installation in Melbourne',
      intro: [
        'Lighting is one of the simplest ways to transform a home or workplace. The right fittings in the right places make rooms feel larger, warmer and more usable — and modern LEDs can do it while using less power.',
        'We install, upgrade and repair indoor and outdoor lighting, and we can help you plan a layout if you’re not sure where to start.',
      ],
      sections: [
        {
          heading: 'Indoor lighting',
          body: 'From practical task lighting to statement pieces:',
          points: ['LED downlight upgrades and new layouts', 'Pendants over benches, dining tables and stairwells', 'LED strip lighting in joinery, kickboards and shelving', 'Wall lights and picture lights', 'Bathroom lighting and heat-light combinations'],
        },
        {
          heading: 'Outdoor and garden lighting',
          body: 'Outdoor lighting adds security and lets you use your garden after dark. We install weatherproof fittings, sensor lights, path and step lights, deck lighting and facade lighting, using fittings rated for outdoor conditions.',
        },
        {
          heading: 'Dimmers and controls',
          body: 'Not every LED works with every dimmer, which causes flicker and buzzing. We match fittings, drivers and dimmers so they work together, and can install smart switches and scene control if you want them.',
        },
      ],
      problems: [
        { title: 'Rooms feel dark or flat', body: 'Usually a layout issue rather than a brightness issue. Layering ambient, task and feature light makes a big difference.' },
        { title: 'Old halogen downlights', body: 'Halogens run hot and use more power. LED replacements are cooler, more efficient and last longer.' },
        { title: 'Flickering LEDs', body: 'Often caused by incompatible dimmers or drivers. We diagnose and replace the right component.' },
        { title: 'Dark paths and entries', body: 'Sensor and path lighting improves safety and security around the house.' },
      ],
      faqs: [
        { q: 'Can you supply the light fittings?', a: 'Yes. We can supply quality fittings or install ones you’ve chosen, as long as they’re compliant for use in Australia.' },
        { q: 'Can I keep my existing dimmers with new LEDs?', a: 'Sometimes. Many older dimmers aren’t designed for LED loads. We’ll check compatibility and recommend replacements if needed.' },
        { q: 'Do you help with lighting design?', a: 'We can recommend layouts and fittings for most residential and small commercial spaces, and work alongside your designer or architect on larger projects.' },
      ],
    },
  },
  {
    id: 'switchboards',
    title: 'Switchboard Upgrades',
    icon: Gauge,
    image: 'switchboard',
    summary: 'Replace old fuse boards with modern switchboards and safety switches.',
    description:
      'Your switchboard is the heart of your electrical system. Upgrading an old fuse board adds safety switches, more capacity, and clear labelling — and is often needed before adding solar, an EV charger or major appliances.',
    includes: ['Fuse board replacement', 'Safety switch (RCD) installation', 'Additional circuits and capacity', 'Surge protection', 'Clear circuit labelling'],
    benefits: ['Improved protection against electric shock', 'Capacity for modern appliances', 'Ready for EV chargers and solar'],
    related: ['ev-charger', 'inspections', 'residential'],
    detail: {
      path: 'switchboard-upgrades-melbourne',
      seoTitle: 'Switchboard Upgrades Melbourne | Safety Switch Installation',
      metaDescription:
        'Switchboard upgrades and safety switch installation across Melbourne’s north and east. Replace old fuse boards with modern, labelled switchboards. Free quotes.',
      h1: 'Switchboard Upgrades in Melbourne',
      intro: [
        'Many Melbourne homes still have switchboards with ceramic fuses, no safety switches and little room for new circuits. They were fine when they were installed — but households now run far more appliances than they were ever designed for.',
        'A modern switchboard gives you safety switches on your circuits, clear labelling, room to grow, and peace of mind.',
      ],
      sections: [
        {
          heading: 'Signs your switchboard needs attention',
          body: 'Not every old board needs replacing straight away, but these are worth a check:',
          points: ['Ceramic rewireable fuses instead of circuit breakers', 'No safety switches (RCDs), or only one', 'Frequent tripping or blown fuses', 'Scorch marks, burning smells or a warm board', 'Asbestos-backed panels in older homes', 'No space to add new circuits'],
        },
        {
          heading: 'What an upgrade involves',
          body: 'We assess your existing installation, recommend the right board and protection for your home, and schedule the changeover — usually with a planned power-off period agreed in advance. Every circuit is tested and labelled, and we issue a Certificate of Electrical Safety on completion.',
        },
        {
          heading: 'Planning for EV charging, solar or batteries?',
          body: 'These often need spare capacity and space on the switchboard. Upgrading first — or at the same time — avoids doing the work twice.',
        },
      ],
      problems: [
        { title: 'Fuses keep blowing', body: 'A sign circuits are overloaded or faulty. Modern breakers and proper circuit separation solve this.' },
        { title: 'No safety switches', body: 'Safety switches cut power quickly when they detect current leaking to earth, reducing the risk of electric shock.' },
        { title: 'Selling or renting the property', body: 'An up-to-date switchboard can help with buyer confidence and rental safety checks.' },
        { title: 'Asbestos switchboard panel', body: 'Older boards may be mounted on asbestos-containing panels. These must be handled by appropriately licensed removalists — we’ll advise on next steps.' },
      ],
      faqs: [
        { q: 'How long does a switchboard upgrade take?', a: 'A typical home upgrade takes most of a day, depending on the board and any extra work. We’ll confirm the expected power-off time in your quote.' },
        { q: 'Will my power be off all day?', a: 'Power will be off while the changeover happens. We plan the timing with you in advance so you can prepare.' },
        { q: 'What if my board has asbestos?', a: 'If we suspect an asbestos-containing panel, we’ll explain the options. Removal must be done safely and by suitably licensed people.' },
      ],
    },
  },
  {
    id: 'powerpoints',
    title: 'Power Point Installation',
    icon: Plug,
    image: 'powerpoints',
    summary: 'New and relocated power points, USB outlets and dedicated appliance circuits.',
    description:
      'Running out of outlets? We add, move and upgrade power points throughout your home or workplace — including USB-C outlets, outdoor weatherproof points and dedicated circuits for heavy appliances.',
    includes: ['Additional double power points', 'USB and USB-C outlets', 'Outdoor weatherproof outlets', 'Dedicated appliance circuits', 'Relocating existing outlets'],
    benefits: ['Fewer power boards and leads', 'Outlets where you actually need them', 'Safer loading of circuits'],
    related: ['residential', 'switchboards', 'data'],
  },
  {
    id: 'smoke-alarms',
    title: 'Smoke Alarm Installation',
    icon: AlarmSmoke,
    image: 'smokeAlarms',
    summary: 'Hardwired and interconnected smoke alarms installed, tested and maintained.',
    description:
      'Working smoke alarms save lives. We install, replace, test and maintain hardwired and interconnected smoke alarms for homeowners, landlords and property managers, in line with applicable Victorian requirements.',
    includes: ['Hardwired 240V smoke alarms', 'Interconnected alarm systems', 'Replacement of expired alarms', 'Testing and maintenance', 'Support for rental property safety checks'],
    benefits: ['Alarms positioned to suit your layout', 'Hardwired installation by a licensed electrician', 'Help for landlords meeting their obligations'],
    related: ['inspections', 'residential', 'repairs'],
    detail: {
      path: 'smoke-alarm-installation-melbourne',
      seoTitle: 'Smoke Alarm Installation Melbourne | Hardwired & Interconnected',
      metaDescription:
        'Hardwired and interconnected smoke alarm installation, replacement and testing in Melbourne’s north and east. For homeowners, landlords and property managers.',
      h1: 'Smoke Alarm Installation in Melbourne',
      intro: [
        'Smoke alarms are one of the simplest, most important safety devices in any home. They only help if they’re the right type, in the right place, and actually working.',
        'We install, replace and test hardwired and interconnected smoke alarms for homeowners, landlords and property managers across Melbourne’s north and east.',
      ],
      sections: [
        {
          heading: 'Hardwired and interconnected alarms',
          body: 'Hardwired alarms run on mains power with a backup battery, so they don’t rely on someone remembering to change batteries. Interconnected alarms go further: when one detects smoke, they all sound — so you’ll hear it wherever you are in the house. A hardwired smoke alarm must be installed by a qualified electrician.',
        },
        {
          heading: 'For landlords and property managers',
          body: 'Victorian rental providers have obligations around smoke alarms, including annual smoke alarm safety checks, along with gas and electrical safety checks every two years. We can install, replace and test alarms and provide records for your files. Check Consumer Affairs Victoria for the current requirements that apply to your property.',
        },
        {
          heading: 'Replacing old alarms',
          body: 'Smoke alarms don’t last forever — manufacturers specify a replacement date, commonly around ten years. If your alarms are yellowed, chirping, or you can’t find a date on them, it’s time to have them checked.',
        },
      ],
      problems: [
        { title: 'Alarm chirping', body: 'Usually a low backup battery or an alarm reaching end of life. We’ll check and replace as needed.' },
        { title: 'False alarms from the kitchen', body: 'Alarm type and position matter. We can recommend a more suitable location or alarm type.' },
        { title: 'Alarms past their expiry', body: 'Expired alarms may not detect smoke reliably. We replace them with current models.' },
        { title: 'Renovating or extending', body: 'New bedrooms and hallways may need additional alarms. Plan them in at rough-in.' },
      ],
      faqs: [
        { q: 'Can I install a hardwired smoke alarm myself?', a: 'No. In Victoria, hardwired smoke alarms must be installed by a qualified electrician. Anyone can change a smoke alarm battery.' },
        { q: 'How often should smoke alarms be tested?', a: 'Follow the manufacturer’s instructions — regular push-button testing is recommended. For rental properties, Victorian rules require smoke alarm safety checks at least every 12 months.' },
        { q: 'Do you work with property managers?', a: 'Yes. We can coordinate access with tenants and provide records of the work completed.' },
      ],
    },
  },
  {
    id: 'ceiling-fans',
    title: 'Ceiling Fan Installation',
    icon: Fan,
    image: 'ceilingFans',
    summary: 'New and replacement ceiling fans, with or without lights, including DC fans.',
    description:
      'Ceiling fans are an efficient way to stay comfortable through Melbourne’s summers. We install new fans, replace old ones and add wall controls, including quiet, energy-efficient DC models.',
    includes: ['New fan installation', 'Fan replacement', 'Fans with integrated lights', 'Wall controllers and remotes', 'Outdoor-rated fans for alfresco areas'],
    benefits: ['Secure mounting and balancing', 'Quiet, efficient DC options', 'Lower cooling costs'],
    related: ['lighting', 'residential', 'powerpoints'],
  },
  {
    id: 'ev-charger',
    title: 'EV Charger Installation',
    icon: EvCharger,
    image: 'evCharger',
    summary: 'Home and workplace electric vehicle chargers, installed and configured.',
    description:
      'Charge faster and more conveniently at home or at work. We assess your switchboard and supply, recommend a suitable charger, and install it neatly and safely.',
    includes: ['Wall-mounted home chargers', 'Single and three-phase options', 'Switchboard capacity assessment', 'Dedicated circuits and protection', 'Workplace and multi-bay chargers'],
    benefits: ['Faster charging than a standard outlet', 'Installation sized to your supply', 'Neat cable runs and mounting'],
    related: ['switchboards', 'residential', 'commercial'],
    detail: {
      path: 'ev-charger-installation-melbourne',
      seoTitle: 'EV Charger Installation Melbourne | Home & Workplace',
      metaDescription:
        'Home and workplace EV charger installation across Melbourne’s northern and eastern suburbs. Switchboard assessment, single and three-phase chargers. Get a quote.',
      h1: 'EV Charger Installation in Melbourne',
      intro: [
        'Charging from a standard power point works, but it’s slow. A dedicated wall charger is faster, more convenient and designed for the job.',
        'We assess your home or workplace supply and switchboard, help you choose a charger that suits your vehicle and driving, and install it safely with a dedicated circuit and the right protection.',
      ],
      sections: [
        {
          heading: 'How installation works',
          body: 'Every property is different, so we start by looking at your setup:',
          points: ['Check your supply (single or three-phase) and switchboard capacity', 'Recommend a charger and location that suits your parking', 'Install a dedicated circuit with appropriate protection', 'Mount and commission the charger', 'Explain how to use it, including any app or scheduling features'],
        },
        {
          heading: 'Does my switchboard need upgrading?',
          body: 'An EV charger is a significant load. Older switchboards may not have the space or protection needed. If an upgrade is required, we’ll tell you upfront and can do both jobs together.',
        },
        {
          heading: 'Workplaces and multi-unit properties',
          body: 'For businesses, body corporates and apartment buildings, we can assess capacity across multiple bays and recommend chargers with load management so multiple vehicles can charge without overloading the supply.',
        },
      ],
      problems: [
        { title: 'Charging takes too long', body: 'A dedicated charger can be significantly faster than a standard outlet, depending on your car and supply.' },
        { title: 'No power point near the parking', body: 'We can run a dedicated circuit to your garage, carport or driveway.' },
        { title: 'Unsure which charger to buy', body: 'We’ll recommend options based on your vehicle, supply and how you drive.' },
        { title: 'Planning solar too', body: 'Some chargers can prioritise solar energy. We can factor this into your choice.' },
      ],
      faqs: [
        { q: 'Can you supply the charger?', a: 'Yes, we can supply a charger or install one you’ve already purchased, as long as it’s suitable for use in Australia.' },
        { q: 'Do I need three-phase power?', a: 'Not necessarily. Most home chargers run on single-phase. Three-phase allows higher charging speeds for vehicles that support it.' },
        { q: 'How long does installation take?', a: 'Many straightforward installations are completed within a few hours. Switchboard upgrades or long cable runs take longer — we’ll confirm in your quote.' },
      ],
    },
  },
  {
    id: 'inspections',
    title: 'Safety Inspections',
    icon: ClipboardCheck,
    image: 'inspections',
    summary: 'Electrical safety checks for homes, rentals, purchases and businesses.',
    description:
      'Know exactly what condition your electrical system is in. We inspect and test switchboards, wiring, outlets, lighting and safety switches, and give you a clear report of what we found.',
    includes: ['Rental property electrical safety checks', 'Pre-purchase electrical inspections', 'Safety switch testing', 'Switchboard and wiring assessment', 'Written findings and recommendations'],
    benefits: ['Clear, prioritised findings', 'Helps landlords meet obligations', 'Peace of mind for buyers and owners'],
    related: ['smoke-alarms', 'switchboards', 'repairs'],
  },
  {
    id: 'data',
    title: 'Data & Network Cabling',
    icon: Network,
    image: 'data',
    summary: 'Structured cabling, data points, TV points and network installations.',
    description:
      'Reliable connectivity starts with good cabling. We install data points, network cabling, TV antenna points and small network cabinets for homes and offices.',
    includes: ['Cat6 data points', 'Home and office network cabling', 'TV and antenna points', 'Patch panels and network cabinets', 'NBN-ready cabling'],
    benefits: ['Faster, more reliable than Wi-Fi alone', 'Neat, labelled installations', 'Planned for future needs'],
    related: ['commercial', 'powerpoints', 'renovation'],
  },
  {
    id: 'emergency',
    title: 'Emergency Electrical Services',
    icon: Siren,
    image: 'emergency',
    summary: 'Urgent help for loss of power, dangerous faults and storm damage.',
    description:
      'Some electrical problems can’t wait. Call us for urgent faults such as loss of power, burning smells or damaged wiring. Availability depends on our schedule — call to check.',
    includes: ['Loss of power to part or all of a property', 'Burning smells or smoke from fittings', 'Storm and water damage', 'Exposed or damaged wiring', 'Make-safe work'],
    benefits: ['Fast phone triage', 'Make-safe first, then repair', 'Clear pricing before work'],
    related: ['repairs', 'switchboards', 'inspections'],
    detail: {
      path: 'emergency-electrician-melbourne',
      seoTitle: 'Emergency Electrician Melbourne | Urgent Electrical Repairs',
      metaDescription:
        'Urgent electrical help across Melbourne’s north and east — loss of power, burning smells, storm damage and dangerous faults. Call to check availability.',
      h1: 'Emergency Electrician in Melbourne',
      intro: [
        'When power goes out, a fitting starts smoking or storm water gets into your wiring, you need someone who knows what to do. We provide urgent electrical help across Melbourne’s north and east, subject to availability.',
        'Call us and describe what’s happening. We’ll tell you what to do right now to stay safe, and when we can get there.',
      ],
      sections: [
        {
          heading: 'What counts as an electrical emergency?',
          body: 'Call promptly if you have:',
          points: ['Burning smells, smoke or scorch marks from outlets, switches or the switchboard', 'Sparking fittings or exposed live wiring', 'Loss of power to part or all of the property (after checking for a wider outage)', 'Water in contact with electrical fittings', 'Storm or impact damage to wiring or the point of attachment'],
        },
        {
          heading: 'What to do while you wait',
          body: 'If it’s safe, switch off the main switch at your switchboard. Keep people away from damaged fittings and never touch fallen powerlines — stay well clear. If there is a fire, or anyone has had an electric shock or is injured, call 000 immediately.',
        },
        {
          heading: 'Make safe, then repair',
          body: 'Our first priority is making the installation safe. Once it is, we’ll explain the repair options and costs so you can decide how to proceed.',
        },
      ],
      problems: [
        { title: 'Total loss of power', body: 'Check whether neighbours are affected. If it’s just you, the fault may be in your installation, mains or meter box.' },
        { title: 'Smoke or burning smell', body: 'Turn off power at the switchboard if safe and call. Call 000 if there is fire.' },
        { title: 'Storm or water damage', body: 'Don’t touch wet fittings. Switch off at the main switch if it is safe and dry to reach.' },
        { title: 'Fallen powerlines', body: 'Stay at least 8 metres away and call your electricity distributor’s faults line, or 000 if there is immediate danger.' },
      ],
      faqs: [
        { q: 'Are you available 24/7?', a: 'Emergency availability depends on our schedule. Please call to check — we’ll be upfront about when we can attend. [Business to confirm emergency hours.]' },
        { q: 'Who do I call for a street-wide outage?', a: 'If your whole street is out, contact your electricity distributor’s faults and emergencies line — their number is on your electricity bill.' },
        { q: 'Is there an after-hours rate?', a: 'Urgent and after-hours work may attract a different rate. We’ll tell you the cost before any work starts.' },
      ],
    },
  },
];

export const serviceById = (id: string) => services.find((s) => s.id === id);
export const detailServices = services.filter((s): s is Service & { detail: ServiceDetail } => Boolean(s.detail));
export const servicePath = (s: Service) => (s.detail ? `/services/${s.detail.path}` : `/services#${s.id}`);
