import { Service, Project, Testimonial, FAQItem } from "./types";

export const SERVICES: Service[] = [
  {
    id: "extensions",
    title: "Home Extensions",
    shortDescription: "Seamless single, double-storey, and wrap-around home extensions designed for open-plan living.",
    longDescription: "From conception to handover, we deliver tailored home extensions that maximize space, capture natural light, and increase the equity of your home. We handle all elements including groundworks, brickmating, steel beam placement, roofing, and structural joining.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Rear & wrap-around extensions",
      "Structural steelwork & wall removals",
      "Bifold doors & custom sky lantern integration",
      "Full local authority sign-offs"
    ],
    estDuration: "10 - 16 weeks"
  },
  {
    id: "loft-conversions",
    title: "Loft Conversions",
    shortDescription: "Turn dusty attic space into high-value master suites, luxury bathrooms, or modern home offices.",
    longDescription: "Unlock the hidden square footage right above your head. Whether you need a simple Velux rooflight conversion, flat-roof dormer, hip-to-gable extension, or high-end mansard conversion, we carry out calculations, floor installations, stair joining, and plaster finishes with care.",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Dormer, Mansard, & Hip-to-Gable designs",
      "Bespoke staircases matching existing design",
      "Attic ensuite bathroom installations",
      "Insulation compliant with high thermal standards"
    ],
    estDuration: "6 - 10 weeks"
  },
  {
    id: "refurbishments",
    title: "Refurbishments & Renovation",
    shortDescription: "Complete kitchen transformations, luxury bathroom fit-outs, and open-plan structural alterations.",
    longDescription: "Update your home with our luxury home refurbishment services. We specialize in making old spaces feel contemporary, layout upgrades with steel beams, top-tier kitchen installations, custom wall panels, modern flooring, and professional plumbing & electrical upgrades.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Bespoke structural open-plan kitchens",
      "Luxury wet rooms & walk-in shower suites",
      "Premium media walls & tailored lighting schemes",
      "Full re-plastering & high-spec painting"
    ],
    estDuration: "4 - 8 weeks"
  },
  {
    id: "brickwork",
    title: "Brickwork & Masonry",
    shortDescription: "High-spec structural brickwork, bespoke garden walls, repointing, and custom masonry services.",
    longDescription: "Our professional bricklaying team is highly skilled in structural work. Whether constructing double-skin brick walls for an extension, architectural brick pillars, modern garden retaining walls, or performing premium lime repointing, we match mortar and bricks to perfection.",
    image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Double-skin extensions & brick structural walls",
      "Aesthetic boundary walls & decorative pillars",
      "Lime & cement brick repointing (weathered or struck joints)",
      "Lintel replacements & structural repairs"
    ],
    estDuration: "1 - 4 weeks"
  },
  {
    id: "landscaping",
    title: "Patios & Landscaping",
    shortDescription: "Transform outdoor areas with luxury porcelain paving, composite timber decking, and dry-work walls.",
    longDescription: "Merge your indoor and outdoor living areas with a premium patio. We excavate, level, install concrete bases, and lay gorgeous porcelain, sandstone, or contemporary slate flagstones. We also design timber/composite decking and raise structural flower beds.",
    image: "https://images.unsplash.com/photo-1558904541-efa8c1ae6a3e?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Porcelain, sandstone & flagstone patios",
      "Premium composite & hardwood timber decking",
      "Retaining sleeper walls & timber fencing",
      "Outdoor lighting & layout integrations"
    ],
    estDuration: "1 - 3 weeks"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Adel Wood Barn Conversion",
    category: "refurbishment",
    categoryLabel: "Barn Conversion",
    description: "A luxury conversion of a 2016-acquired stable block originally occupied by three local horses. Beautifully reimagined into a modern spacious living environment featuring traditional character with premium finishes.",
    location: "Adel, Leeds",
    completionYear: "2017",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
    details: {
      duration: "24 Weeks",
      materials: ["Traditional oak beams", "Bespoke stone dressing", "Double glazed timber-frame windows", "High-efficiency thermal systems", "Premium custom kitchen cabinets"],
      scope: ["Stable framework reconstruction and reinforcement", "Groundworks and concrete floor pours", "Creation of a massive 40sqft kitchen space", "Construction of dual living areas, utility room, and ensuite layout", "First-floor bedroom & second-floor three ensuite bedrooms layout", "Bespoke structural mezzanine floor installation for spacious living"]
    }
  },
  {
    id: "p2",
    title: "Fearnville Road New Build",
    category: "extension",
    categoryLabel: "New Build & Roof",
    description: "A complete custom new build home featuring a modern dormer roof. Constructed from greenfield to handover between March and Autumn 2018 with integrated rear outhouse layouts.",
    location: "Fearnville, Leeds",
    completionYear: "2018",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    details: {
      duration: "8 Months",
      materials: ["Solid cavity brickwork", "Gridded truss rafters", "Dormer slate tiles", "Underfloor dual heating loops", "Bespoke internal staircase"],
      scope: ["Excavation, ground-level surveying and solid trench foundations", "Double-skin brick wall construction", "Dormer roof framing, insulation, and outer tiling", "Layout of 4 spacious bedrooms (including one fine ensuite suite)", "Installation of 2 fully furnished master bathrooms & utility areas", "Open plan kitchen and dining room with double lounge spaces", "Garage construction coupled with a small kitchen conversion extended to the rear"]
    }
  },
  {
    id: "p3",
    title: "Raincliffe Street Redecoration",
    category: "refurbishment",
    categoryLabel: "Landlord Turnaround",
    description: "A complete deep cleaning, redecorating, and garden structural overhaul for a local landlord welcoming new tenants to their rental portfolio.",
    location: "Raincliffe, Yorkshire",
    completionYear: "2019",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    details: {
      duration: "2 Weeks",
      materials: ["Premium trade emulsion paints", "Standard timber garden fence panels", "Natural stone flagging flags", "Heavy-duty curtain poles"],
      scope: ["Deep structural clean of all internal rooms and fixtures", "Full professional redecoration of the main living room and 2 bedrooms", "Clearing and safe removal of unwanted legacy furniture", "Fitting of new heavy-duty curtain poles throughout", "Garden cleanup, ground leveling, refencing, and low-maintenance flagging of grassed areas"]
    }
  },
  {
    id: "p4",
    title: "Coal Road Kitchen & Window Refurbishment",
    category: "refurbishment",
    categoryLabel: "Home Open-Plan Refurb",
    description: "Continuous structural maintenance and layout alterations, upgrading all building windows with high-efficiency modern designs and merging key rooms with structural arches.",
    location: "Coal Road, Leeds",
    completionYear: "2020",
    image: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80",
    details: {
      duration: "3 Weeks",
      materials: ["Modern high-efficiency UPVC frames", "Premium dual patio door sets", "Structural plaster archways", "Steel reinforcement lintels"],
      scope: ["Complete replacement of all vintage building windows with modern UPVC designs", "Structural demolition of the single partitioning door between kitchen and dining room", "Installation of a wide plasterboard archway for seamless open-plan flow", "Excavation and installation of a wide, secure patio door accessing the rear gardens"]
    }
  },
  {
    id: "p5",
    title: "Hall Drive Thermal & Electrical Upgrade",
    category: "refurbishment",
    categoryLabel: "Thermal Renovation",
    description: "Comprehensive upgrade of living and dining areas to optimize thermal insulation, including complete re-boarding, modern lighting integrations, and security door fittings.",
    location: "Hall Drive, Yorkshire",
    completionYear: "2021",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80",
    details: {
      duration: "4 Weeks",
      materials: ["Kingspan high-performance insulation", "C16 floor wood joists", "Grade-A plasterboards", "LED downlights & low-resistance wiring", "Modern high-security patio & bifold door packs", "Fitted flat-panel radiators"],
      scope: ["Careful lifting and removal of entire existing floorboards & old room ceilings", "Laying and securing of Kingspan insulation grids across both rooms", "Re-boarding of the living and dining floors with premium boards", "Plasterboarding and plastering of both ceilings for standard finishes", "Replacement of all UPVC windows and fittings throughout", "Replacement of standard patio doors with a modern high-security design", "Fitting of high-spec internal bi-folding doors to safely divide spaces", "Complete electrical rewiring, install of sleek LED downlights, and radiator fittings", "Plastering of all walls and ceilings to prepare for fine decoration"]
    }
  },
  {
    id: "p6",
    title: "Ireland Crescent Office Conversion",
    category: "refurbishment",
    categoryLabel: "Garage Conversion",
    description: "A complete garage-to-office conversion maximizing space with separate outhouse storage, integrated sanitary installations, and beautifully flagged garden walkways.",
    location: "Ireland Crescent, Yorkshire",
    completionYear: "2022",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    details: {
      duration: "5 Weeks",
      materials: ["Stud timber partitions", "French patio entrance double doors", "Self-leveling floor compounds", "Compact toilet & basin matching pairs", "Sleek downlights and external floodlights", "Paving flags"],
      scope: ["Removal and disposal of the old heavy garage vertical shutter door", "Construction of insulated stud walls dividing the garage into office and outhouse blocks", "Fitting of premium French patio double doors to establish a welcoming entrance", "Complete skimming and plasterboard plastering of internal walls and ceilings", "Plumbing and fitting of a compact toilet and hand-wash sink basin", "Installation of recessed downlights inside and dual security floodlights outside", "Electrical rewiring and floor levelling using premium compounds", "Excavating and flagging of a stone path leading neatly to the new office entrance"]
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Alistair Vance",
    role: "Homeowner",
    location: "Harrogate",
    stars: 5,
    text: "BSD Builders completely transformed our home with a spectacular wrap-around extension. From day one, Ian and his crew were absolute professionals—honest with timelines, extraordinarily clean, and the brickmatch is so perfect you can't tell where the old house ends and the extension begins. Highly recommend!",
    date: "October 2025",
    projectType: "Double Rear Extension"
  },
  {
    // Gillian Gedker of Gedker Ltd is one of our premium commercial-quality residential clients! We refer to Gedker Ltd here.
    id: "t2",
    name: "Gillian Gedker",
    role: "Director, Gedker Ltd",
    location: "Leeds",
    stars: 5,
    text: "Exceptional craftsmanship. We hired BSD Builders to undertake a series of complex structural steel installations and complete premium bathroom renovations. They provided realistic cost estimates and stuck to them to the penny. The communication was excellent across all construction phases.",
    date: "January 2026",
    projectType: "Structural Refurbishment & Bath"
  },
  {
    id: "t3",
    name: "Mark & Sarah Atherton",
    role: "Homeowners",
    location: "Ilkley",
    stars: 5,
    text: "Absolutely thrilled with our loft conversion! They added a beautiful dormer master suite. The new stairs blend in perfectly with our existing Victorian landing. The carpenters were polite, respectful of our space, and worked like trojans even in freezing winter conditions. Outstanding company.",
    date: "February 2025",
    projectType: "Attic Dormer Conversion"
  },
  {
    id: "t4",
    name: "Jessica Patel",
    role: "Property Developer",
    location: "York",
    stars: 5,
    text: "I have used BSD Builders for three development projects now—from foundation structures up to roof-timbers and brick decorative work. Their speed, structural compliance, and premium finishing are unrivaled in Yorkshire. No shortcuts, just solid, professional British building.",
    date: "June 2025",
    projectType: "New Build Shell & Landscaping"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "f1",
    question: "Do you provide completely free quotes?",
    answer: "Yes, absolutely. We offer fully free, no-obligation quotation breakdowns. We will visit your property, discuss your visual goals, measure the parameters, and send a detailed itemized outline within 5 business days.",
    category: "cost"
  },
  {
    id: "f2",
    question: "Will you manage planning permission and building regulations?",
    answer: "Yes, we can manage the entire process. While many minor extensions and dormer lofts fall under 'Permitted Development' (no full planning required), we work closely with structural engineers and local building control inspectors to ensure your construction is signed off, certified, and fully compliant.",
    category: "planning"
  },
  {
    id: "f3",
    question: "How do we handle payments throughout the construction process?",
    answer: "We never ask for large upfront deposits before work starts. We structure your project with a small booking fee, followed by a transparent, stage-by-stage payment plan. You only pay for each milestone once it is completed and has been approved by you (and building control where applicable).",
    category: "cost"
  },
  {
    id: "f4",
    question: "Are your building works insured and fully guaranteed?",
    answer: "Yes. All of our structural works are backed by a robust 10-year structural guarantee. We hold comprehensive £5,000,000 public and employer's liability insurance for total peace of mind during works.",
    category: "warranty"
  },
  {
    id: "f5",
    question: "What is your typical lead time and how long does an extension take?",
    answer: "Typical lead times are 4 to 8 weeks depending on steel fabrication. A single-storey rear extension usually takes between 10 and 14 weeks. A loft conversion averages 6 to 9 weeks. We assign a consistent, dedicated on-site team so work progresses daily without delays.",
    category: "process"
  },
  {
    id: "f6",
    question: "Can we remain living in our house during an extension or loft build?",
    answer: "Yes, in 90% of cases you can stay. For loft conversions, access is usually via exterior scaffolding and only breaks into your landing during the final staircase phase. For extensions, we install heavy dust timber partitions to seal the main house until the knock-through occurs, ensuring your home life is shielded as much as possible.",
    category: "process"
  }
];

export const ACCREDITATIONS = [
  { name: "Federation of Master Builders", label: "FMB Member", cert: "id-84729" },
  { name: "TrustMark Government Endorsed Quality", label: "TrustMark Certified", cert: "tm-2024" },
  { name: "Gas Safe Registered Specialists", label: "Gas Safe Partner", cert: "gs-9102" },
  { name: "LABC Building Control Registered", label: "LABC Approved", cert: "labc-922" },
  { name: "City & Guilds Qualified Carpenters", label: "City & Guilds", cert: "cg-4819" }
];
