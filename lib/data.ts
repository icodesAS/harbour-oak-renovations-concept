// Demo content. Replace with real details before launch.

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type ProjectCategory = 'Kitchens' | 'Bathrooms' | 'Extensions' | 'Whole-home' | 'Outdoor'

export type SiteImage = { src: string; alt: string }

export type Spec = { label: string; value: string }

export type Quote = { text: string; name: string; suburb: string }

export type Project = {
  slug: string
  title: string
  suburb: string
  category: ProjectCategory
  year: number
  buildWeeks: number
  sizeLabel: string
  budgetBand: string
  featured: boolean
  summary: string
  challenge: string
  approach: [string, string, string]
  result: string
  specs: Spec[]
  quote: Quote
  images: {
    cover: SiteImage
    gallery: SiteImage[]
    before?: SiteImage
    after?: SiteImage
  }
}

export type Service = {
  slug: string
  name: string
  description: string
  longDescription: string
  includes: string[]
  typicalBudget: string
  typicalWeeks: string
  whatMovesPrice: string
  goodFitIf: string
  photo: SiteImage
  relatedProjectSlugs: [string, string]
}

export type ProcessStep = { title: string; description: string; timeframe: string }

export type Testimonial = {
  name: string
  suburb: string
  projectSlug: string
  quote: string
  isDemo: true
}

export type Faq = { question: string; answer: string }

export type TeamMember = { name: string; role: string; bio: string; photo: SiteImage }

export type NavLink = { label: string; href: string }

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const company = {
  name: 'Harbour & Oak Renovations Pty Ltd',
  shortName: 'Harbour & Oak',
  founded: 2012,
  currentYear: 2026,
  address: 'Unit 4, 18 Trade Street, Kunda Park QLD 4556',
  phone: '07 5550 0142',
  phoneHref: 'tel:+61755500142',
  email: 'hello@harbourandoak.example',
  licence: 'Builder licence 1234567 (demo)',
  abn: 'ABN 00 000 000 000 (demo)',
  hours: 'Mon to Fri 7:00 am to 4:30 pm',
  homesRenovated: 340,
  teamSize: 11,
  averageKitchenWeeks: 7,
  googleRating: 4.9,
  reviewCount: 112,
  bookingFrom: 'March 2027',
} as const

export const yearsOnTheCoast = company.currentYear - company.founded

/* ------------------------------------------------------------------ */
/* Images: swap any photo by editing this map only                     */
/* ------------------------------------------------------------------ */

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  heroHome: {
    src: unsplash('1600585154340-be6161a56a0c', 1400),
    alt: 'Renovated two-storey home with dark cladding and warm interior lights at dusk, a lawn and an established tree in front',
  },
  kitchenWhiteBench: {
    src: unsplash('1556911220-bff31c812dba'),
    alt: 'White kitchen with a stone benchtop, a bowl of fruit and stainless appliances',
  },
  kitchenOldShaker: {
    src: unsplash('1556912173-3bb406ef7e77'),
    alt: 'Kitchen before the renovation: white shaker cabinets, glass-front uppers and a freestanding gas cooker against a closed wall',
  },
  exteriorPoolWhite: {
    src: unsplash('1600596542815-ffad4c1539a9'),
    alt: 'White rendered home with a swimming pool under a clear blue sky',
  },
  livingTimberWall: {
    src: unsplash('1600607687939-ce8a6c25118c'),
    alt: 'Open living room with a pale sofa, a black side table and a timber-lined feature wall',
  },
  exteriorTimberClad: {
    src: unsplash('1600566753190-17f0baa2a6c3'),
    alt: 'Extension clad in vertical timber boards beside a dark rendered wall',
  },
  livingSunlit: {
    src: unsplash('1600210492486-724fe5c67fb0'),
    alt: 'Sunlit living room with armchairs, indoor plants and a gallery wall of framed prints',
  },
  kitchenGrey: {
    src: unsplash('1600489000022-c2086d79f9d4'),
    alt: 'Kitchen with charcoal lower cabinets, white open shelving and a round pendant light',
  },
  exteriorNightTimber: {
    src: unsplash('1600585154526-990dced4db0d'),
    alt: 'Dark-clad two-storey home with timber screening, lit from below at night',
  },
  livingStairs: {
    src: unsplash('1600566753086-00f18fb6b3ea'),
    alt: 'Living room with a timber stair, white walls and a low coffee table',
  },
  livingPoolStairs: {
    src: unsplash('1600573472550-8090b5e0745e'),
    alt: 'Open-plan living area with a floating stair and glass doors opening to the pool',
  },
  exteriorModern: {
    src: unsplash('1600047509807-ba8f99d2cdde'),
    alt: 'Brick-and-render home with a new timber-clad upper level above the original ground floor',
  },
  bedroomGrey: {
    src: unsplash('1600607687644-c7171b42498f'),
    alt: 'Bedroom with white linen, grey walls and black-framed glass doors',
  },
  bathroomOldBasin: {
    src: unsplash('1552321554-5fefe8c9ef14'),
    alt: 'Bathroom before the renovation: a small pedestal basin, a plain mirror and small square tiles',
  },
  bathroomShower: {
    src: unsplash('1584622650111-993a426fbf0a'),
    alt: 'Bathroom with a frameless glass shower, a timber vanity and a large mirror',
  },
  bathroomTub: {
    src: unsplash('1620626011761-996317b8d101'),
    alt: 'Freestanding white bath under a window beside a pot plant',
  },
  kitchenIslandPendants: {
    src: unsplash('1507089947368-19c1da9775ae'),
    alt: 'Kitchen island with a stone benchtop, bar stools and glass pendant lights',
  },
  kitchenWhite: {
    src: unsplash('1484154218962-a197022b5858'),
    alt: 'White kitchen with black pendant lights over an island bench and a stainless fridge',
  },
  kitchenSinkBrass: {
    src: unsplash('1565538810643-b5bdb714032a'),
    alt: 'Stone benchtop with an undermount sink, a brass gooseneck tap and potted herbs',
  },
  livingGrey: {
    src: unsplash('1600121848594-d8644e57abab'),
    alt: 'Living room with grey sofas, a round rug and black cabinetry',
  },
  exteriorPoolPalms: {
    src: unsplash('1564013799919-ab600027ffc6'),
    alt: 'Two-storey coastal home with a pool, palms and a covered upper deck',
  },
  exteriorWhitePalms: {
    src: unsplash('1512917774080-9991f1c4c750'),
    alt: 'Coastal home with white walls, wide glass doors and palms beside the pool',
  },
  exteriorVillaPool: {
    src: unsplash('1613490493576-7fde63acd811'),
    alt: 'Home with a timber-lined upper soffit, glass balustrade and a long pool',
  },
  exteriorDusk: {
    src: unsplash('1568605114967-8130f3a36994'),
    alt: 'Timber home with steep gables and warm lit windows at dusk',
  },
  stairTimber: {
    src: unsplash('1502005229762-cf1b2da7c5d6'),
    alt: 'New timber stair with a black steel balustrade in a white hallway',
  },
  livingNavy: {
    src: unsplash('1493809842364-78817add7ffb'),
    alt: 'Rumpus room with a navy sofa, timber floor and white walls',
  },
  livingWarm: {
    src: unsplash('1618221195710-dd6b41faaea6'),
    alt: 'Family room with warm timber cabinetry, a long sofa and two side lamps',
  },
  dining: {
    src: unsplash('1617806118233-18e1de247200'),
    alt: 'Dining area with green upholstered chairs, a round table and a pendant light',
  },
  bedroomPale: {
    src: unsplash('1595526114035-0d45ed16cfbf'),
    alt: 'Bedroom with a pale timber floor, a white bed and a bench seat',
  },
  bathroomDarkTub: {
    src: unsplash('1600566752355-35792bedcfea'),
    alt: 'Dark-tiled bathroom with a freestanding bath under a highlight window',
  },
  bathroomDarkVanity: {
    src: unsplash('1604709177225-055f99402ea3'),
    alt: 'Ensuite with charcoal tiles, a round backlit mirror and a freestanding bath',
  },
  exteriorDuskTimber: {
    src: unsplash('1600566753376-12c8ab7fb75b'),
    alt: 'Timber-clad rear extension with lit windows at dusk',
  },
  bathroomTimber: {
    src: unsplash('1631889993959-41b4e9c6e3c5'),
    alt: 'Bathroom with timber battens, a stone vanity and a built-in bath',
  },
  livingPlain: {
    src: unsplash('1560448204-e02f11c3d0e2'),
    alt: 'Living room before the renovation: beige walls, small windows and a low ceiling',
  },
  kitchenOpenShelves: {
    src: unsplash('1556909212-d5b604d0c90d'),
    alt: 'Kitchen with open timber shelves, a white benchtop and a gas cooktop',
  },
  kitchenDarkTimber: {
    src: unsplash('1588854337236-6889d631faa8'),
    alt: 'Kitchen with dark timber-look cabinetry, a pale stone island and a timber floor',
  },
  livingBeams: {
    src: unsplash('1591825729269-caeb344f6df2'),
    alt: 'Living room under exposed timber beams with a sofa and indoor plants',
  },
  hallway: {
    src: unsplash('1581858726788-75bc0f6a952d'),
    alt: 'Hallway with a timber floor and a low timber sideboard',
  },
  exteriorDeckTree: {
    src: unsplash('1600607688969-a5bfcd646154'),
    alt: 'Rear of a dark-clad home with a covered timber deck under a large tree',
  },
  kitchenIslandStools: {
    src: unsplash('1600585152220-90363fe7e115'),
    alt: 'White kitchen with timber stools along a long island and three pendant lights',
  },
  livingArched: {
    src: unsplash('1600210491892-03d54c0aaf87'),
    alt: 'Open living room with timber ceiling beams, arched windows and a fireplace',
  },
  bathroomMarble: {
    src: unsplash('1600607688066-890987f18a86'),
    alt: 'Bathroom with marble-look walls, a floating timber vanity and floor-to-ceiling glass',
  },
  livingPoolView: {
    src: unsplash('1600566753151-384129cf4e3e'),
    alt: 'Living room opening to a pool deck through wide glass sliding doors',
  },
  portraitDan: {
    src: unsplash('1500648767791-00dcc994a43e', 800),
    alt: 'Portrait of Dan Mercer, founder and licensed builder',
  },
  portraitPriya: {
    src: unsplash('1573496359142-b8d87734a5a2', 800),
    alt: 'Portrait of Priya Nair, project manager',
  },
  portraitCallum: {
    src: unsplash('1507003211169-0a1dd7228f2d', 800),
    alt: 'Portrait of Callum Reed, site supervisor',
  },
  portraitSophie: {
    src: unsplash('1544005313-94ddf0286df2', 800),
    alt: 'Portrait of Sophie Tran, estimator and design coordinator',
  },
} satisfies Record<string, SiteImage>

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    slug: 'buderim-kitchen-opened-up',
    title: 'Buderim kitchen, opened up to the garden',
    suburb: 'Buderim',
    category: 'Kitchens',
    year: 2025,
    buildWeeks: 8,
    sizeLabel: '24 m²',
    budgetBand: '$68,000 to $82,000',
    featured: true,
    summary:
      'We removed a load-bearing wall between a closed 1990s kitchen and the family room, fitted a steel beam and built a 3.2-metre island. Sliding doors now open the kitchen straight onto the rear deck and garden.',
    challenge:
      'The original kitchen was a closed galley of 1990s laminate, cut off from the family room by a load-bearing wall that carried the roof. The owners cooked with their backs to the garden and could not see their two children playing on the deck. The wall also hid a gas line and a stormwater downpipe. Any opening needed an engineer’s design, a certifier’s approval and a plan to keep the house weathertight through a Buderim wet season.',
    approach: [
      'Our engineer specified a 310 mm steel universal beam across a 5.4-metre span, and the certifier approved it in three weeks. Callum propped the roof on acrow props and removed the wall in two days.',
      'We rerouted the gas line under the floor and moved the downpipe outside before framing the new opening. A 3.2-metre island with a 40 mm stone benchtop now sits where the wall stood.',
      'The old window became a 3.6-metre aluminium sliding door to the deck. Sophie sourced spotted gum boards to match the existing floor, so new and old meet without a threshold strip.',
    ],
    result:
      'The family now cooks, eats and watches the garden from one 24 m² room. We handed over in week eight, on the day the schedule showed, and the final invoice matched the fixed-price quote. The owners kept their dining table and added four stools at the island, which seats the whole family for breakfast.',
    specs: [
      { label: 'Benchtop', value: '40 mm engineered stone, concrete grey' },
      { label: 'Cabinetry', value: 'Two-pac satin with timber-look tall panels' },
      { label: 'Island', value: '3.2 m with a waterfall end' },
      { label: 'Flooring', value: 'Spotted gum, matched to the existing boards' },
      { label: 'Tapware', value: 'Brushed brass gooseneck mixer' },
      { label: 'Structure', value: '310 mm steel beam over a 5.4 m span' },
      { label: 'Doors', value: '3.6 m aluminium sliding door to the deck' },
    ],
    quote: {
      text: 'They removed a load-bearing wall, fitted the steel beam and finished our kitchen in eight weeks, exactly as the written schedule promised.',
      name: 'Megan H.',
      suburb: 'Buderim',
    },
    images: {
      cover: images.kitchenDarkTimber,
      gallery: [
        images.kitchenIslandPendants,
        images.kitchenSinkBrass,
        images.livingPoolView,
        images.kitchenWhite,
        images.dining,
        images.livingWarm,
      ],
      before: images.kitchenOldShaker,
      after: images.kitchenDarkTimber,
    },
  },
  {
    slug: 'mooloolaba-beach-house-bathrooms',
    title: 'Two bathrooms for a Mooloolaba beach house',
    suburb: 'Mooloolaba',
    category: 'Bathrooms',
    year: 2025,
    buildWeeks: 6,
    sizeLabel: '9 m² and 6 m²',
    budgetBand: '$52,000 to $61,000',
    featured: true,
    summary:
      'We rebuilt the main bathroom and ensuite of a 1980s beach house 300 metres from Mooloolaba beach. Every fixture is rated for salt air, and large-format porcelain tiles cut the grout lines by about two-thirds.',
    challenge:
      'Salt air had pitted the chrome tapware and rusted the shower screen frames within five years of the last renovation. Both rooms had small 300 mm tiles with stained grout, and the ensuite floor fell the wrong way, so water pooled at the door. The owners rent the house to holiday guests, so both bathrooms had to be stripped, rebuilt and signed off inside a six-week gap between bookings, with no second chance at the dates.',
    approach: [
      'We specified 316 marine-grade stainless tapware, frameless screens with stainless clamps and powder-coated exhaust grilles. Nothing chrome-plated went back into either room.',
      'Both floors were stripped to the slab and re-screeded with a correct fall to linear drains. We waterproofed each shower to full wall height, above the code minimum.',
      'The tiler laid 600 by 1200 mm porcelain on floors and walls, which cut the grout lines by about two-thirds. Recessed niches in each shower replaced the old corner caddies.',
    ],
    result:
      'Both bathrooms were finished in six weeks, three days before the first summer guests arrived. Eighteen months on, the tapware shows no pitting and the floors drain dry within minutes of a shower. The owner says cleaning both rooms between guests dropped from an hour to about 20 minutes, mostly because of the smaller number of grout lines.',
    specs: [
      { label: 'Tiles', value: '600 x 1200 mm matt porcelain, floor and walls' },
      { label: 'Tapware', value: '316 marine-grade stainless steel' },
      { label: 'Shower screens', value: 'Frameless 10 mm glass, stainless clamps' },
      { label: 'Drainage', value: 'Stainless linear drains' },
      { label: 'Vanity', value: 'Wall-hung, moisture-resistant board' },
      { label: 'Niches', value: 'Recessed and tiled to match' },
      { label: 'Waterproofing', value: 'Full wall height inside each shower' },
    ],
    quote: {
      text: 'The tapware still looks new after two summers of salt air, and the floors finally drain the right way.',
      name: 'Mark T.',
      suburb: 'Mooloolaba',
    },
    images: {
      cover: images.bathroomMarble,
      gallery: [
        images.bathroomShower,
        images.bathroomTub,
        images.bathroomDarkTub,
        images.bathroomTimber,
        images.bathroomDarkVanity,
        images.bedroomGrey,
      ],
      before: images.bathroomOldBasin,
      after: images.bathroomShower,
    },
  },
  {
    slug: 'maroochydore-second-storey',
    title: 'A second storey on a 1970s Maroochydore brick home',
    suburb: 'Maroochydore',
    category: 'Extensions',
    year: 2024,
    buildWeeks: 26,
    sizeLabel: '+78 m²',
    budgetBand: '$310,000 to $360,000',
    featured: true,
    summary:
      'We added a 78 m² second storey to a 1970s brick home in Maroochydore while the family of five lived downstairs. The new level holds three bedrooms, a bathroom and a rumpus room, reached by a new timber stair.',
    challenge:
      'The single-storey brick home had three small bedrooms for a family of five, and the block was too narrow to build out to the side or back. The original 1970s walls and footings were never designed to carry a second level. The family could not afford to rent elsewhere for six months, so they needed to keep living in the house, with working power, running water and a dry roof, for the whole build.',
    approach: [
      'An engineer checked the footings and specified steel posts inside two brick walls to carry the new load. We used an engineered floor system with 400 mm I-joists to span the house without new columns downstairs.',
      'The old roof came off one half at a time, with a scaffold-mounted temporary roof over the open section every night. The family slept in the front rooms while we worked over the back.',
      'A spotted gum stair replaced the old linen cupboard. Callum kept noisy work between 7 am and 3 pm so the children could do homework in quiet.',
    ],
    result:
      'The family gained three bedrooms, a second bathroom and a rumpus room in 26 weeks, without moving out. The house stayed dry through two summer storms, and the power was off for six hours across the entire build. The final cost landed inside the $310,000 to $360,000 band we gave at the first site visit.',
    specs: [
      { label: 'Floor system', value: 'Engineered I-joists, 400 mm deep' },
      { label: 'Structure', value: 'Steel posts inside the existing brick walls' },
      { label: 'Stair', value: 'Spotted gum treads on a steel stringer' },
      { label: 'Cladding', value: 'Fibre cement weatherboard' },
      { label: 'Roof', value: 'Colorbond steel in Monument' },
      { label: 'Windows', value: 'Aluminium with low-E glass' },
      { label: 'Added area', value: '78 m²' },
    ],
    quote: {
      text: 'We lived downstairs for all 26 weeks and never once had water come through the ceiling.',
      name: 'Linda P.',
      suburb: 'Maroochydore',
    },
    images: {
      cover: images.exteriorModern,
      gallery: [
        images.stairTimber,
        images.livingStairs,
        images.bedroomPale,
        images.livingNavy,
        images.hallway,
        images.exteriorTimberClad,
      ],
    },
  },
  {
    slug: 'caloundra-whole-home-renovation',
    title: 'Caloundra whole-home renovation',
    suburb: 'Caloundra',
    category: 'Whole-home',
    year: 2024,
    buildWeeks: 20,
    sizeLabel: '190 m²',
    budgetBand: '$420,000 to $480,000',
    featured: true,
    summary:
      'We renovated a 190 m² 1980s Caloundra home from the slab up: a new open layout, kitchen, two bathrooms, flooring, windows and paint. The owners moved back in 20 weeks after the first wall came down.',
    challenge:
      'The owners bought a 1980s home for its block and its walk to Kings Beach, not its floor plan. Six small rooms, low-set aluminium windows and a kitchen facing the side fence made the house dark by mid-afternoon. Under the laundry floor, termites had damaged two bearers. The owners wanted one contract, one fixed price and one person to call, instead of managing five separate trades and their schedules themselves.',
    approach: [
      'We removed three internal walls to create one living, dining and kitchen space facing north. New double-glazed windows went into the existing openings, which kept approvals simple and cut street noise.',
      'When we found the damaged bearers, Priya sent photos and a written variation before any work went ahead. The owners approved it, and we replaced the bearers inside the original schedule.',
      'The kitchen, both bathrooms, 160 m² of hybrid flooring and a full interior repaint followed in sequence, with Callum running every trade from one schedule.',
    ],
    result:
      'The home now has one bright north-facing living space, two new bathrooms and a kitchen that looks at the garden. We handed over in week 20. The only change to the price was the bearer variation, approved in writing, and the final invoice matched the quote plus that one line.',
    specs: [
      { label: 'Layout', value: 'Three internal walls removed' },
      { label: 'Flooring', value: 'Hybrid timber-look planks, 160 m²' },
      { label: 'Windows', value: 'Aluminium, double glazed' },
      { label: 'Kitchen benchtop', value: '20 mm engineered stone' },
      { label: 'Bathrooms', value: 'Two, tiled floor to ceiling' },
      { label: 'Paint', value: 'Full interior repaint, low-VOC' },
      { label: 'Total area', value: '190 m²' },
    ],
    quote: {
      text: 'One contract, one schedule and one person to call. Priya answered every question within a day.',
      name: 'Greg and Anna S.',
      suburb: 'Caloundra',
    },
    images: {
      cover: images.livingArched,
      gallery: [
        images.kitchenIslandStools,
        images.livingTimberWall,
        images.bathroomTimber,
        images.bedroomGrey,
        images.exteriorPoolPalms,
        images.livingBeams,
      ],
      before: images.livingPlain,
      after: images.livingArched,
    },
  },
  {
    slug: 'sunshine-beach-outdoor-living',
    title: 'An outdoor living room at Sunshine Beach',
    suburb: 'Sunshine Beach',
    category: 'Outdoor',
    year: 2025,
    buildWeeks: 7,
    sizeLabel: '46 m² deck',
    budgetBand: '$74,000 to $88,000',
    featured: false,
    summary:
      'We built a 46 m² spotted gum deck with an insulated roof and a built-in outdoor kitchen behind a Sunshine Beach home. The family now eats outside most nights from September to May, rain or shine.',
    challenge:
      'The rear yard sloped 1.2 metres away from the house, and the old pine deck had rotted at the posts after 15 years of coastal weather. The family wanted somewhere to cook and eat outside that stayed dry in summer storms and shaded at 4 pm. The site sits 400 metres from the ocean, so every fixing, appliance and surface had to survive salt air and full sun.',
    approach: [
      'We demolished the pine deck and set galvanised steel posts on concrete footings to level the 1.2-metre fall. The frame is H3 treated pine under 140 mm spotted gum boards.',
      'An insulated roof panel with a flat white underside ties into the existing gutter line. The certifier approved it as an attached structure in two weeks.',
      'The outdoor kitchen has a marine-grade stainless barbecue, a sink with hot water and an outdoor-rated stone benchtop. Hidden stainless fixings keep the boards free of screw heads.',
    ],
    result:
      'The family gained a 46 m² outdoor room that seats ten at the table and stays dry in a downpour. We finished in seven weeks. After a full year of sun and salt, the stainless fittings are clean and the boards have weathered evenly to a soft grey, which the owners chose over an annual oiling.',
    specs: [
      { label: 'Decking', value: '140 mm spotted gum' },
      { label: 'Fixings', value: 'Hidden, 316 stainless steel' },
      { label: 'Posts', value: 'Galvanised steel on concrete footings' },
      { label: 'Roof', value: 'Insulated panel, flat white underside' },
      { label: 'Outdoor kitchen', value: '316 stainless barbecue and sink' },
      { label: 'Benchtop', value: 'Outdoor-rated sintered stone' },
      { label: 'Lighting', value: 'IP65 LED downlights' },
    ],
    quote: {
      text: 'We eat outside four nights a week now, even when a storm rolls through at dinner time.',
      name: 'Tom W.',
      suburb: 'Sunshine Beach',
    },
    images: {
      cover: images.exteriorDeckTree,
      gallery: [
        images.livingPoolView,
        images.exteriorWhitePalms,
        images.exteriorVillaPool,
        images.livingPoolStairs,
        images.exteriorPoolWhite,
        images.exteriorNightTimber,
      ],
    },
  },
  {
    slug: 'nambour-queenslander-extension',
    title: 'Rear extension and kitchen for a Nambour Queenslander',
    suburb: 'Nambour',
    category: 'Extensions',
    year: 2024,
    buildWeeks: 18,
    sizeLabel: '+42 m²',
    budgetBand: '$190,000 to $225,000',
    featured: false,
    summary:
      'We added a 42 m² rear extension and a new kitchen to a 1920s Nambour Queenslander, keeping the VJ walls, casement windows and timber fretwork. The new floor sits level with the old one, 1.8 metres above the yard.',
    challenge:
      'The house sits in a Nambour character area, so council required the extension to match the original roof pitch and weatherboard profile. The kitchen was a 1970s lean-to at the back, built on low stumps that had sunk 60 mm. The owners wanted a family kitchen that opened to the backyard without losing the VJ walls, fretwork and casement windows that made them buy the house.',
    approach: [
      'We removed the 1970s lean-to and raised the new floor on steel stumps to meet the original floor at 1.8 metres. Hardwood weatherboards were milled to match the existing profile.',
      'Our carpenters salvaged two casement windows and a run of fretwork from the lean-to and refitted them in the new rear wall. The VJ walls inside stayed untouched.',
      'The kitchen has painted shaker doors, a blackbutt benchtop on the island and stone on the cooking run. New stairs drop from the rear deck to the backyard.',
    ],
    result:
      'The owners have a 42 m² kitchen and family room that opens to the backyard, and from the street the house looks as it did in 1925. Council and the certifier signed off without changes. We handed over in week 18, and the two salvaged casements now frame the view of the garden from the sink.',
    specs: [
      { label: 'Weatherboards', value: 'Hardwood, milled to the original profile' },
      { label: 'Stumps', value: 'Adjustable steel' },
      { label: 'Island benchtop', value: 'Blackbutt timber' },
      { label: 'Cooking benchtop', value: '20 mm engineered stone' },
      { label: 'Cabinetry', value: 'Painted shaker doors' },
      { label: 'Windows', value: 'Two salvaged timber casements' },
      { label: 'Added area', value: '42 m²' },
    ],
    quote: {
      text: 'From the street you cannot tell where the 1920s house ends and the extension begins.',
      name: 'Rob and Kylie M.',
      suburb: 'Nambour',
    },
    images: {
      cover: images.exteriorDusk,
      gallery: [
        images.kitchenOpenShelves,
        images.livingBeams,
        images.kitchenWhiteBench,
        images.dining,
        images.livingSunlit,
        images.exteriorDuskTimber,
      ],
    },
  },
  {
    slug: 'kawana-ensuite-and-robe',
    title: 'Ensuite and walk-in robe at Kawana Waters',
    suburb: 'Kawana Waters',
    category: 'Bathrooms',
    year: 2025,
    buildWeeks: 5,
    sizeLabel: '14 m²',
    budgetBand: '$38,000 to $46,000',
    featured: false,
    summary:
      'We turned a spare bedroom and a cramped ensuite into one 14 m² ensuite and walk-in robe in a Kawana Waters home. The work took five weeks, and the owners slept in their own bedroom throughout.',
    challenge:
      'The main bedroom had a 3 m² ensuite with a shower over a bath and a single mirrored wardrobe. The spare bedroom next door was used for storage. Moving the wall between them meant relocating a waste pipe in the slab and a lighting circuit. The owners wanted a double vanity, a walk-in shower and hanging space for two, without losing the window that looks over the canal.',
    approach: [
      'We moved the dividing wall 1.9 metres into the spare room and cut the slab to relocate the waste pipe under the new shower. Our plumber pressure-tested every line before we closed the floor.',
      'The ensuite has a 1.4-metre walk-in shower, a 1.5-metre double vanity and tiles from floor to ceiling. The robe uses the old spare room window for daylight.',
      'We sealed the work area with zip walls so the owners could keep sleeping in their bedroom every night of the build.',
    ],
    result:
      'The owners now have a 14 m² ensuite and walk-in robe, with a double vanity and a shower with no step. We handed over at the end of week five, a week inside the six weeks Priya scheduled. The house went from four bedrooms to three, a trade the owners chose at the quote stage.',
    specs: [
      { label: 'Shower', value: '1.4 m walk-in, frameless glass' },
      { label: 'Vanity', value: '1.5 m double with a stone top' },
      { label: 'Tiles', value: 'Matt porcelain, floor to ceiling' },
      { label: 'Robe', value: 'Open shelving and hanging space for two' },
      { label: 'Tapware', value: 'Matte black mixers' },
      { label: 'Lighting', value: 'LED strip under the vanity' },
      { label: 'Area', value: '14 m²' },
    ],
    quote: {
      text: 'Priya scheduled six weeks and Callum handed over the keys at the end of week five.',
      name: 'Helen K.',
      suburb: 'Kawana Waters',
    },
    images: {
      cover: images.bathroomDarkVanity,
      gallery: [
        images.bathroomDarkTub,
        images.bathroomMarble,
        images.bedroomPale,
        images.hallway,
        images.bathroomTub,
        images.bedroomGrey,
      ],
    },
  },
  {
    slug: 'peregian-kitchen-and-pantry',
    title: 'Coastal kitchen and butler’s pantry, Peregian Springs',
    suburb: 'Peregian Springs',
    category: 'Kitchens',
    year: 2025,
    buildWeeks: 9,
    sizeLabel: '31 m²',
    budgetBand: '$85,000 to $104,000',
    featured: false,
    summary:
      'We built a 31 m² kitchen with a concealed butler’s pantry in a 2008 Peregian Springs home. Custom joinery hides the fridge, the pantry door and the small appliances, so the stone benchtops stay clear.',
    challenge:
      'The 2008 kitchen had a corner pantry with deep shelves that hid everything at the back, and small appliances covered most of the benchtop. The owners cook for six most nights and wanted somewhere to leave the mess out of sight when guests arrive. The pantry had to sit close to the cooktop, and the kitchen had to stay open to the living room on the other side.',
    approach: [
      'We moved the laundry wall 1.2 metres to make room for a 2.4-metre butler’s pantry behind the cooking run. A full-height joinery panel hides the pantry door when closed.',
      'The pantry has its own sink, a second dishwasher and a benchtop for the toaster, kettle and coffee machine. Open shelves above hold the everyday jars.',
      'In the main kitchen, a 20 mm stone benchtop with a 60 mm mitred edge covers the island. Our joiner built every cabinet in our Kunda Park workshop.',
    ],
    result:
      'The kitchen now shows a clear stone benchtop and a run of flat panels, while the cooking mess sits behind a door that looks like joinery. The owners host Sunday lunch for 12 without clearing the bench first. We finished in nine weeks, and the stone installer fitted the benchtop on its booked day.',
    specs: [
      { label: 'Benchtop', value: '20 mm stone with a 60 mm mitred edge' },
      { label: 'Cabinetry', value: 'Custom joinery built in Kunda Park' },
      { label: 'Pantry', value: '2.4 m butler’s pantry with sink' },
      { label: 'Appliances', value: 'Two dishwashers, integrated fridge' },
      { label: 'Flooring', value: 'Engineered oak' },
      { label: 'Tapware', value: 'Brushed nickel' },
      { label: 'Area', value: '31 m²' },
    ],
    quote: {
      text: 'The bench is clear when guests arrive, and the dishes wait behind the pantry door.',
      name: 'Jess R.',
      suburb: 'Peregian Springs',
    },
    images: {
      cover: images.kitchenIslandStools,
      gallery: [
        images.kitchenWhite,
        images.kitchenIslandPendants,
        images.kitchenSinkBrass,
        images.kitchenGrey,
        images.livingGrey,
        images.dining,
      ],
    },
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export const projectCategories: { label: ProjectCategory; slug: string }[] = [
  { label: 'Kitchens', slug: 'kitchens' },
  { label: 'Bathrooms', slug: 'bathrooms' },
  { label: 'Extensions', slug: 'extensions' },
  { label: 'Whole-home', slug: 'whole-home' },
  { label: 'Outdoor', slug: 'outdoor' },
]

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const services: Service[] = [
  {
    slug: 'kitchens',
    name: 'Kitchens',
    description: `We rebuild kitchens around how you cook: moving plumbing and gas, removing walls, and fitting stone benchtops and custom joinery. Our kitchens average ${company.averageKitchenWeeks} weeks on site.`,
    longDescription:
      'We strip tired kitchens back to the frame, relocate plumbing, gas and power, and fit custom cabinetry built in our Kunda Park workshop. Where needed, our engineer specifies steel beams so walls come out safely and benchtops sit dead level.',
    includes: [
      'Design and layout drawings',
      'Demolition and removal',
      'Plumbing and gas relocation',
      'Electrical work and lighting',
      'Stone benchtops and custom joinery',
      'Tiling, flooring and paint',
    ],
    typicalBudget: '$35,000 to $90,000',
    typicalWeeks: '6 to 10 weeks',
    whatMovesPrice: 'Removing load-bearing walls, relocating gas or water, and adding a butler’s pantry.',
    goodFitIf:
      'Your kitchen works but feels closed off, or you want to move the sink, remove a wall or add an island.',
    photo: images.kitchenDarkTimber,
    relatedProjectSlugs: ['buderim-kitchen-opened-up', 'peregian-kitchen-and-pantry'],
  },
  {
    slug: 'bathrooms',
    name: 'Bathrooms',
    description:
      'We strip bathrooms back to the slab, waterproof each shower to full wall height and tile with large-format porcelain. Fixtures near the beach are marine-grade stainless.',
    longDescription:
      'Every bathroom goes back to the slab or wall studs so we can check framing, re-screed the fall to linear drains and waterproof above the AS 3740 code minimum. Near the coast, we fit 316 marine-grade stainless tapware that resists salt pitting.',
    includes: [
      'Strip-out to the slab or frame',
      'Waterproofing to AS 3740',
      'Floor and wall tiling',
      'Vanity, tapware and screens',
      'Plumbing and drainage',
      'Exhaust fans and lighting',
    ],
    typicalBudget: '$18,000 to $46,000',
    typicalWeeks: '4 to 6 weeks',
    whatMovesPrice: 'Moving waste pipes in a concrete slab, structural wall shifts, and custom stone vanities.',
    goodFitIf:
      'The grout is stained, the floor holds water, or you want a walk-in shower in place of a shower over the bath.',
    photo: images.bathroomShower,
    relatedProjectSlugs: ['mooloolaba-beach-house-bathrooms', 'kawana-ensuite-and-robe'],
  },
  {
    slug: 'extensions',
    name: 'Extensions and second storeys',
    description:
      'We add rooms at the back or a whole new level on top, with engineering, council and certifier approvals handled by us. Most families stay home for the build.',
    longDescription:
      'We design, engineer and build ground-floor rear additions and full second storeys across Sunshine Coast Council areas. Temporary roof protection and staged demolition keep your downstairs rooms dry and powered so your family can stay home during the build.',
    includes: [
      'Drafting and engineering',
      'Council and certifier approvals',
      'Footings, slab or stumps',
      'Framing, roofing and cladding',
      'Windows, doors and stairs',
      'Internal fit-out and paint',
    ],
    typicalBudget: '$120,000 to $360,000',
    typicalWeeks: '14 to 28 weeks',
    whatMovesPrice: 'Second-storey steel framing, matching heritage weatherboards, and sloping-block footings.',
    goodFitIf: 'You like your street and your block but need more bedrooms or more living space.',
    photo: images.exteriorTimberClad,
    relatedProjectSlugs: ['maroochydore-second-storey', 'nambour-queenslander-extension'],
  },
  {
    slug: 'whole-home',
    name: 'Whole-home renovations',
    description:
      'We renovate the whole house under one contract and one fixed price: new layout, kitchen, bathrooms, flooring, windows and paint, run by one site supervisor.',
    longDescription:
      'When nearly every room in a 1970s or 1980s coastal house needs updating, we run the entire build under one fixed-price contract. Callum sequences demolition, framing, glazing, wet areas, cabinetry and paint so trades never trip over each other.',
    includes: [
      'New floor plan and drawings',
      'Structural changes and approvals',
      'Kitchen and bathrooms',
      'Flooring and paint throughout',
      'Windows and external doors',
      'Electrical and plumbing upgrades',
    ],
    typicalBudget: '$200,000 to $600,000',
    typicalWeeks: '16 to 32 weeks',
    whatMovesPrice: 'Total floor area, rewiring old switchboards, double-glazed windows, and structural steel.',
    goodFitIf: 'Your house has good bones and a good location, but nearly every room needs work.',
    photo: images.livingTimberWall,
    relatedProjectSlugs: ['caloundra-whole-home-renovation', 'maroochydore-second-storey'],
  },
  {
    slug: 'outdoor-living',
    name: 'Outdoor living',
    description:
      'We build hardwood decks, insulated roofs and outdoor kitchens with fittings rated for salt air, so you can cook and eat outside from September to May.',
    longDescription:
      'We replace weathered pine decks with spotted gum or blackbutt boards on galvanised steel posts, covered by insulated roof panels tied neatly into your roofline. Within 500 metres of the beach, every screw, bracket and barbecue uses 316 stainless steel.',
    includes: [
      'Hardwood or composite decks',
      'Insulated or louvred roofs',
      'Outdoor kitchens',
      'Stairs, balustrades and screens',
      'Outdoor lighting and power',
      'Council and certifier approvals',
    ],
    typicalBudget: '$25,000 to $90,000',
    typicalWeeks: '5 to 9 weeks',
    whatMovesPrice: 'Sloping ground footings, insulated versus louvred roofs, and plumbed outdoor kitchens.',
    goodFitIf: 'You want to cook and eat outside all year, out of the rain and the afternoon sun.',
    photo: images.exteriorDeckTree,
    relatedProjectSlugs: ['sunshine-beach-outdoor-living', 'buderim-kitchen-opened-up'],
  },
]

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const processSteps: ProcessStep[] = [
  {
    title: 'Phone call',
    timeframe: '15 minutes',
    description: `You call ${company.phone} or send the quote form, and Dan or Priya rings back within one business day. In 15 minutes we cover the rooms, a rough budget and when you want to start.`,
  },
  {
    title: 'Site visit and measure',
    timeframe: 'Within 7 days',
    description:
      'Dan visits within 7 days, measures every room in the scope and photographs the existing wiring, plumbing and structure. In pre-1990 homes he also checks for asbestos sheeting and load-bearing walls.',
  },
  {
    title: 'Fixed-price quote',
    timeframe: 'Itemised, within 10 business days',
    description:
      'Sophie prices every line, from demolition and skip bins to tapware and paint, and sends an itemised fixed-price quote within 10 business days. The total in writing is the total you pay unless you change the scope.',
  },
  {
    title: 'Plans and approvals',
    timeframe: 'We handle council and the certifier',
    description:
      'Our drafter draws the plans and we lodge them with a private certifier and Sunshine Coast Council where needed. Structural changes get an engineer’s sign-off before demolition, and you never chase the paperwork.',
  },
  {
    title: 'Build with a Friday update',
    timeframe: 'One site supervisor, photo report every Friday',
    description:
      'Callum runs your site from the first day of demolition to the final clean. Every Friday by 3 pm you get a photo report of the week’s work, next week’s trades and any decision we need from you.',
  },
  {
    title: 'Handover and warranty',
    timeframe: 'Walk-through, written workmanship warranty',
    description:
      'We walk through every room with you and fix anything on the list within 10 working days. You receive the certificates, the appliance manuals and our written workmanship warranty, signed by Dan.',
  },
]

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export const heroQuote: Quote = projects[0].quote

export const testimonials: Testimonial[] = [
  {
    name: 'Linda P.',
    suburb: 'Maroochydore',
    projectSlug: 'maroochydore-second-storey',
    quote:
      'We were living downstairs while a whole new level went on above us, and the Friday report kept us sane. Every week Callum sent photos, a list of what was done and what was coming next. We never had to ring and ask where things were up to.',
    isDemo: true,
  },
  {
    name: 'Greg and Anna S.',
    suburb: 'Caloundra',
    projectSlug: 'caloundra-whole-home-renovation',
    quote:
      'The quote said $446,000 and the final invoice said $446,000, plus the one variation we signed. When they found termite damage under the laundry, Priya sent photos and a written price before anyone touched it. Nothing else was added in 20 weeks.',
    isDemo: true,
  },
  {
    name: 'Mark T.',
    suburb: 'Mooloolaba',
    projectSlug: 'mooloolaba-beach-house-bathrooms',
    quote:
      'We rent the house to holiday guests, so a mess was not an option. The crew laid floor protection from the front door to both bathrooms, swept every afternoon and took the rubbish away twice a week. The neighbours barely knew a renovation was happening.',
    isDemo: true,
  },
  {
    name: 'Helen K.',
    suburb: 'Kawana Waters',
    projectSlug: 'kawana-ensuite-and-robe',
    quote:
      'Priya scheduled six weeks for our ensuite and walk-in robe, and Callum handed over the keys at the end of week five. The tiler and the robe installer worked on the same days instead of waiting for each other, and we slept in our own bed throughout.',
    isDemo: true,
  },
  {
    name: 'Rob and Kylie M.',
    suburb: 'Nambour',
    projectSlug: 'nambour-queenslander-extension',
    quote:
      'Our Queenslander sits in a character area, so we expected months of back and forth with council. Harbour & Oak drew the plans, lodged them, answered the certifier’s two rounds of questions and booked every inspection. We signed three forms in total.',
    isDemo: true,
  },
]

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

export const faqs: Faq[] = [
  {
    question: 'How much does a kitchen renovation cost on the Sunshine Coast?',
    answer:
      'Most of our Sunshine Coast kitchens land between $35,000 and $90,000. A like-for-like layout with laminate doors and a 20 mm stone benchtop sits near the lower end. Moving plumbing, removing a wall or adding a butler’s pantry pushes toward the top. Our Buderim kitchen, with a steel beam and a 3.2-metre island, came in at $68,000 to $82,000.',
  },
  {
    question: 'How long will my renovation take?',
    answer: `A bathroom takes 4 to 6 weeks on site, a kitchen 6 to 10 weeks with an average of ${company.averageKitchenWeeks}, and a second storey 14 to 28 weeks. Council and certifier approvals add 4 to 8 weeks before the start date for structural work. Your fixed-price quote includes a week-by-week schedule, and the Friday report tracks progress against it.`,
  },
  {
    question: 'Do you handle council and certifier approvals?',
    answer:
      'Yes. Our drafter prepares the plans, and we lodge the building application with a private certifier, plus Sunshine Coast Council where a planning approval is needed. We book the engineer for structural changes and arrange every inspection during the build. You sign the forms, and we chase the paperwork and the stamps.',
  },
  {
    question: 'Can we stay in the house during the work?',
    answer:
      'Usually, yes. For a kitchen we set up a temporary sink and benchtop in your laundry or garage. For two bathrooms we finish one before we start the next. The Maroochydore family stayed home for all 26 weeks of a second-storey build. Whole-home renovations are the exception, and we tell you at the site visit.',
  },
  {
    question: 'What happens if the price changes?',
    answer:
      'The price in your fixed-price quote does not move unless you change the scope or we find something no-one could see at the site visit, such as termite damage inside a wall. If that happens, we stop, photograph it and send a written variation with the cost. No extra work goes ahead until you sign it.',
  },
  {
    question: 'Do you offer free quotes?',
    answer:
      'Yes. The phone call, the site visit and the itemised fixed-price quote are free, with no obligation to go ahead. We charge for drafting and engineering only after you sign a contract, and those costs are listed as separate lines in the quote, so you see them before you decide.',
  },
  {
    question: 'What warranty do you give?',
    answer:
      'Every job comes with our written workmanship warranty, plus cover under the QBCC Home Warranty Scheme for work over $3,300: six years and six months for structural defects and 12 months for non-structural defects. Appliance and tapware warranties come from the makers, and we hand you every document at the final walk-through.',
  },
  {
    question: 'When can you start?',
    answer: `We are booking new projects from ${company.bookingFrom}. Jobs that need council or certifier approval should start the paperwork three to four months earlier, so a call this month keeps a structural job on that schedule. Small bathroom jobs can sometimes start sooner when another client’s dates move.`,
  },
]

/* ------------------------------------------------------------------ */
/* Team                                                                */
/* ------------------------------------------------------------------ */

export const team: TeamMember[] = [
  {
    name: 'Dan Mercer',
    role: 'Founder and licensed builder',
    bio: 'Dan started Harbour & Oak in 2012 after 15 years as a carpenter on Sunshine Coast homes. He holds the builder licence, visits every site before we quote and still frames the tricky parts himself, including the steel beam at Buderim.',
    photo: images.portraitDan,
  },
  {
    name: 'Priya Nair',
    role: 'Project manager',
    bio: 'Priya plans every job from signed contract to handover. She books the trades, orders long-lead items such as windows and stone eight weeks ahead, and runs the schedule so each site has the right crew on the right day.',
    photo: images.portraitPriya,
  },
  {
    name: 'Callum Reed',
    role: 'Site supervisor',
    bio: 'Callum is the site supervisor you see every morning. He has run 120 of our builds since 2017, sweeps and locks each site every afternoon, and writes the Friday photo report that reaches your inbox by 3 pm.',
    photo: images.portraitCallum,
  },
  {
    name: 'Sophie Tran',
    role: 'Estimator and design coordinator',
    bio: 'Sophie prices every quote line by line and helps you choose benchtops, tiles and tapware. She holds a design diploma, keeps a sample library at our Kunda Park workshop and sends quotes within 10 business days.',
    photo: images.portraitSophie,
  },
]

/* ------------------------------------------------------------------ */
/* Areas                                                               */
/* ------------------------------------------------------------------ */

export const areas = [
  'Maroochydore',
  'Mooloolaba',
  'Buderim',
  'Caloundra',
  'Kawana Waters',
  'Coolum Beach',
  'Peregian Springs',
  'Noosa Heads',
  'Sunshine Beach',
  'Nambour',
  'Pelican Waters',
  'Bli Bli',
] as const

/* ------------------------------------------------------------------ */
/* Navigation and footer                                               */
/* ------------------------------------------------------------------ */

export const quoteHref = '/contact'

export const mainNav: NavLink[] = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Work',
    links: projectCategories.map((c) => ({ label: c.label, href: `/work?category=${c.slug}` })),
  },
  {
    heading: 'Services',
    links: services.map((s) => ({ label: s.name, href: `/services#${s.slug}` })),
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Our team', href: '/about#team' },
      { label: 'Process', href: '/#process' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export const footerAreas = areas.slice(0, 6)

export const legalLinks: NavLink[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Sitemap', href: '/sitemap' },
]

export const socialLinks: NavLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'Houzz', href: 'https://www.houzz.com.au/' },
]

export const trustFacts = [
  'Licensed and fully insured',
  `${yearsOnTheCoast} years on the Coast`,
  'Fixed price, in writing',
  'Written workmanship warranty',
]

/* ------------------------------------------------------------------ */
/* Services page                                                       */
/* ------------------------------------------------------------------ */

export const servicesPage = {
  title: 'What we build',
  intro: `Five types of residential renovation across the Sunshine Coast, all run by our ${company.teamSize}-person team out of Kunda Park. Every job starts with an itemised fixed-price quote and finishes with a written workmanship warranty.`,
  costTableHeading: 'What things typically cost',
  costTableNote: 'Every quote is itemised and fixed in writing.',
  onEveryJobHeading: 'On every job',
  onEveryJob: [
    'Fixed price in writing before demolition starts, with no hidden allowances.',
    'One site supervisor from day one to handover, with his mobile number on your fridge.',
    'A photo progress update emailed every Friday by 3 pm showing completed and upcoming trades.',
    'Daily clean-up, floor protection from the front door, and rubbish cleared twice a week.',
    'Written workmanship warranty plus QBCC Home Warranty cover on work over $3,300.',
    'Licensed Queensland builder and full public liability and workers compensation cover.',
  ],
  faqHeading: 'Questions people ask',
}

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */

export const aboutPage = {
  title: 'Family-run since 2012',
  introParagraphs: [
    `Dan Mercer started Harbour & Oak in ${company.founded} after 15 years as a carpenter working on Sunshine Coast homes. He wanted homeowners to deal directly with the licensed builder measuring their rooms, rather than a salesperson who disappears after the deposit.`,
    `We keep our team at ${company.teamSize} people and run only three or four builds at once. Staying small means Callum Reed can check every site daily, our Kunda Park joiner builds custom cabinetry in-house, and clients never wait days for an answer.`,
  ],
  timelineHeading: 'How we grew',
  timeline: [
    {
      year: '2012',
      title: 'First job in Buderim',
      description:
        'Dan Mercer registered the company and completed our first kitchen and dining renovation in Buderim using two regular local subcontractors.',
    },
    {
      year: '2016',
      title: 'First second-storey extension',
      description:
        'We delivered our first full structural second-storey addition in Alexandra Headland, keeping the family downstairs under a temporary roof for 22 weeks.',
    },
    {
      year: '2019',
      title: 'Workshop at Kunda Park',
      description:
        'We leased Unit 4 at 18 Trade Street, Kunda Park to house our sample library, estimator desk and custom joinery benches under one roof.',
    },
    {
      year: '2023',
      title: 'The 300th home handed over',
      description:
        'Callum Reed handed over our 300th completed renovation in Caloundra, marking 11 years with zero unfinished contracts.',
    },
    {
      year: '2026',
      title: `Booking into ${company.bookingFrom}`,
      description: `Now at ${company.homesRenovated} completed homes and ${company.teamSize} staff, we are scheduling new kitchen, bathroom and structural builds from ${company.bookingFrom}.`,
    },
  ],
  principlesHeading: 'How we work',
  principles: [
    {
      title: 'We quote once',
      description:
        'Sophie prices every trade, skip bin and tapware item before you sign. At Caloundra, our $446,000 contract matched the final invoice to the dollar, with only one client-signed variation when we uncovered hidden termite damage under the laundry.',
    },
    {
      title: 'One supervisor on site',
      description:
        'Callum Reed runs your build from the first morning of demolition until handover. On our 26-week Maroochydore second storey, he coordinated every plumber, sparky and roofer daily and kept noisy work between 7 am and 3 pm.',
    },
    {
      title: 'We finish what we start',
      description:
        'Every Friday at 3 pm you receive photos of the week’s progress, and at handover we walk every room together. Any small defect on the walk-through list is fixed within 10 working days before we close out your job file.',
    },
  ],
  teamHeading: 'The people on your site',
  licencesHeading: 'Licences and insurance',
  licencesNote: 'All licence numbers, policy figures and memberships below are demo placeholders for this sample site.',
  licences: [
    {
      item: 'Builder licence',
      reference: 'QBCC Licence 1234567 (demo placeholder)',
      detail: 'Open residential builder licence for renovations, extensions and structural work in Queensland.',
    },
    {
      item: 'Public liability',
      reference: 'Policy PL-000000 (demo placeholder)',
      detail: '$20 million cover for property damage and third-party injury across all active residential sites.',
    },
    {
      item: 'Workers compensation',
      reference: 'WorkCover QLD WC-000000 (demo placeholder)',
      detail: 'Active statutory cover for all 11 Harbour & Oak employees on site and in our Kunda Park workshop.',
    },
    {
      item: 'Industry membership',
      reference: 'Master Builders QLD 000000 (demo placeholder)',
      detail: 'Standard residential fixed-price contract documentation and dispute-resolution framework.',
    },
  ],
  workshop: {
    heading: 'Our Kunda Park workshop',
    description:
      'Visit our Trade Street workshop by appointment to compare engineered stone slabs, spotted gum boards, porcelain tiles and 316 marine-grade tapware samples with Sophie before we finalise your quote.',
    photo: {
      src: images.exteriorTimberClad.src,
      alt: 'Timber-clad workshop and office front at Unit 4, 18 Trade Street, Kunda Park',
    },
    parkingNote: 'Two dedicated client parking bays sit directly outside Unit 4 on Trade Street, with level ground access into the sample room.',
  },
}

/* ------------------------------------------------------------------ */
/* Contact page                                                        */
/* ------------------------------------------------------------------ */

export const contactPage = {
  title: 'Get a free quote',
  intro: 'We reply within one business day.',
  projectTypeOptions: ['Kitchen', 'Bathroom', 'Extension', 'Whole-home', 'Outdoor', 'Not sure yet'] as const,
  budgetOptions: [
    'Under $25,000',
    '$25,000 to $50,000',
    '$50,000 to $100,000',
    '$100,000 to $250,000',
    'Over $250,000',
    'Not sure yet',
  ] as const,
  timeframeOptions: ['Within 3 months', '3 to 6 months', '6 to 12 months', 'Just researching'] as const,
  mapImage: {
    src: '/kunda-park-map.svg',
    alt: 'Street map showing Harbour & Oak workshop at Unit 4, 18 Trade Street, Kunda Park QLD 4556 near Maroochydore Road',
  },
  nextStepsHeading: 'What happens next',
  nextSteps: [
    {
      title: 'We call you',
      description: `Dan or Priya calls you within one business day for a 15-minute chat about your rooms, rough budget and preferred timing.`,
    },
    {
      title: 'We visit the site',
      description: 'Dan visits your home within 7 days to measure the rooms, check structure and plumbing, and answer your questions on site.',
    },
    {
      title: 'You get a fixed-price quote in writing',
      description: 'Sophie sends an itemised fixed-price quote and week-by-week schedule within 10 business days, with no obligation.',
    },
  ],
  consentLabel: 'I agree to be contacted about this enquiry',
  consentPrivacyLinkText: 'Read our privacy policy',
  submitLabel: 'Send enquiry',
  submittingLabel: 'Sending...',
  resetLabel: 'Send another enquiry',
  workLinkLabel: 'See all work',
}

/* ------------------------------------------------------------------ */
/* Legal & sitemap pages                                               */
/* ------------------------------------------------------------------ */

export const privacyPage = {
  title: 'Privacy policy',
  updated: 'Updated January 2026',
  sections: [
    {
      heading: 'What we collect through this website',
      body: 'When you submit an enquiry through our quote form, we collect your full name, email address, phone number, Sunshine Coast suburb, project type, optional budget and timeframe selections, and the project notes you write. We do not use login accounts, user profiles, or third-party advertising trackers on this website.',
    },
    {
      heading: 'How we use your details',
      body: 'Dan Mercer, Priya Nair or Sophie Tran use your contact details solely to respond to your renovation enquiry, book a free site visit, prepare an itemised fixed-price quote, and coordinate drafting or engineering where you ask us to proceed. We never sell, rent or trade homeowner details to lead brokers, marketing lists or unrelated businesses.',
    },
    {
      heading: 'Who else sees your information',
      body: 'If you engage Harbour & Oak to prepare drawings or carry out building work, we share only the project address, plans and necessary contact details with our licensed structural engineer, private certifier, Sunshine Coast Council and the specific trades scheduled for your build.',
    },
    {
      heading: 'How long we keep enquiry records',
      body: 'Enquiries that do not proceed to a site visit or quote are deleted from our inbox and job register after 12 months. For completed renovations, we keep contracts, plans, council approvals, variation records and warranty certificates for at least seven years to meet Queensland QBCC statutory record-keeping rules.',
    },
    {
      heading: 'How to access, correct or delete your information',
      body: `You can ask to see a copy of the personal details we hold for you, request a correction, or ask us to delete an earlier enquiry at any time. Email ${company.email} or call ${company.phone} Monday to Friday between 7:00 am and 4:30 pm, and we will action your request within five business days.`,
    },
  ],
  demoNotice:
    'Demo template notice: Harbour & Oak Renovations Pty Ltd is a demonstration project. Replace this policy with your business’s legal privacy policy before publishing to the public.',
}

export const termsPage = {
  title: 'Terms of service',
  updated: 'Updated January 2026',
  sections: [
    {
      heading: 'Website information and demo pricing',
      body: `The project budgets, build durations and typical cost tables shown across this website reflect past Harbour & Oak jobs on the Sunshine Coast between ${company.founded} and ${company.currentYear}. They are a planning guide only and do not constitute a binding offer for your property until we inspect the site.`,
    },
    {
      heading: 'Free site visits and fixed-price quotes',
      body: 'Our initial 15-minute phone call, on-site measure by Dan Mercer and itemised fixed-price quote are free and carry no obligation. Each written quote remains valid for 30 calendar days from the date of issue, after which material and trade supplier rates may need to be re-priced.',
    },
    {
      heading: 'Approvals, variations and schedule',
      body: 'Drafting, engineering and private certifier fees are listed as separate lines in your quote and are only charged once you sign a building contract. If demolition uncovers hidden structural or termite damage, work in that area pauses until we photograph the issue and you sign a written variation.',
    },
    {
      heading: 'Deposits and progress payments',
      body: 'Contracts follow standard Queensland residential building rules: deposits are capped at the statutory limit under the Queensland Building and Construction Commission Act, and progress payments fall due only as named stages pass inspection on site.',
    },
    {
      heading: 'Workmanship warranty and QBCC cover',
      body: 'Every completed project includes our written Harbour & Oak workmanship warranty, alongside mandatory QBCC Home Warranty Scheme cover on residential building work valued over $3,300 (six years and six months for structural defects and 12 months for non-structural defects).',
    },
  ],
  demoNotice:
    'Demo template notice: Harbour & Oak Renovations Pty Ltd is not a real business. Replace these terms with Queensland building contract terms reviewed by your solicitor before launch.',
}

export const notFoundPage = {
  title: 'That page is not here.',
  body: 'This address does not match a page on our site, so choose one of our main sections below.',
  links: [
    { label: 'Get a free quote', href: '/contact' },
    { label: 'See all work', href: '/work' },
    { label: 'Our services', href: '/services' },
  ],
}

export const sitemapPage = {
  title: 'Sitemap',
  intro: 'Every page and project case study on the Harbour & Oak Renovations website.',
}
