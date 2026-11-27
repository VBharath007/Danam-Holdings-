// All website content lives in this file. Edit here to update text on every page.

export const company = {
  name: "DANAM HOLDINGS",
  tagline: "Towards Fortune Unfoldings",
  phone: "+91 77080 06913",
  phone2: "+91 77080 06913",
  phoneHref: "tel:+917708006913",
  phoneHref2: "tel:+917708006913",
  whatsapp: "917708006913",
  email: "admin@danamholding.in",
  emailSales: "sales@danamholding.in",
  emails: [
    "admin@danamholding.in",
    "sales@danamholding.in"
  ],
  hours: "Mon – Sat: 9:30 AM – 6:30 PM",
  address: {
    lines: [
      "No. 1, Anuppanadi Road,",
      "Teppakulam, Madurai – 625009,",
      "Tamil Nadu, India."
    ],
    short: "No. 1, Anuppanadi Road, Teppakulam, Madurai",
    mapEmbed: "https://www.google.com/maps?q=9.9090466,78.1466128&hl=en&z=17&output=embed",
    mapLink: "https://www.google.com/maps/dir//DANAM+HOLDINGS,+1,+Anuppanadi+Rd,+AA+Road,+Teppakulam,+Madurai,+Meenakshi+Nagar,+Tamil+Nadu+625009/@9.9033205,78.1450301,2929m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x3b00c5502b89f263:0x9fc3dca9d9220d0c!2m2!1d78.1466128!2d9.9090466?entry=ttu&g_ep=EgoyMDI2MTAxMy4wIKXMDSoASAFQAw%3D%3D",
  },
  socials: {
    facebook: "https://www.facebook.com/p/Danamholdingsofficial-61561735904375/",
    instagram: "https://www.instagram.com/danamholdings/",
    youtube: "https://www.youtube.com/@danamholdings",
  },
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/our-projects", label: "Our Projects" },
  { to: "/services", label: "Services" },
];

export interface Service {
  title: string;
  slug?: string;
  desc: string;
  items: string[];
  homeHighlights?: string[];
  image?: string;
}
export interface Project {
  name: string;
  images?: string[];
  location: string;
  category?: string;
  scope?: string;
  image?: string;
  tag?: string;
  year?: string;
  typeLabel?: string;
  frame?: string;
  instagramUrl?: string;
}
export interface Person {
  name: string;
  role: string;
  focus?: string;
  badge?: string;
  image?: string;
}
export interface Faq { q: string; a: string }
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  rating?: number;
  location?: string;
  project?: string;
  timeAgo?: string;
  reviewCount?: string;
  avatarBg?: string;
  isNew?: boolean;
}

export const services: Service[] = [
  {
    title: "Civil Construction",
    slug: "civil-construction",
    desc: "Complete building construction for homes, shops, offices and factories.",
    image: "/services/civil.jpg",
    items: [
      "Residential",
      "Commercial",
      "Industrial"
    ],
    homeHighlights: [
      "Residential Villas & Independent Houses",
      "Commercial Complexes & Office Spaces",
      "Industrial Warehouses & Factory Buildings"
    ]
  },
  {
    title: "Structural Works",
    slug: "structural-works",
    desc: "Strong frames and structures built with RCC and steel, plus strengthening of existing buildings.",
    image: "/services/structural.jpg",
    items: [
      "RCC Structural Works",
      "Structural Steel Works",
      "Steel Fabrication & Erection",
      "Mezzanine Floor Construction",
      "Industrial Shed & PEB Works",
      "Structural Strengthening & Retrofitting",
      "Repair & Rehabilitation of Structures"
    ],
    homeHighlights: [
      "RCC Framework & Heavy Foundation Works",
      "Industrial Steel Fabrication & PEB Sheds",
      "Structural Retrofitting & Crack Strengthening"
    ]
  },
  {
    title: "Architectural & Design Services",
    slug: "architectural-design",
    desc: "Clear plans and realistic 3D views so you know exactly what you will get before work starts.",
    image: "/services/architectural.jpg",
    items: [
      "Architectural Planning",
      "2D Floor Plans",
      "3D Exterior & Interior Visualization",
      "Renovation & Remodeling Design"
    ],
    homeHighlights: [
      "2D Floor Plans & Space Planning",
      "3D Exterior & Interior Walkthroughs",
      "Modern Renovation & Elevation Designs"
    ]
  },
  {
    title: "Repair, Renovation & Maintenance",
    slug: "repair-renovation",
    desc: "Fixing leaks, cracks and ageing buildings, or renovating them completely.",
    image: "/services/renovation.jpg",
    items: [
      "Building Repair & Renovation",
      "RCC Crack & Concrete Repair",
      "Structural Repair & Strengthening",
      "Waterproofing Repair",
      "Leakage Treatment",
      "Plaster & Tile Repair",
      "Painting & Maintenance",
      "Complete Building Renovation"
    ],
    homeHighlights: [
      "Complete Home & Commercial Renovation",
      "RCC Crack Repair & Structural Strengthening",
      "Waterproofing & Leakage Treatment"
    ]
  },
  {
    title: "Interior & Finishing Works",
    slug: "interior-finishing",
    desc: "Neat finishing from flooring and ceilings to doors, glass and exterior cladding.",
    image: "/services/interior.jpg",
    items: [
      "Interior Fit-Out Works",
      "Flooring & Wall Tiling",
      "Gypsum Plaster & False Ceiling",
      "Putty & Painting Works",
      "Doors & Windows",
      "Aluminium & UPVC Works",
      "Glass Works",
      "MS & SS Fabrication",
      "Handrails & Staircase Railings",
      "ACP & Exterior Cladding"
    ],
    homeHighlights: [
      "Turnkey Interior Fit-Out & False Ceiling",
      "Flooring, Wall Tiling & Modern Painting",
      "Aluminium, UPVC Windows & Glass Works"
    ]
  },
  {
    title: "Project Management & Consultancy",
    slug: "project-management",
    desc: "We plan, supervise and monitor your project so it stays on time, on quality and safe.",
    image: "/services/pmc.jpg",
    items: [
      "Project Planning & Scheduling",
      "Project Management",
      "Quality Control & Inspection",
      "Material Inspection",
      "Progress Monitoring",
      "Labour & Contractor Coordination",
      "Safety Management",
      "Client Representation"
    ],
    homeHighlights: [
      "Site Supervision & Milestone Scheduling",
      "Quality Assurance & Material Testing",
      "Contractor Coordination & On-Time Handover"
    ]
  }
];

export const projects: Project[] = [
  {
    name: "SACS Commercial Complex",
    location: "K.Pudhur, Madurai",
    category: "Commercial",
    scope: "Educational & Commercial Campus Infrastructure & RCC Frame",
    image: "/projects/SACS COMMERCIAL COMPLEX/rvxn271huf5gcqqtdb46.webp",
    images: [
      "/projects/SACS COMMERCIAL COMPLEX/rvxn271huf5gcqqtdb46.webp",
      "/projects/SACS COMMERCIAL COMPLEX/During site work1.webp",
      "/projects/SACS COMMERCIAL COMPLEX/During site work2.webp"
    ],
    typeLabel: "Commercial",
    frame: "RCC Frame",
    year: "Completed"
  },
  {
    name: "Theni Anandham Silks",
    location: "Aruppukottai",
    category: "Commercial",
    scope: "Flagship Retail Showroom & Modern Elevation",
    image: "/projects/Theni Anandham Silks/l3s2jgqoz98xoktjyzvk.webp",
    images: [
      "/projects/Theni Anandham Silks/l3s2jgqoz98xoktjyzvk.webp"
    ],
    typeLabel: "Retail",
    frame: "Modern Elevation",
    year: "Completed",
    instagramUrl: "https://www.instagram.com/reel/Dd_v-3gTva4/?fqnt=ZGV5OHQyMDJqa2Nn"
  },
  {
    name: "Vinoth Babu Residence",
    location: "Selvapuram, Madurai",
    category: "Residential",
    scope: "Contemporary Luxury Villa & Civil Works",
    image: "/projects/VINOTH BABU  RESIDENCE/qbic7zxhdojtkqcdzktv.webp",
    images: [
      "/projects/VINOTH BABU  RESIDENCE/qbic7zxhdojtkqcdzktv.webp",
      "/projects/VINOTH BABU  RESIDENCE/VINOTH - BJV (D.W)(5.1.26) -2-Model.webp"
    ],
    typeLabel: "Residential",
    frame: "Luxury Villa",
    year: "Completed"
  },
  {
    name: "Peacock Crossings Farm House",
    location: "Madurai",
    category: "Residential",
    scope: "Luxury Farm House Structural Elevation & Interior Fit-Out",
    image: "/projects/PEACOCK CROSSINGS FARM HOUSE/TA Farm House - 003.webp",
    images: [
      "/projects/PEACOCK CROSSINGS FARM HOUSE/ocean 1.mp4",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/ocean 2.mp4",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/TA Farm House - 004.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/TA Farm House - 003.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/TA Farm House - 002.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/FFLiving-002.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/Bedroom-001.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/Gym-002.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img8.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img146.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img162.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img184.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img197.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img212.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img213.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img248.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img265.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img266.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img271.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img277.webp",
      "/projects/PEACOCK CROSSINGS FARM HOUSE/img282.webp"
    ],
    typeLabel: "Farm House",
    frame: "Structural Glazing",
    year: "Completed"
  },
  {
    name: "Govindh Prakash Residence",
    location: "HMS Colony, Madurai",
    category: "Residential",
    scope: "Luxury Residence Architecture & Civil Works",
    image: "/projects/GOVINDH PRAKASH RESIDENCE/HDFC Govind - 001.webp",
    images: [
      "/projects/GOVINDH PRAKASH RESIDENCE/HDFC Govind - 001.webp",
      "/projects/GOVINDH PRAKASH RESIDENCE/HDFC Govind - 002.webp",
      "/projects/GOVINDH PRAKASH RESIDENCE/HDFC Govind - 003.jpg.webp",
      "/projects/GOVINDH PRAKASH RESIDENCE/hms rev.webp"
    ],
    typeLabel: "Residential",
    frame: "Interior Fit-Out",
    year: "Completed"
  },
  {
    name: "Doctor Rickesh Farm House",
    location: "Kadachanendhal, Madurai",
    category: "Residential",
    scope: "Bespoke Farm House Residence & Architecture",
    image: "/projects/DOCTOR RICKESH FARM HOUSE/Dr rikesh - 001.webp",
    images: [
      "/projects/DOCTOR RICKESH FARM HOUSE/Dr rikesh - 001.webp",
      "/projects/DOCTOR RICKESH FARM HOUSE/Dr rikesh - 002.webp"
    ],
    typeLabel: "Farm House",
    frame: "Custom RCC",
    year: "Completed"
  },
  {
    name: "VKMP Residence",
    location: "Theppakulam, Madurai",
    category: "Residential",
    scope: "Modern Residence & Structural Civil Works",
    image: "/projects/VKMP   RESIDENCE/ktmpja5oicl4edkegt6v.webp",
    images: [
      "/projects/VKMP   RESIDENCE/ktmpja5oicl4edkegt6v.webp"
    ],
    typeLabel: "Residential",
    frame: "Modern Villa",
    year: "Completed"
  },
  {
    name: "Sathyamoorthy Residence",
    location: "Arapalayam, Madurai",
    category: "Residential",
    scope: "Multi-Storey Civil Structure & Finishing",
    image: "/projects/SATHYAMOORTHY RESIDENCE/f5ktkhnwu6qzx1rytkhr.webp",
    images: [
      "/projects/SATHYAMOORTHY RESIDENCE/f5ktkhnwu6qzx1rytkhr.webp",
      "/projects/SATHYAMOORTHY RESIDENCE/hs7231bznfs120wdq2ja.webp",
      "/projects/SATHYAMOORTHY RESIDENCE/owksmdawunxkrzmqbogm.webp",
      "/projects/SATHYAMOORTHY RESIDENCE/qwnixnlnxlcw654rqthm.webp",
      "/projects/SATHYAMOORTHY RESIDENCE/ucxyluevvykraxpdnbnc.webp",
      "/projects/SATHYAMOORTHY RESIDENCE/xgwqvsrracptlpanzuva.webp"
    ],
    typeLabel: "Residential",
    frame: "Multi-Storey RCC",
    year: "Completed"
  },
  {
    name: "Sydenfy Apartment",
    location: "Lake Area, Madurai",
    category: "Residential",
    scope: "Premium Multi-Storey Residential Apartment & Structural EPC",
    image: "/projects/Sydenfy Apartment/jsfnhubqqghlxrknlfye.webp",
    images: [
      "/projects/Sydenfy Apartment/jsfnhubqqghlxrknlfye.webp",
      "/projects/Sydenfy Apartment/l02myqf4smtcnk5kcuw7.webp",
      "/projects/Sydenfy Apartment/pdfibadiymfmwwadwmm8.webp",
      "/projects/Sydenfy Apartment/tqnt2eqahwfyi2rxikyz.webp",
      "/projects/Sydenfy Apartment/wjrmzyba7dgb104ixvtw.webp"
    ],
    typeLabel: "Apartment",
    frame: "Multi-Storey RCC",
    year: "Completed"
  },
  {
    name: "Auram Life by Sitaram",
    location: "South Chitrai Street, Madurai",
    category: "Commercial",
    scope: "Turnkey Luxury Jewellery Showroom & Elevation",
    image: "/projects/AURAM LIFE  BY SITARAM/SRJ Jewellery.webp",
    images: [
      "/projects/AURAM LIFE  BY SITARAM/SRJ Jewellery.webp",
      "/projects/AURAM LIFE  BY SITARAM/SRJ Jewellery ElevationNight View _ print _ 01.jpg.webp",
      "/projects/AURAM LIFE  BY SITARAM/Side View _ 01.jpg.webp",
      "/projects/AURAM LIFE  BY SITARAM/Side View _ 02.jpg.webp",
      "/projects/AURAM LIFE  BY SITARAM/SRJ _ Frist Floor _01_jpg _06.jpg.webp",
      "/projects/AURAM LIFE  BY SITARAM/SRJ _ Frist Floor _01_jpg _07.jpg.webp",
      "/projects/AURAM LIFE  BY SITARAM/SRJ _ Frist Floor _01_jpg _08.jpg.webp",
      "/projects/AURAM LIFE  BY SITARAM/SRJ _ Ground Floor Green _ 04.jpg.webp",
      "/projects/AURAM LIFE  BY SITARAM/SRJ _ Ground Floor Green _ 05.jpg.webp"
    ],
    typeLabel: "Commercial",
    frame: "Showroom Interior & Elevation",
    year: "Completed"
  }
];

export interface OngoingProject {
  name: string;
  type?: string;
  location?: string;
  status?: string;
  scope?: string;
  image?: string;
  images?: string[];
}

export const ongoingProjects: OngoingProject[] = [
  {
    name: "Pandian Enclave",
    type: "Residential Community & Enclave",
    location: "Madurai",
    status: "Under Execution",
    scope: "Civil Infrastructure & Structural Development",
  },
  {
    name: "Dr. Sai Sathish Residence",
    type: "Contemporary Luxury Residence",
    location: "Madurai",
    status: "In Progress",
    scope: "Turnkey Architecture & Civil Construction",
  },
  {
    name: "Ganpat Singh Residence",
    type: "Premium Independent Residence",
    location: "Madurai",
    status: "Under Construction",
    scope: "Structural RCC & Masonry Works",
  },
  {
    name: "Prakash Singh Residence",
    type: "Modern Bespoke Residence",
    location: "Madurai",
    status: "Under Construction",
    scope: "Foundation & Superstructure Execution",
  },
];

export const clients: string[] = [
  "Thangamayil Jewellery",
  "Theni Anantham",
  "OYO Rooms",
  "Rajmahal Silks",
  "SACS MAVMM",
  "Seetharam Jewellers",
  "MSD"
];

export const team: Person[] = [
  {
    name: "R. Elangovan",
    role: "Chairman",
    image: "/passport/R Elangovan.webp"
  },
  {
    name: "E.N. Suganth",
    role: "Managing Director"
  },
  {
    name: "N.E. Praveen Elangovan",
    role: "Managing Director",
    image: "/passport/N.E. Praveen Elangovan.webp"
  },
  {
    name: "S. Sumesh",
    role: "GM – Technical",
    image: "/passport/S.Sumesh.webp"
  }
];

export const workTypes: string[] = [
  "Civil Construction",
  "Structural Works",
  "Architectural & Design Services",
  "Repair, Renovation & Maintenance",
  "Interior & Finishing Works",
  "Project Management & Consultancy (PMC)",
  "Turnkey EPC Construction"
];

export interface ForumMembership {
  name: string;
  fullName: string;
  logo: string;
}

export const forums: ForumMembership[] = [
  {
    name: "JCI",
    fullName: "Junior Chamber International",
    logo: "/forumpic/jci.webp"
  },
  {
    name: "BNI",
    fullName: "Business Network International",
    logo: "/forumpic/BNI_logo.webp"
  },
  {
    name: "YI",
    fullName: "Young Indians",
    logo: "/forumpic/yi.webp"
  },
  {
    name: "Rotary Club",
    fullName: "Rotary International",
    logo: "/forumpic/rotary.jpeg"
  }
];

export const commitments = [
  { title: "Quality Construction", text: "Good materials and sound workmanship in every structure we build." },
  { title: "Professional Execution", text: "Planned schedules, supervised sites and trained teams." },
  { title: "Transparent Costing", text: "Clear estimates and BOQs, so there are no hidden surprises." },
  { title: "Timely Completion", text: "Projects tracked closely so they finish when promised." },
];

export const faqs: Faq[] = [
  {
    q: "What types of civil construction projects does Danam Holdings execute?",
    a: "We execute complete end-to-end civil construction for residential villas, independent homes, commercial complexes, retail spaces, and industrial factory warehouses, handling everything from foundation to final key handover."
  },
  {
    q: "Do you construct Industrial Steel Sheds and Pre-Engineered Buildings (PEB)?",
    a: "Yes. We specialize in robust RCC structures, heavy structural steel fabrication, mezzanine floor erection, and industrial PEB warehouse sheds engineered to withstand heavy loads, wind pressure, and industrial machinery requirements."
  },
  {
    q: "Can you provide 2D architectural plans and 3D elevation designs before construction starts?",
    a: "Yes. Our in-house design team develops municipal approval-ready 2D floor plans, Vaastu-compliant space layouts, and photorealistic 3D exterior and interior walkthroughs so you can visualize and refine your building before construction begins."
  },
  {
    q: "Do you handle building renovation, RCC crack repair, and terrace waterproofing?",
    a: "Yes. We specialize in structural rehabilitation, pressure grouting for concrete cracks, terrace and basement chemical waterproofing, leakage treatments, and full residential and commercial building renovations."
  },
  {
    q: "What interior fit-out and finishing services do you undertake?",
    a: "We execute turnkey false ceilings (Gypsum/POP), premium tiling and granite flooring, emulsion painting, UPVC and aluminium doors & windows, architectural toughened glass, MS/SS handrail fabrication, and exterior ACP cladding."
  },
  {
    q: "Can you supervise and inspect a project being built by another contractor?",
    a: "Yes. Through our Project Management Consultancy (PMC), our senior civil engineers provide daily on-site supervision, rigorous material testing (cement, steel, aggregate), quality audits, timeline tracking, and contractor coordination."
  },
  {
    q: "What are the benefits of choosing Danam Holdings for Turnkey Construction?",
    a: "With our turnkey approach, you deal with a single accountable team for planning, engineering, structural execution, interiors, and finishing. This prevents contractor disputes, avoids budget inflation, and ensures strict adherence to IS engineering standards and guaranteed completion deadlines."
  },
  {
    q: "How do I get a quote or arrange an on-site consultation for my project?",
    a: "You can call or WhatsApp us directly at +91 77080 06913, or submit our online enquiry form. Our civil engineering team will arrange an on-site property inspection and discuss your project requirements."
  }
];

// NOTE: These are SAMPLE testimonials so the layout can be reviewed.
// Replace them with genuine feedback from your clients (with their permission) before the site goes live.
export const testimonials: Testimonial[] = [
  {
    quote: "Danam Holdings construction service is good. The team explained every stage clearly and completed on schedule. Well organized supervision and the finishing quality was neat without any issues.",
    name: "TSR srijaysuriya",
    role: "Homeowner",
    location: "Madurai",
    project: "Residential Villa EPC",
    rating: 5,
    reviewCount: "Local Guide • 14 reviews",
    timeAgo: "3 days ago",
    avatarBg: "#E65100",
    isNew: true
  },
  {
    quote: "Good site supervision and proper planning. The work was handled in an organised way from start to handover. Progress updates were accurate and execution was completely transparent.",
    name: "K. Rengasamy",
    role: "Business Owner",
    location: "Aruppukottai",
    project: "Commercial Showroom",
    rating: 5,
    reviewCount: "3 reviews • 1 photo",
    timeAgo: "2 weeks ago",
    avatarBg: "#1565C0",
    isNew: false
  },
  {
    quote: "We appreciated the clear estimate and regular progress updates. It was easy to work with a single dedicated engineering team for the whole renovation project. Highly recommended.",
    name: "Dr. A. Venkatesh",
    role: "Property Owner",
    location: "Madurai",
    project: "Building Renovation",
    rating: 5,
    reviewCount: "6 reviews • 3 photos",
    timeAgo: "a month ago",
    avatarBg: "#2E7D32",
    isNew: false
  },
  {
    quote: "Very reliable civil engineering team in Madurai. They handled our commercial building RCC frame and elevation work. Progress reports with site photos were sent every week. Handed over right before our planned opening.",
    name: "Praveen Kumar S",
    role: "Commercial Developer",
    location: "Theni",
    project: "Commercial Complex",
    rating: 5,
    reviewCount: "Local Guide • 31 reviews • 18 photos",
    timeAgo: "2 months ago",
    avatarBg: "#8E24AA",
    isNew: false
  },
  {
    quote: "Good quality workmanship on our factory shed and warehouse expansion. Structural steel quality and roof truss fabrication are solid. Slight delay of 5 days due to continuous monsoon rains, but the team coordinated well and made up time during plastering. Satisfied with overall service.",
    name: "M. Karthikeyan",
    role: "Factory Owner",
    location: "Virudhunagar",
    project: "Industrial Warehouse Shed",
    rating: 4,
    reviewCount: "8 reviews • 4 photos",
    timeAgo: "3 months ago",
    avatarBg: "#00897B",
    isNew: false
  },
  {
    quote: "Constructed our duplex home with Danam Holdings. Design planning and structural stability are top-notch. Transparency in cement and steel grades used was very reassuring. Minor changes during plumbing took a few extra days, but finishing is neat and within our budget.",
    name: "S. Meenakshi Sundaram",
    role: "Homeowner",
    location: "Madurai",
    project: "Independent House",
    rating: 4,
    reviewCount: "2 reviews • 0 photos",
    timeAgo: "4 months ago",
    avatarBg: "#D81B60",
    isNew: false
  },
];
