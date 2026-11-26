import { 
  Customer, 
  Property, 
  ServiceItem, 
  Technician, 
  Booking, 
  WorkOrder, 
  EstimateRequest, 
  MaintenancePlan, 
  Subscription, 
  PaymentRecord, 
  ActivityItem, 
  CompanySettings 
} from '../types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-001',
    firstName: 'Alex',
    lastName: 'Mercer',
    email: 'alex.mercer@gmail.com',
    phone: '(408) 555-0142',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-001',
    createdAt: '2026-03-12',
    status: 'active',
    notes: 'Long-time customer. Prefers morning appointments. Dogs kept in back yard.'
  },
  {
    id: 'CUST-002',
    firstName: 'Claire',
    lastName: 'Delaney',
    email: 'claire.delaney@oaklandhills.net',
    phone: '(510) 555-0193',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-003',
    createdAt: '2026-04-18',
    status: 'active',
    notes: 'Home Plus subscriber. Renovation planned for summer.'
  },
  {
    id: 'CUST-003',
    firstName: 'Marcus',
    lastName: 'Holloway',
    email: 'marcus.h@sfbaysolutions.com',
    phone: '(415) 555-0187',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-004',
    createdAt: '2026-05-02',
    status: 'active',
    notes: 'Commercial/Residential owner in Mission District.'
  },
  {
    id: 'CUST-004',
    firstName: 'Sarah',
    lastName: 'Kaufman',
    email: 'skaufman@marinliving.org',
    phone: '(415) 555-0121',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-005',
    createdAt: '2026-06-14',
    status: 'active',
    notes: 'Complete Care member. Requires keycode lockbox #4920.'
  },
  {
    id: 'CUST-005',
    firstName: 'Julian',
    lastName: 'Vargas',
    email: 'julian.vargas@baytech.io',
    phone: '(650) 555-0164',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-006',
    createdAt: '2026-07-20',
    status: 'active',
    notes: 'High tech residence in Palo Alto.'
  },
  {
    id: 'CUST-006',
    firstName: 'Nadia',
    lastName: 'Patel',
    email: 'nadia.patel@berkeleyedu.org',
    phone: '(510) 555-0177',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-007',
    createdAt: '2026-08-05',
    status: 'active',
    notes: 'Victorian craftsman home with antique fixtures.'
  },
  {
    id: 'CUST-007',
    firstName: 'David',
    lastName: 'Sterling',
    email: 'dsterling@losgatosestates.com',
    phone: '(408) 555-0133',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-008',
    createdAt: '2026-09-11',
    status: 'active',
    notes: 'Large estate, periodic gutter and roof deck upkeep.'
  },
  {
    id: 'CUST-008',
    firstName: 'Rachel',
    lastName: 'Kim',
    email: 'rachel.kim@sanmateocorp.com',
    phone: '(650) 555-0155',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-009',
    createdAt: '2026-10-01',
    status: 'active',
    notes: 'Modern townhouse in downtown San Mateo.'
  },
  {
    id: 'CUST-009',
    firstName: 'Thomas',
    lastName: 'Wright',
    email: 'twright@walnutcreek.me',
    phone: '(925) 555-0199',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-010',
    createdAt: '2026-10-19',
    status: 'inactive',
    notes: 'Seasonal resident. Snowbird profile.'
  },
  {
    id: 'CUST-010',
    firstName: 'Evelyn',
    lastName: 'Brooks',
    email: 'evelyn.brooks@sfarts.org',
    phone: '(415) 555-0162',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=250&q=80',
    defaultPropertyId: 'PROP-011',
    createdAt: '2026-11-04',
    status: 'active',
    notes: 'Pacific Heights condo owner. Strict HOA guidelines.'
  }
];

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'PROP-001',
    customerId: 'CUST-001',
    nickname: 'Primary Residence',
    street: '1248 Willow Creek Drive',
    city: 'San Jose',
    state: 'CA',
    zipCode: '95125',
    propertyType: 'Single Family',
    accessInstructions: 'Side gate is unlocked. Keypad code on front door is 2841.',
    isDefault: true
  },
  {
    id: 'PROP-002',
    customerId: 'CUST-001',
    nickname: 'Willow Glen Rental',
    street: '840 Lincoln Avenue',
    city: 'San Jose',
    state: 'CA',
    zipCode: '95126',
    propertyType: 'Townhouse',
    accessInstructions: 'Tenant will be home, please ring unit B doorbell.',
    isDefault: false
  },
  {
    id: 'PROP-003',
    customerId: 'CUST-002',
    nickname: 'Oakland Hillside House',
    street: '3420 Skyline Boulevard',
    city: 'Oakland',
    state: 'CA',
    zipCode: '94611',
    propertyType: 'Single Family',
    accessInstructions: 'Steep driveway, please park at the base or in designated guest bay.',
    isDefault: true
  },
  {
    id: 'PROP-004',
    customerId: 'CUST-003',
    nickname: 'Mission Loft',
    street: '725 Valencia Street, Apt 3A',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94110',
    propertyType: 'Condo',
    accessInstructions: 'Buzzer #301. Freight elevator available around the back.',
    isDefault: true
  },
  {
    id: 'PROP-005',
    customerId: 'CUST-004',
    nickname: 'Mill Valley Sanctuary',
    street: '155 Redwood Road',
    city: 'Mill Valley',
    state: 'CA',
    zipCode: '94941',
    propertyType: 'Single Family',
    accessInstructions: 'Lockbox on garden post by the garage. Code 4920.',
    isDefault: true
  },
  {
    id: 'PROP-006',
    customerId: 'CUST-005',
    nickname: 'University Park Home',
    street: '412 Stanford Avenue',
    city: 'Palo Alto',
    state: 'CA',
    zipCode: '94306',
    propertyType: 'Single Family',
    accessInstructions: 'Smart lock pin sent via SMS prior to appointment.',
    isDefault: true
  },
  {
    id: 'PROP-007',
    customerId: 'CUST-006',
    nickname: 'Elmwood Craftsman',
    street: '2819 Stuart Street',
    city: 'Berkeley',
    state: 'CA',
    zipCode: '94705',
    propertyType: 'Single Family',
    accessInstructions: 'Historic woodwork, please wear shoe coverings provided at foyer.',
    isDefault: true
  },
  {
    id: 'PROP-008',
    customerId: 'CUST-007',
    nickname: 'Bear Creek Ranch',
    street: '19420 Montevina Road',
    city: 'Los Gatos',
    state: 'CA',
    zipCode: '95033',
    propertyType: 'Single Family',
    accessInstructions: 'Security gate code #8821. Two resident golden retrievers.',
    isDefault: true
  },
  {
    id: 'PROP-009',
    customerId: 'CUST-008',
    nickname: 'Bay Meadows Townhome',
    street: '2830 Franklin Parkway',
    city: 'San Mateo',
    state: 'CA',
    zipCode: '94403',
    propertyType: 'Townhouse',
    accessInstructions: 'Guest parking across from community park.',
    isDefault: true
  },
  {
    id: 'PROP-010',
    customerId: 'CUST-009',
    nickname: 'Walnut Haven',
    street: '1410 Olympic Boulevard',
    city: 'Walnut Creek',
    state: 'CA',
    zipCode: '94596',
    propertyType: 'Single Family',
    accessInstructions: 'Key with neighbor at #1412 or lockbox on hose bib.',
    isDefault: true
  },
  {
    id: 'PROP-011',
    customerId: 'CUST-010',
    nickname: 'Pacific Heights Flat',
    street: '2100 Broadway, Unit 4B',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94115',
    propertyType: 'Condo',
    accessInstructions: 'Doorman building. Check in with building concierge.',
    isDefault: true
  }
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'SERV-001',
    slug: 'general-handyman',
    name: 'General Handyman',
    category: 'Repairs & Assembly',
    description: 'Everyday repairs, fixture replacements, furniture assembly, and small household fixes.',
    longDescription: 'Our licensed craftsmen tackle everyday home punch lists with meticulous care. Whether you have squeaky doors, loose cabinet hinges, furniture requiring assembly, or small drywall dings, we handle the details that keep your home feeling brand new.',
    startingPrice: 79,
    estimatedDuration: '1 – 2 hours',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isActive: true,
    includes: [
      'Thorough inspection of target items',
      'Door hinges, handles, and lock adjustments',
      'Cabinet hardware alignment and tightening',
      'Curtain rods, blinds, and mirror hanging',
      'Clean-up and debris disposal'
    ],
    expectations: [
      'Handyman arrives with standard tools and common hardware.',
      'Specialty replacement hardware can be provided or purchased on-site.',
      'All work covered by our 30-day craftsmanship guarantee.'
    ],
    faqs: [
      {
        question: 'Do I need to supply screws, anchors, or basic hardware?',
        answer: 'No. Our technicians arrive with professional-grade fasteners, wall anchors, and standard hardware suitable for California residential construction.'
      },
      {
        question: 'What if the job takes longer than the initial estimate?',
        answer: 'We provide upfront transparent time estimates before starting any work. If unforeseen complications arise, we consult you immediately before proceeding.'
      }
    ]
  },
  {
    id: 'SERV-002',
    slug: 'plumbing-repairs',
    name: 'Plumbing Repairs',
    category: 'Plumbing',
    description: 'Faucets, leaks, garbage disposals, running toilets, and minor fixture installations.',
    longDescription: 'Small plumbing issues can quickly evolve into costly structural water damage. Honest Victor provides prompt, neat, and permanent resolutions for dripping faucets, worn toilet valves, sink drain repairs, and disposal replacements.',
    startingPrice: 89,
    estimatedDuration: '1 – 3 hours',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isActive: true,
    includes: [
      'Diagnosis of leaks and water pressure issues',
      'Faucet replacement, cartridge reseating, and washer rebuilds',
      'Toilet valve, flapper, and supply line replacement',
      'P-trap and sink drain repairs',
      'Garbage disposal troubleshooting and installation'
    ],
    expectations: [
      'Water shut-off location verified upon arrival.',
      'Protective dropsheets used under all plumbing fixtures.',
      'Full pressure and leak test conducted prior to departure.'
    ],
    faqs: [
      {
        question: 'Do you handle emergency main line backups?',
        answer: 'We specialize in residential fixture repair, leak resolution, and component replacement. For city-line main sewer backups, we can refer certified municipal excavators.'
      },
      {
        question: 'Can you install a customer-purchased designer faucet?',
        answer: 'Yes! We frequently install premium fixtures from Kohler, Moen, Grohe, California Faucets, and Waterworks.'
      }
    ]
  },
  {
    id: 'SERV-003',
    slug: 'electrical-repairs',
    name: 'Electrical Repairs',
    category: 'Electrical',
    description: 'Switches, outlets, dimmers, ceiling fans, smart doorbells, and light fixture mounting.',
    longDescription: 'Safe, code-compliant electrical maintenance for modern homes. We install contemporary dimmers, upgrade standard outlets to tamper-resistant GFCI/USB receptacles, replace aging light fixtures, and install ceiling fans safely.',
    startingPrice: 99,
    estimatedDuration: '1 – 2 hours',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isActive: true,
    includes: [
      'Circuit safety test and voltage verification',
      'Dimmer and smart switch installation (Lutron, Leviton)',
      'GFCI outlet testing and upgrade for kitchens/baths',
      'Chandelier and recessed trim replacement',
      'Ceiling fan balancing and secure bracket anchoring'
    ],
    expectations: [
      'Breakers turned off during device handling.',
      'All connections double-torqued and wire-nut secured.',
      'Clean faceplates aligned with precision leveling.'
    ],
    faqs: [
      {
        question: 'Can you install smart switches without a neutral wire?',
        answer: 'Yes, we carry Lutron Caséta and compatible smart switches engineered specifically for older homes lacking dedicated neutral wires in switch boxes.'
      },
      {
        question: 'Is it safe to leave power on in other rooms?',
        answer: 'Yes, we isolate only the specific circuit breaker feeding the fixture being serviced.'
      }
    ]
  },
  {
    id: 'SERV-004',
    slug: 'painting-finishing',
    name: 'Painting & Finishing',
    category: 'Finishes',
    description: 'Precision interior paint touch-ups, accent walls, baseboard trim, and drywall patching.',
    longDescription: 'Transform and refresh living spaces with clean edges and flawless coats. From drywall anchor hole patches to complete accent walls and baseboard caulking, our painters respect your home with surgical drop cloth coverage and premium zero-VOC paints.',
    startingPrice: 149,
    estimatedDuration: '2 – 5 hours',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isActive: true,
    includes: [
      'Surface prep: spackling, sanding, and dust removal',
      'High-grade masking and tape sealing on adjacent moldings',
      'Spot priming of bare gypsum and repaired patches',
      'Two coats of durable premium interior enamel or latex',
      'Complete furniture and flooring protection'
    ],
    expectations: [
      'Color matching available with sample swatch or paint code.',
      'Low-odor, ultra-low VOC paints used exclusively indoors.',
      'Room returned to immaculate order upon completion.'
    ],
    faqs: [
      {
        question: 'Can you match my existing paint color if I do not have the can?',
        answer: 'Yes, we take a discreet nickel-sized paint chip from an inconspicuous area and perform digital spectral color matching at Benjamin Moore or Sherwin-Williams.'
      },
      {
        question: 'How long until the paint is safe to touch?',
        answer: 'Modern latex paints are dry to the touch within 1–2 hours and fully cured within 24–48 hours.'
      }
    ]
  },
  {
    id: 'SERV-005',
    slug: 'carpentry-installation',
    name: 'Carpentry & Installation',
    category: 'Carpentry',
    description: 'Custom shelving, TV wall mounting, interior door alignment, and architectural trim work.',
    longDescription: 'Solid woodwork and rock-solid installations. We mount large screen displays into wall studs with concealed in-wall cable channels, build floating shelf arrays, adjust rubbing interior doors, and install crown molding or wainscoting.',
    startingPrice: 119,
    estimatedDuration: '2 – 4 hours',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isActive: true,
    includes: [
      'Electronic stud finding, pipe detection, and live AC scans',
      'Heavy-duty toggle or direct-stud anchoring up to 150 lbs',
      'Laser-level precision alignment',
      'Door hinge shimming and strike plate adjustment',
      'Trim molding mitering and counter-sunk finish nailing'
    ],
    expectations: [
      'Wall integrity verified prior to any heavy mounting.',
      'Clean vacuum collection during all drilling and cutting.',
      'Load-tested mountings demonstrated to customer.'
    ],
    faqs: [
      {
        question: 'Can you mount a 75" or 85" television above a fireplace?',
        answer: 'Yes, we specialize in masonry and drywall fireplace installations using heavy-duty articulating or tilting mounts.'
      },
      {
        question: 'Do you hide the cables inside the wall?',
        answer: 'Yes, where local California fire codes permit, we install in-wall power extension kits to conceal cords completely.'
      }
    ]
  },
  {
    id: 'SERV-006',
    slug: 'property-maintenance',
    name: 'Property Maintenance',
    category: 'Preventative Care',
    description: 'Comprehensive seasonal home checkups, gutter clearing, weatherproofing, and safety audits.',
    longDescription: 'Preventative diligence is the difference between effortless homeownership and thousands of dollars in emergency repairs. Our multi-point property audit inspects roof gutters, exterior caulking, window seals, smoke detectors, and HVAC filters.',
    startingPrice: 129,
    estimatedDuration: '2 – 3 hours',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    isActive: true,
    includes: [
      'Comprehensive 42-point exterior and interior home audit',
      'Smoke and carbon monoxide detector battery testing and replacement',
      'Water heater visual check and pressure relief valve test',
      'Window and door weatherstripping inspection',
      'Comprehensive digital health report delivered to your portal'
    ],
    expectations: [
      'Detailed checklist photographs of all inspected points.',
      'Prioritized recommendations for upcoming seasonal maintenance.',
      'No aggressive upselling — pure objective assessments.'
    ],
    faqs: [
      {
        question: 'How often should a California home receive a maintenance audit?',
        answer: 'We recommend bi-annual inspections: Spring (preparing for dry summer heat) and Autumn (clearing gutters and sealing against winter rains).'
      },
      {
        question: 'Is this service included in your Maintenance Subscriptions?',
        answer: 'Yes, Home Plus and Complete Care members receive scheduled recurring checkups automatically as part of their membership.'
      }
    ]
  },
  {
    id: 'SERV-007',
    slug: 'drywall-wall-patching',
    name: 'Drywall & Wall Patching',
    category: 'Repairs & Assembly',
    description: 'Seamless wall repairs from door knobs, plumbing access cuts, cracks, and moisture stains.',
    longDescription: 'Say goodbye to unsightly dents and gaping holes in your walls. We apply mesh and backing, feather multiple layers of joint compound, and match California orange-peel, knockdown, or smooth level-5 textures.',
    startingPrice: 109,
    estimatedDuration: '1.5 – 3 hours',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    isActive: true,
    includes: [
      'Structural backing wood for holes larger than 4 inches',
      'High-adhesion fiber tape and setting-type joint compound',
      'Multi-stage skim coating with dustless vacuum sanding',
      'Texture replication (orange peel, knockdown, or smooth)',
      'Primer sealer application'
    ],
    expectations: [
      'Repaired section is invisible when painted.',
      'Floors and surrounding furniture wrapped in heavy plastic film.'
    ],
    faqs: [
      {
        question: 'Can you match texture exactly?',
        answer: 'Yes, we test texture spray patterns on a test board first to mirror your specific room texture before applying to your wall.'
      }
    ]
  },
  {
    id: 'SERV-008',
    slug: 'smart-home-fixtures',
    name: 'Smart Home & Fixtures',
    category: 'Electrical',
    description: 'Video doorbells, smart thermostats, digital locksets, security cameras, and automated blinds.',
    longDescription: 'Upgrade your living space into a connected, energy-efficient modern sanctuary. We install Google Nest, Ring, Ecobee, Yale, and Schlage hardware and assist with pairing to your Wi-Fi and smartphone app.',
    startingPrice: 119,
    estimatedDuration: '1 – 2.5 hours',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80',
    featured: false,
    isActive: true,
    includes: [
      'Doorbell transformer voltage verification',
      'Smart lock deadbolt alignment and strike plate mortising',
      'Thermostat wiring compatibility check (C-wire / Power Extender)',
      'Wi-Fi signal strength test at fixture location',
      'Hands-on walkthrough of mobile app features'
    ],
    expectations: [
      'Works with iOS and Android devices.',
      'All original hardware packaged and returned to homeowner.'
    ],
    faqs: [
      {
        question: 'What if my existing doorbell chime does not have enough power?',
        answer: 'We carry compatible 16V/24V high-output step-down transformers to replace aging chime transformers on the spot.'
      }
    ]
  }
];

export const INITIAL_TECHNICIANS: Technician[] = [
  {
    id: 'TECH-001',
    name: 'Marco Silva',
    initials: 'MS',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80',
    phone: '(415) 555-0301',
    email: 'marco.silva@honestvictor-staff.com',
    skills: ['Plumbing Repairs', 'Fixture Installation', 'General Handyman', 'Leak Detection'],
    availability: 'Available',
    activeJobCount: 2,
    rating: 4.95,
    completedJobs: 148
  },
  {
    id: 'TECH-002',
    name: 'David Chen',
    initials: 'DC',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80',
    phone: '(408) 555-0302',
    email: 'david.chen@honestvictor-staff.com',
    skills: ['Electrical Repairs', 'Smart Home', 'Lighting Design', 'Ceiling Fans'],
    availability: 'Available',
    activeJobCount: 1,
    rating: 4.98,
    completedJobs: 210
  },
  {
    id: 'TECH-003',
    name: 'Carlos Ramirez',
    initials: 'CR',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80',
    phone: '(510) 555-0303',
    email: 'carlos.ramirez@honestvictor-staff.com',
    skills: ['Carpentry & Installation', 'Drywall', 'Painting & Finishing', 'Custom Shelving'],
    availability: 'Busy',
    activeJobCount: 3,
    rating: 4.92,
    completedJobs: 184
  },
  {
    id: 'TECH-004',
    name: 'Liam Vance',
    initials: 'LV',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=250&q=80',
    phone: '(415) 555-0304',
    email: 'liam.vance@honestvictor-staff.com',
    skills: ['Property Maintenance', 'Safety Audits', 'General Handyman', 'Weatherproofing'],
    availability: 'Available',
    activeJobCount: 1,
    rating: 4.99,
    completedJobs: 265
  },
  {
    id: 'TECH-005',
    name: 'Elena Rostova',
    initials: 'ER',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=250&q=80',
    phone: '(650) 555-0305',
    email: 'elena.rostova@honestvictor-staff.com',
    skills: ['Painting & Finishing', 'Drywall Texturing', 'Cabinet Refinishing'],
    availability: 'Available',
    activeJobCount: 2,
    rating: 4.94,
    completedJobs: 132
  },
  {
    id: 'TECH-006',
    name: 'Marcus Brody',
    initials: 'MB',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
    phone: '(925) 555-0306',
    email: 'marcus.brody@honestvictor-staff.com',
    skills: ['General Handyman', 'Plumbing', 'Carpentry', 'Door Servicing'],
    availability: 'Off Duty',
    activeJobCount: 0,
    rating: 4.88,
    completedJobs: 98
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'HV-2026-8491',
    customerId: 'CUST-001',
    serviceId: 'SERV-002',
    propertyId: 'PROP-001',
    description: 'Master bathroom vanity faucet drips constantly under moderate water pressure.',
    additionalNotes: 'Please check the shut-off valves under the sink as well.',
    photos: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80'
    ],
    scheduledDate: '2026-12-04',
    timeSlot: '10:00 AM – 12:00 PM',
    startingPrice: 89,
    status: 'Confirmed',
    assignedTechnicianId: 'TECH-001',
    paymentPreference: 'pay_after',
    paymentStatus: 'Pending',
    workOrderId: 'WO-4019',
    createdAt: '2026-11-20'
  },
  {
    id: 'HV-2026-8488',
    customerId: 'CUST-001',
    serviceId: 'SERV-001',
    propertyId: 'PROP-001',
    description: 'Tighten front porch railing and re-hang sliding barn door in pantry.',
    additionalNotes: 'Spare rollers already located inside pantry cupboard.',
    photos: [],
    scheduledDate: '2026-12-11',
    timeSlot: '1:00 PM – 3:00 PM',
    startingPrice: 79,
    status: 'Submitted',
    paymentPreference: 'pay_after',
    paymentStatus: 'Pending',
    createdAt: '2026-11-25'
  },
  {
    id: 'HV-2026-8482',
    customerId: 'CUST-002',
    serviceId: 'SERV-006',
    propertyId: 'PROP-003',
    description: 'Quarterly property maintenance inspection and gutter clearing ahead of rain.',
    additionalNotes: 'Check roof valleys where oak needles collect.',
    photos: [],
    scheduledDate: '2026-12-02',
    timeSlot: '9:00 AM – 11:00 AM',
    startingPrice: 129,
    status: 'Technician Assigned',
    assignedTechnicianId: 'TECH-004',
    paymentPreference: 'online_demo',
    paymentStatus: 'Paid',
    workOrderId: 'WO-4015',
    createdAt: '2026-11-18'
  },
  {
    id: 'HV-2026-8475',
    customerId: 'CUST-003',
    serviceId: 'SERV-003',
    propertyId: 'PROP-004',
    description: 'Install 4 Lutron smart dimmers and replace halogen recessed bulbs with warm LEDs.',
    additionalNotes: 'Breaker panel is in utility closet near front entry.',
    photos: [],
    scheduledDate: '2026-12-05',
    timeSlot: '11:00 AM – 1:00 PM',
    startingPrice: 99,
    status: 'Confirmed',
    assignedTechnicianId: 'TECH-002',
    paymentPreference: 'pay_after',
    paymentStatus: 'Pending',
    workOrderId: 'WO-4018',
    createdAt: '2026-11-19'
  },
  {
    id: 'HV-2026-8469',
    customerId: 'CUST-004',
    serviceId: 'SERV-005',
    propertyId: 'PROP-005',
    description: 'Wall mount 65-inch OLED display and install walnut floating shelf beneath.',
    additionalNotes: 'All hardware and bracket purchased from Sanus.',
    photos: [],
    scheduledDate: '2026-11-28',
    timeSlot: '1:00 PM – 3:00 PM',
    startingPrice: 119,
    status: 'In Progress',
    assignedTechnicianId: 'TECH-003',
    paymentPreference: 'online_demo',
    paymentStatus: 'Paid',
    workOrderId: 'WO-4012',
    createdAt: '2026-11-14'
  },
  {
    id: 'HV-2026-8455',
    customerId: 'CUST-005',
    serviceId: 'SERV-008',
    propertyId: 'PROP-006',
    description: 'Install Google Nest learning thermostat and Ring floodlight camera over garage.',
    additionalNotes: 'Existing doorbell transformer tested at 12V, may need upgrade.',
    photos: [],
    scheduledDate: '2026-11-22',
    timeSlot: '9:00 AM – 11:00 AM',
    startingPrice: 119,
    status: 'Completed',
    assignedTechnicianId: 'TECH-002',
    paymentPreference: 'online_demo',
    paymentStatus: 'Paid',
    workOrderId: 'WO-4009',
    createdAt: '2026-11-10'
  },
  {
    id: 'HV-2026-8440',
    customerId: 'CUST-006',
    serviceId: 'SERV-004',
    propertyId: 'PROP-007',
    description: 'Touch up entryway trim and repaint guest bedroom accent wall in sage green.',
    additionalNotes: 'Paint can provided by homeowner (Benjamin Moore October Mist).',
    photos: [],
    scheduledDate: '2026-11-15',
    timeSlot: '9:00 AM – 1:00 PM',
    startingPrice: 149,
    status: 'Completed',
    assignedTechnicianId: 'TECH-005',
    paymentPreference: 'pay_after',
    paymentStatus: 'Paid',
    workOrderId: 'WO-4006',
    createdAt: '2026-11-05'
  },
  {
    id: 'HV-2026-8433',
    customerId: 'CUST-007',
    serviceId: 'SERV-002',
    propertyId: 'PROP-008',
    description: 'Kitchen disposal humming but not spinning, possible jam or motor failure.',
    additionalNotes: 'Insinkerator Evolution 3/4 HP.',
    photos: [],
    scheduledDate: '2026-12-08',
    timeSlot: '3:00 PM – 5:00 PM',
    startingPrice: 89,
    status: 'Under Review',
    paymentPreference: 'pay_after',
    paymentStatus: 'Pending',
    createdAt: '2026-11-24'
  },
  {
    id: 'HV-2026-8420',
    customerId: 'CUST-008',
    serviceId: 'SERV-007',
    propertyId: 'PROP-009',
    description: 'Patch 5-inch hole behind living room door where stop bumper failed.',
    additionalNotes: 'Smooth wall finish, will need texture blend.',
    photos: [],
    scheduledDate: '2026-11-10',
    timeSlot: '11:00 AM – 1:00 PM',
    startingPrice: 109,
    status: 'Completed',
    assignedTechnicianId: 'TECH-003',
    paymentPreference: 'pay_after',
    paymentStatus: 'Paid',
    workOrderId: 'WO-4002',
    createdAt: '2026-11-01'
  },
  {
    id: 'HV-2026-8411',
    customerId: 'CUST-010',
    serviceId: 'SERV-001',
    propertyId: 'PROP-011',
    description: 'Hang four framed architectural prints in hallway and lubricate sliding pocket door.',
    additionalNotes: 'Laser alignment requested.',
    photos: [],
    scheduledDate: '2026-12-06',
    timeSlot: '1:00 PM – 3:00 PM',
    startingPrice: 79,
    status: 'Confirmed',
    assignedTechnicianId: 'TECH-001',
    paymentPreference: 'online_demo',
    paymentStatus: 'Pending',
    workOrderId: 'WO-4020',
    createdAt: '2026-11-22'
  },
  {
    id: 'HV-2026-8405',
    customerId: 'CUST-002',
    serviceId: 'SERV-003',
    propertyId: 'PROP-003',
    description: 'Upgrade two outdoor patio outlets to weatherproof in-use GFCI receptacles.',
    additionalNotes: 'Outdoor conduit ready.',
    photos: [],
    scheduledDate: '2026-11-12',
    timeSlot: '1:00 PM – 3:00 PM',
    startingPrice: 99,
    status: 'Completed',
    assignedTechnicianId: 'TECH-002',
    paymentPreference: 'online_demo',
    paymentStatus: 'Paid',
    createdAt: '2026-11-04'
  },
  {
    id: 'HV-2026-8399',
    customerId: 'CUST-003',
    serviceId: 'SERV-001',
    propertyId: 'PROP-004',
    description: 'Assemble 8-person Scandinavian dining table and tighten bar stool footrests.',
    additionalNotes: 'Flat-packed boxes located in dining area.',
    photos: [],
    scheduledDate: '2026-10-28',
    timeSlot: '10:00 AM – 1:00 PM',
    startingPrice: 79,
    status: 'Completed',
    assignedTechnicianId: 'TECH-006',
    paymentPreference: 'pay_after',
    paymentStatus: 'Paid',
    createdAt: '2026-10-22'
  },
  {
    id: 'HV-2026-8380',
    customerId: 'CUST-001',
    serviceId: 'SERV-006',
    propertyId: 'PROP-001',
    description: 'Annual autumn property checkup, smoke alarm battery updates, furnace filter replacement.',
    additionalNotes: 'Filters size 20x25x4 already staged in mechanical room.',
    photos: [],
    scheduledDate: '2026-10-15',
    timeSlot: '9:00 AM – 12:00 PM',
    startingPrice: 129,
    status: 'Completed',
    assignedTechnicianId: 'TECH-004',
    paymentPreference: 'online_demo',
    paymentStatus: 'Paid',
    workOrderId: 'WO-3980',
    createdAt: '2026-10-08'
  },
  {
    id: 'HV-2026-8372',
    customerId: 'CUST-009',
    serviceId: 'SERV-005',
    propertyId: 'PROP-010',
    description: 'Repair sticking exterior side passage door and weatherstrip bottom threshold.',
    additionalNotes: 'Slight swelling due to lawn sprinkler overshoot.',
    photos: [],
    scheduledDate: '2026-10-05',
    timeSlot: '11:00 AM – 1:00 PM',
    startingPrice: 119,
    status: 'Completed',
    assignedTechnicianId: 'TECH-003',
    paymentPreference: 'pay_after',
    paymentStatus: 'Paid',
    createdAt: '2026-09-29'
  },
  {
    id: 'HV-2026-8360',
    customerId: 'CUST-005',
    serviceId: 'SERV-002',
    propertyId: 'PROP-006',
    description: 'Water filtration system cartridge replacement and supply line check.',
    additionalNotes: 'Under-sink RO system.',
    photos: [],
    scheduledDate: '2026-12-14',
    timeSlot: '1:00 PM – 3:00 PM',
    startingPrice: 89,
    status: 'Submitted',
    paymentPreference: 'pay_after',
    paymentStatus: 'Pending',
    createdAt: '2026-11-25'
  }
];

export const INITIAL_WORK_ORDERS: WorkOrder[] = [
  {
    id: 'WO-4019',
    bookingId: 'HV-2026-8491',
    customerId: 'CUST-001',
    propertyId: 'PROP-001',
    serviceId: 'SERV-002',
    workDescription: 'Inspect vanity faucet dripping in master bathroom. Disassemble cartridge, inspect seat washers, test shutoff valves.',
    assignedTechnicianId: 'TECH-001',
    scheduledDate: '2026-12-04',
    scheduledTimeSlot: '10:00 AM – 12:00 PM',
    priority: 'Normal',
    status: 'Assigned',
    internalNotes: 'Customer noted dog is friendly. Bring Delta & Moen OEM rebuild kits.',
    createdAt: '2026-11-20'
  },
  {
    id: 'WO-4018',
    bookingId: 'HV-2026-8475',
    customerId: 'CUST-003',
    propertyId: 'PROP-004',
    serviceId: 'SERV-003',
    workDescription: 'Install 4 Lutron smart dimmers and replace halogen recessed bulbs with warm LEDs.',
    assignedTechnicianId: 'TECH-002',
    scheduledDate: '2026-12-05',
    scheduledTimeSlot: '11:00 AM – 1:00 PM',
    priority: 'Normal',
    status: 'Scheduled',
    internalNotes: 'Condo rules require noise between 9am-5pm. Call buzzer #301.',
    createdAt: '2026-11-19'
  },
  {
    id: 'WO-4015',
    bookingId: 'HV-2026-8482',
    customerId: 'CUST-002',
    propertyId: 'PROP-003',
    serviceId: 'SERV-006',
    workDescription: 'Quarterly property maintenance inspection and gutter clearing ahead of rain.',
    assignedTechnicianId: 'TECH-004',
    scheduledDate: '2026-12-02',
    scheduledTimeSlot: '9:00 AM – 11:00 AM',
    priority: 'Normal',
    status: 'Scheduled',
    internalNotes: 'High roofline, bring 24ft fiberglass ladder and blower.',
    createdAt: '2026-11-18'
  },
  {
    id: 'WO-4012',
    bookingId: 'HV-2026-8469',
    customerId: 'CUST-004',
    propertyId: 'PROP-005',
    serviceId: 'SERV-005',
    workDescription: 'Wall mount 65-inch OLED display and install walnut floating shelf beneath.',
    assignedTechnicianId: 'TECH-003',
    scheduledDate: '2026-11-28',
    scheduledTimeSlot: '1:00 PM – 3:00 PM',
    priority: 'High',
    status: 'In Progress',
    internalNotes: 'Redwood wall backing behind sheetrock. Pre-drilling required.',
    createdAt: '2026-11-14'
  },
  {
    id: 'WO-4020',
    bookingId: 'HV-2026-8411',
    customerId: 'CUST-010',
    propertyId: 'PROP-011',
    serviceId: 'SERV-001',
    workDescription: 'Hang 4 framed architectural prints with laser level and adjust pocket door track.',
    assignedTechnicianId: 'TECH-001',
    scheduledDate: '2026-12-06',
    scheduledTimeSlot: '1:00 PM – 3:00 PM',
    priority: 'Low',
    status: 'Assigned',
    internalNotes: 'Doorman building. Check in with lobby manager Frank.',
    createdAt: '2026-11-22'
  },
  {
    id: 'WO-4009',
    bookingId: 'HV-2026-8455',
    customerId: 'CUST-005',
    propertyId: 'PROP-006',
    serviceId: 'SERV-008',
    workDescription: 'Install Google Nest thermostat and Ring floodlight camera.',
    assignedTechnicianId: 'TECH-002',
    scheduledDate: '2026-11-22',
    scheduledTimeSlot: '9:00 AM – 11:00 AM',
    priority: 'Normal',
    status: 'Completed',
    internalNotes: 'Transformer swapped to 24V 40VA. Customer signed test receipt.',
    createdAt: '2026-11-10'
  },
  {
    id: 'WO-4006',
    bookingId: 'HV-2026-8440',
    customerId: 'CUST-006',
    propertyId: 'PROP-007',
    serviceId: 'SERV-004',
    workDescription: 'Touch up entryway trim and repaint guest bedroom accent wall in sage green.',
    assignedTechnicianId: 'TECH-005',
    scheduledDate: '2026-11-15',
    scheduledTimeSlot: '9:00 AM – 1:00 PM',
    priority: 'Normal',
    status: 'Completed',
    internalNotes: 'Craftsman casing intact. Extra paint left in labeled quart jar.',
    createdAt: '2026-11-05'
  },
  {
    id: 'WO-4002',
    bookingId: 'HV-2026-8420',
    customerId: 'CUST-008',
    propertyId: 'PROP-009',
    serviceId: 'SERV-007',
    workDescription: 'Patch 5-inch hole behind living room door and install heavy duty spring stop.',
    assignedTechnicianId: 'TECH-003',
    scheduledDate: '2026-11-10',
    scheduledTimeSlot: '11:00 AM – 1:00 PM',
    priority: 'Normal',
    status: 'Completed',
    internalNotes: 'Feathered compound sanded flat. Primed with Kilz Original.',
    createdAt: '2026-11-01'
  }
];

export const INITIAL_ESTIMATES: EstimateRequest[] = [
  {
    id: 'EST-3091',
    customerId: 'CUST-001',
    propertyId: 'PROP-001',
    projectTitle: 'Custom Redwood Garden Pergola & Lighting',
    projectCategory: 'Carpentry & Outdoor',
    projectDescription: 'Construct a 12x14 freestanding cedar/redwood pergola on our concrete back patio, with integrated low-voltage LED string channels and all-weather junction box.',
    preferredDate: '2027-01-15',
    budgetRange: '$2,500 – $4,500',
    photos: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80'
    ],
    additionalNotes: 'Existing concrete patio is 4 inches thick reinforced. Architectural drawings can be provided.',
    status: 'Estimate Prepared',
    preparedEstimate: {
      labor: 1850,
      materials: 1420,
      additionalCosts: 180,
      discount: 150,
      total: 3300,
      estimatedCompletionTime: '3 business days',
      notes: 'Includes architectural grade heart redwood, Simpson Strong-Tie post bases into concrete, waterproof LED low-voltage driver, and California seismic anchors.',
      preparedAt: '2026-11-22'
    },
    createdAt: '2026-11-19'
  },
  {
    id: 'EST-3088',
    customerId: 'CUST-002',
    propertyId: 'PROP-003',
    projectTitle: 'Kitchen Cabinet Refacing & Soft-Close Hardware',
    projectCategory: 'Cabinetry & Finishes',
    projectDescription: 'Reface 22 shaker cabinet doors in warm ivory, replace hinges with Blum soft-close mechanisms, and install modern brass pulls.',
    preferredDate: '2027-02-01',
    budgetRange: '$3,000 – $6,000',
    photos: [],
    additionalNotes: 'Home Plus subscriber discount applies.',
    status: 'Under Review',
    createdAt: '2026-11-23'
  },
  {
    id: 'EST-3082',
    customerId: 'CUST-004',
    propertyId: 'PROP-005',
    projectTitle: 'Exterior Deck Restoration & Sealant',
    projectCategory: 'Outdoor & Weatherproofing',
    projectDescription: 'Power wash, sand rough boards, replace 4 decayed cedar deck planks, and apply two coats of UV-protective penetrating wood stain.',
    preferredDate: '2026-12-18',
    budgetRange: '$1,800 – $2,800',
    photos: [],
    additionalNotes: 'Approx 480 square feet multilevel deck.',
    status: 'Sent',
    preparedEstimate: {
      labor: 1200,
      materials: 750,
      additionalCosts: 100,
      discount: 0,
      total: 2050,
      estimatedCompletionTime: '2 business days',
      notes: 'Penofin Ultra-Premium penetrating oil finish in Transparent Cedar tone.',
      preparedAt: '2026-11-24'
    },
    createdAt: '2026-11-17'
  },
  {
    id: 'EST-3075',
    customerId: 'CUST-003',
    projectTitle: 'Commercial Studio Soundproofing & Wall Partition',
    propertyId: 'PROP-004',
    projectCategory: 'Interior Remodel',
    projectDescription: 'Build an interior partition wall with acoustic QuietRock drywall, green glue damping compound, and solid core privacy door.',
    preferredDate: '2027-01-20',
    budgetRange: '$4,000 – $7,000',
    photos: [],
    status: 'New',
    createdAt: '2026-11-25'
  },
  {
    id: 'EST-3064',
    customerId: 'CUST-007',
    propertyId: 'PROP-008',
    projectTitle: 'Wine Cellar Custom Racking & Humidity Seal',
    projectCategory: 'Custom Carpentry',
    projectDescription: 'Build custom redwood wine storage for 450 bottles, insulate door perimeter with magnetic weather seals, install WhisperKOOL monitor bracket.',
    preferredDate: '2027-02-15',
    budgetRange: '$3,500 – $5,500',
    photos: [],
    status: 'Accepted',
    preparedEstimate: {
      labor: 2400,
      materials: 1800,
      additionalCosts: 250,
      discount: 200,
      total: 4250,
      estimatedCompletionTime: '4 business days',
      notes: 'All-heart California redwood natural finish, resistant to condensation.',
      preparedAt: '2026-11-15'
    },
    createdAt: '2026-11-08'
  },
  {
    id: 'EST-3052',
    customerId: 'CUST-006',
    propertyId: 'PROP-007',
    projectTitle: 'Restoration of Historic Craftsman Pocket Doors',
    projectCategory: 'Historic Restoration',
    projectDescription: 'Remove binding pocket doors, replace worn overhead brass wheel hangers with ball-bearing rollers, preserve original fir trim.',
    preferredDate: '2026-12-28',
    budgetRange: '$1,200 – $2,000',
    photos: [],
    status: 'Estimate Prepared',
    preparedEstimate: {
      labor: 950,
      materials: 320,
      additionalCosts: 50,
      discount: 0,
      total: 1320,
      estimatedCompletionTime: '1.5 business days',
      notes: 'Johnson Hardware heavy-duty commercial overhead trolley hardware.',
      preparedAt: '2026-11-21'
    },
    createdAt: '2026-11-12'
  }
];

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: 'essential',
    name: 'Essential Care',
    tagline: 'Routine upkeep and proactive seasonal checks for low-maintenance homes.',
    monthlyPrice: 29,
    annualPrice: 299,
    features: [
      'Seasonal maintenance reminder notifications',
      'Annual 42-point property care audit',
      'Priority booking access with 48h guarantee',
      'Digital home health history in customer portal',
      '5% discount on all general handyman labor'
    ],
    description: 'Designed for homeowners who want peace of mind, seasonal guidance, and a trusted professional on speed dial.'
  },
  {
    id: 'plus',
    name: 'Home Plus',
    tagline: 'Comprehensive bi-annual visits and priority scheduling for busy households.',
    monthlyPrice: 59,
    annualPrice: 599,
    popular: true,
    features: [
      'Everything in Essential Care',
      'Bi-annual in-person maintenance checkups (Spring & Autumn)',
      'Gutter inspection & minor debris clearance',
      'Smoke/CO detector battery servicing included',
      'Next-day priority appointment booking',
      '10% discount on all labor and repair estimates',
      'Dedicated lead technician assigned to your property'
    ],
    description: 'Our most popular plan for California homeowners wanting proactive care that stops leaks and wear before they start.'
  },
  {
    id: 'complete',
    name: 'Complete Care',
    tagline: 'White-glove concierge property care and total ongoing support for fine residences.',
    monthlyPrice: 99,
    annualPrice: 999,
    features: [
      'Everything in Home Plus',
      'Quarterly seasonal home visits (4 comprehensive checkups/yr)',
      'Exterior door weatherproofing and lock lubrication',
      'HVAC filter replacements (filters provided by Honest Victor)',
      'Same-day priority service dispatch',
      '15% discount on all labor, carpentry, and custom projects',
      'Dedicated property manager direct phone/SMS line',
      'Complimentary annual plumbing pressure & leak audit'
    ],
    description: 'The ultimate zero-headache property care solution for expansive homes, busy executives, and multi-property owners.'
  }
];

export const INITIAL_SUBSCRIPTIONS: Subscription[] = [
  {
    id: 'SUB-1082',
    customerId: 'CUST-001',
    propertyId: 'PROP-001',
    planId: 'plus',
    planName: 'Home Plus',
    billingCycle: 'monthly',
    amount: 59,
    startDate: '2026-06-01',
    nextBillingDate: '2026-12-01',
    status: 'Active',
    autoRenew: true
  },
  {
    id: 'SUB-1080',
    customerId: 'CUST-002',
    propertyId: 'PROP-003',
    planId: 'plus',
    planName: 'Home Plus',
    billingCycle: 'annual',
    amount: 599,
    startDate: '2026-04-18',
    nextBillingDate: '2027-04-18',
    status: 'Active',
    autoRenew: true
  },
  {
    id: 'SUB-1077',
    customerId: 'CUST-004',
    propertyId: 'PROP-005',
    planId: 'complete',
    planName: 'Complete Care',
    billingCycle: 'annual',
    amount: 999,
    startDate: '2026-06-14',
    nextBillingDate: '2027-06-14',
    status: 'Active',
    autoRenew: true
  },
  {
    id: 'SUB-1074',
    customerId: 'CUST-005',
    propertyId: 'PROP-006',
    planId: 'essential',
    planName: 'Essential Care',
    billingCycle: 'monthly',
    amount: 29,
    startDate: '2026-07-20',
    nextBillingDate: '2026-12-20',
    status: 'Active',
    autoRenew: true
  },
  {
    id: 'SUB-1070',
    customerId: 'CUST-006',
    propertyId: 'PROP-007',
    planId: 'plus',
    planName: 'Home Plus',
    billingCycle: 'monthly',
    amount: 59,
    startDate: '2026-08-05',
    nextBillingDate: '2026-12-05',
    status: 'Active',
    autoRenew: true
  },
  {
    id: 'SUB-1065',
    customerId: 'CUST-007',
    propertyId: 'PROP-008',
    planId: 'complete',
    planName: 'Complete Care',
    billingCycle: 'annual',
    amount: 999,
    startDate: '2026-09-11',
    nextBillingDate: '2027-09-11',
    status: 'Active',
    autoRenew: true
  },
  {
    id: 'SUB-1059',
    customerId: 'CUST-010',
    propertyId: 'PROP-011',
    planId: 'essential',
    planName: 'Essential Care',
    billingCycle: 'monthly',
    amount: 29,
    startDate: '2026-11-04',
    nextBillingDate: '2026-12-04',
    status: 'Pending',
    autoRenew: true
  }
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'TXN-9021',
    customerId: 'CUST-001',
    bookingId: 'HV-2026-8380',
    invoiceNumber: 'INV-2026-1049',
    amount: 129.00,
    date: '2026-10-15',
    paymentMethod: 'Visa ending in 4242',
    status: 'Paid',
    description: 'Property Maintenance - Annual Autumn Home Care Checkup'
  },
  {
    id: 'TXN-9018',
    customerId: 'CUST-001',
    subscriptionId: 'SUB-1082',
    invoiceNumber: 'INV-2026-1038',
    amount: 59.00,
    date: '2026-11-01',
    paymentMethod: 'Visa ending in 4242',
    status: 'Paid',
    description: 'Monthly Maintenance Subscription - Home Plus'
  },
  {
    id: 'TXN-9014',
    customerId: 'CUST-002',
    bookingId: 'HV-2026-8405',
    invoiceNumber: 'INV-2026-1031',
    amount: 99.00,
    date: '2026-11-12',
    paymentMethod: 'MasterCard ending in 8831',
    status: 'Paid',
    description: 'Electrical Repairs - Weatherproof GFCI Upgrade'
  },
  {
    id: 'TXN-9010',
    customerId: 'CUST-003',
    bookingId: 'HV-2026-8399',
    invoiceNumber: 'INV-2026-1025',
    amount: 79.00,
    date: '2026-10-28',
    paymentMethod: 'American Express ending in 1004',
    status: 'Paid',
    description: 'General Handyman - Scandinavian Table Assembly'
  },
  {
    id: 'TXN-9005',
    customerId: 'CUST-004',
    subscriptionId: 'SUB-1077',
    invoiceNumber: 'INV-2026-1011',
    amount: 999.00,
    date: '2026-06-14',
    paymentMethod: 'Visa ending in 5521',
    status: 'Paid',
    description: 'Annual Maintenance Subscription - Complete Care'
  },
  {
    id: 'TXN-8998',
    customerId: 'CUST-005',
    bookingId: 'HV-2026-8455',
    invoiceNumber: 'INV-2026-0994',
    amount: 119.00,
    date: '2026-11-22',
    paymentMethod: 'Apple Pay (Discover 9012)',
    status: 'Paid',
    description: 'Smart Home & Fixtures - Nest Thermostat & Ring Floodlight'
  },
  {
    id: 'TXN-8992',
    customerId: 'CUST-006',
    bookingId: 'HV-2026-8440',
    invoiceNumber: 'INV-2026-0982',
    amount: 149.00,
    date: '2026-11-15',
    paymentMethod: 'Visa ending in 7712',
    status: 'Paid',
    description: 'Painting & Finishing - Entryway & Guest Bedroom Trim'
  },
  {
    id: 'TXN-8985',
    customerId: 'CUST-008',
    bookingId: 'HV-2026-8420',
    invoiceNumber: 'INV-2026-0970',
    amount: 109.00,
    date: '2026-11-10',
    paymentMethod: 'MasterCard ending in 3144',
    status: 'Paid',
    description: 'Drywall & Wall Patching - Living Room Door Stop Wall Repair'
  },
  {
    id: 'TXN-8977',
    customerId: 'CUST-007',
    bookingId: 'HV-2026-8433',
    invoiceNumber: 'INV-2026-0955',
    amount: 89.00,
    date: '2026-11-24',
    paymentMethod: 'Visa ending in 0098',
    status: 'Pending',
    description: 'Plumbing Repairs - Kitchen Disposal Troubleshooting'
  },
  {
    id: 'TXN-8970',
    customerId: 'CUST-002',
    subscriptionId: 'SUB-1080',
    invoiceNumber: 'INV-2026-0941',
    amount: 599.00,
    date: '2026-04-18',
    paymentMethod: 'MasterCard ending in 8831',
    status: 'Paid',
    description: 'Annual Maintenance Subscription - Home Plus'
  },
  {
    id: 'TXN-8962',
    customerId: 'CUST-009',
    bookingId: 'HV-2026-8372',
    invoiceNumber: 'INV-2026-0929',
    amount: 119.00,
    date: '2026-10-05',
    paymentMethod: 'Visa ending in 6620',
    status: 'Paid',
    description: 'Carpentry & Installation - Exterior Side Passage Door Servicing'
  },
  {
    id: 'TXN-8955',
    customerId: 'CUST-001',
    bookingId: 'HV-2026-8491',
    invoiceNumber: 'INV-2026-1052',
    amount: 89.00,
    date: '2026-12-04',
    paymentMethod: 'Pay After Service (Scheduled)',
    status: 'Pending',
    description: 'Plumbing Repairs - Master Bathroom Faucet Cartridge Repair'
  }
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'ACT-001',
    timestamp: '15 mins ago',
    title: 'New Service Booking',
    description: 'Alex Mercer submitted a booking for Plumbing Repairs (Dec 04).',
    type: 'booking',
    customerName: 'Alex Mercer',
    link: '/admin/bookings'
  },
  {
    id: 'ACT-002',
    timestamp: '2 hours ago',
    title: 'Technician Assigned',
    description: 'David Chen was assigned to Work Order WO-4018 for Marcus Holloway.',
    type: 'work_order',
    customerName: 'Marcus Holloway',
    link: '/admin/work-orders'
  },
  {
    id: 'ACT-003',
    timestamp: '5 hours ago',
    title: 'Custom Estimate Requested',
    description: 'Claire Delaney requested a custom estimate for Kitchen Cabinet Refacing.',
    type: 'estimate',
    customerName: 'Claire Delaney',
    link: '/admin/estimates'
  },
  {
    id: 'ACT-004',
    timestamp: '1 day ago',
    title: 'Estimate Prepared & Sent',
    description: 'Estimate of $3,300 sent to Alex Mercer for Redwood Pergola project.',
    type: 'estimate',
    customerName: 'Alex Mercer',
    link: '/admin/estimates'
  },
  {
    id: 'ACT-005',
    timestamp: '2 days ago',
    title: 'Subscription Renewed',
    description: 'Home Plus subscription automatically renewed for Alex Mercer ($59.00).',
    type: 'subscription',
    customerName: 'Alex Mercer',
    link: '/admin/subscriptions'
  },
  {
    id: 'ACT-006',
    timestamp: '3 days ago',
    title: 'Job Completed',
    description: 'David Chen completed Smart Home & Fixtures installation for Julian Vargas.',
    type: 'work_order',
    customerName: 'Julian Vargas',
    link: '/admin/work-orders'
  }
];

export const INITIAL_COMPANY_SETTINGS: CompanySettings = {
  companyName: 'Honest Victor',
  tagline: 'Making home care feel effortless.',
  phone: '(415) 555-0198',
  email: 'care@honestvictor-demo.com',
  address: '450 Mission Street, Suite 800',
  city: 'San Francisco',
  state: 'CA',
  zipCode: '94105',
  serviceAreas: [
    'San Francisco',
    'Oakland & Berkeley',
    'San Jose & South Bay',
    'Palo Alto & Peninsula',
    'Marin County',
    'Walnut Creek & East Bay'
  ],
  businessHours: 'Monday – Saturday: 7:30 AM – 6:30 PM (Emergency dispatch available)',
  autoConfirmBookings: false,
  taxRate: 8.875
};
