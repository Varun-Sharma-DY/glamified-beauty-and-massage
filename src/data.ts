import { ServiceCategory, PackageItem, TestimonialItem, PortfolioItem, ReasonItem } from "./types";

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: "nails",
    name: "Nails",
    description: "Strength-building BIAB (Builder in a Bottle), exquisite nail art, and flawless premium acrylics or gel extensions.",
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "n1", name: "Gel Polish Overlay + Removal", price: "£27 / £30", note: "Standard overlay / with removals" },
      { id: "n2", name: "Gel + Simple Design", price: "£32+", note: "Includes dotting, accent nails, simple lines" },
      { id: "n3", name: "Gel + Complex Design", price: "£37+", note: "Detailed hand-painted nail art, french, abstracts" },
      { id: "n4", name: "BIAB Nude Base + Removal", price: "£30 / £35", note: "Strength overlay / with removals" },
      { id: "n5", name: "BIAB + Gel Polish Colour", price: "£35", note: "Strengthening base with full pigment colour on top" },
      { id: "n6", name: "BIAB + Simple Design", price: "£40+", note: "BIAB styling with minimalist dots/lines or subtle glitter" },
      { id: "n7", name: "BIAB + Complex Design", price: "£45+", note: "Expert hand-painted custom art on strength BIAB base" },
      { id: "n8", name: "Full Set Nude + Removal", price: "£37 / £47", note: "Fresh extensions / with removal of past sets" },
      { id: "n9", name: "Acrylic + Gel Polish Overlay", price: "£42", note: "Hard-wearing acrylic core with highly polished gel colour" },
      { id: "n10", name: "Acrylic + Simple Design", price: "£47+", note: "Extensions with simple custom styles" },
      { id: "n11", name: "Acrylic + Complex Design", price: "£52+", note: "Premium length extensions with complex bespoke art" }
    ]
  },
  {
    id: "lashes-brows",
    name: "Lashes & Brows",
    description: "Enhance your natural beauty with expert tinting, lifting, and professional definition with precision brow lamination.",
    imageUrl: "https://images.unsplash.com/photo-1583001809224-119390eaec18?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "l1", name: "Lash Tint", price: "£14", duration: "20 mins", note: "Enhances native lash length and depth" },
      { id: "l2", name: "Lash Lift + Tint", price: "£40", duration: "45 mins", note: "Lifts, curls and darkens lashes for 6-8 weeks" },
      { id: "b1", name: "Brow Thread + Tint", price: "£16", duration: "30 mins", note: "Precise threading contour matched to a rich tint code" },
      { id: "b2", name: "Lash + Brow Tint", price: "£22", duration: "30 mins", note: "Duo tint for depth, definition and symmetry" },
      { id: "b3", name: "Brow Lamination", price: "£36", duration: "45 mins", note: "Fills in gaps, lifts brows, creates fuller fluffy silhouette" }
    ]
  },
  {
    id: "massage",
    name: "Massage Treatments",
    description: "Deeply restorative Swedish back and full body treatments designed to melt away muscle tension and induce absolute peace.",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "m1", name: "30 Minute Swedish Back Massage", price: "£27", duration: "30 mins", note: "Focuses on lower back, shoulders and neck tension" },
      { id: "m2", name: "1 Hour Relaxation Massage", price: "£39", duration: "60 mins", note: "Full-body soothing stroke massage with luxury botanical oils" },
      { id: "m3", name: "1 Hour Tension Relief Massage", price: "£44", duration: "60 mins", note: "Firm pressure targeted deep-tissue back, arm and leg massage" }
    ]
  },
  {
    id: "facials",
    name: "Facials",
    description: "Rejuvenating custom skincare sessions incorporating deep double cleansing, exfoliants, custom masks, and luxurious lymphatic drainage.",
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "f1", name: "30 Minute Mini Facial", price: "£27", duration: "30 mins", note: "Cleanse, gentle polish exfoliation, tailor mask and luxury mist" },
      { id: "f2", name: "1 Hour Relaxation Facial", price: "£39", duration: "60 mins", note: "Complete double cleanse, massage of neck, shoulders, head, specialty mask and hydration" }
    ]
  },
  {
    id: "threading",
    name: "Threading",
    description: "Traditional thread hair-removal for ultra-sharp brow shaping and pristine removal of soft facial vellus hairs.",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop",
    items: [
      { id: "t1", name: "Brow Threading", price: "£8", duration: "15 mins", note: "Gives clean structural precision to brow bones" },
      { id: "t2", name: "Upper Lip Threading", price: "£7", duration: "10 mins", note: "Smooth finish to upper lip contour" },
      { id: "t3", name: "Chin Threading", price: "£7", duration: "10 mins", note: "Gentle custom chin hair removal" }
    ]
  }
];

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: "p1",
    name: "The Gel Polish Package",
    price: "£50",
    saving: "£4",
    includes: [
      "Gel Polish Fingers Treatment",
      "Gel Polish Toes Treatment",
      "Cuticle Care & Shaping Included",
      "Elegant Glass Shine Finish"
    ]
  },
  {
    id: "p2",
    name: "Gold Lash & Brow Package",
    price: "£51",
    saving: "£5",
    includes: [
      "Lash Lift + Custom Dark Tint",
      "Brow Sculpting Threading Shape",
      "Precision Custom Brow Tinting",
      "Deep Lash Conditioning Nourishment"
    ]
  },
  {
    id: "p3",
    name: "Platinum Lash & Brow Package",
    price: "£66",
    saving: "£10",
    includes: [
      "Signature Lash Lift + Tinting",
      "Brow Lamination fluff styling",
      "Brow Shaping (Threading)",
      "Brow Colour Tint Enhancement",
      "Premium Argan Botanical Serum Cover"
    ]
  }
];

export const REASONS_DATA: ReasonItem[] = [
  {
    id: "r1",
    title: "Luxury BIAB Specialist",
    description: "Norwich's go-to specialist in Builder Gel (BIAB), helping you grow and maintain extremely strong, beautiful native nails.",
    iconName: "Sparkles"
  },
  {
    id: "r2",
    title: "Award Finalist",
    description: "Proudly recognized as a UK Hair & Beauty Awards 2022 Finalist for exceptional standards and nail creativity.",
    iconName: "Award"
  },
  {
    id: "r3",
    title: "Creative Nail Art",
    description: "Whether it is delicate hand-painted fine lines, modern abstracts, or chrome french, Georgia transforms your vision into wearable art.",
    iconName: "Palette"
  },
  {
    id: "r4",
    title: "Long Lasting Results",
    description: "Meticulous nail plate prep and application techniques ensure lifting-free results that keep looking perfect for 4+ weeks.",
    iconName: "FlameKindling"
  },
  {
    id: "r5",
    title: "Premium Beauty Treatments",
    description: "From luxury Swedish massages to brow laminations & custom facials, every appointment is a boutique, bespoke wellness ritual.",
    iconName: "Heart"
  },
  {
    id: "r6",
    title: "Professional Hygiene Standards",
    description: "Strict clinical-grade sanitization of all stainless metal tools and workspace between every luxury guest booking.",
    iconName: "ShieldCheck"
  },
  {
    id: "r7",
    title: "Friendly Personal Service",
    description: "Enjoy a warm, relaxing, one-on-one consultation with Georgia where you are never rushed and always listented to.",
    iconName: "Users"
  },
  {
    id: "r8",
    title: "Flexible Appointment Scheduling",
    description: "Fitting beauty into busy Norfolk lifestyles with simple booking requests, responsive messaging and adaptable times.",
    iconName: "CalendarRange"
  },
  {
    id: "r9",
    title: "Relaxing Environment",
    description: "A beautifully appointed, clean, quiet and private space away from typical chaotic high-street salon noises.",
    iconName: "Smile"
  },
  {
    id: "r10",
    title: "5-Star Client Satisfaction",
    description: "Underpinned by an outstanding 4.9-star average from over 76+ verified client reviews on social directories.",
    iconName: "ThumpsUp"
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "t1",
    name: "Thea Kerrison",
    review: "Georgia always makes my nail dreams come true. Whether it's detailed nail art or a classic French polish, she absolutely nails the brief every time.",
    rating: 5,
    date: "June 2026",
    avatar: "T"
  },
  {
    id: "t2",
    name: "Tamzin Walker",
    review: "I've been a client for years and would never go anywhere else. My BIAB nails always receive compliments.",
    rating: 5,
    date: "May 2026",
    avatar: "T"
  },
  {
    id: "t3",
    name: "Lara Sorrentino",
    review: "Georgia has incredible attention to detail. The salon is clean, welcoming and the results are always beautiful.",
    rating: 5,
    date: "June 2026",
    avatar: "L"
  },
  {
    id: "t4",
    name: "Leah Caddy",
    review: "My nails have never been stronger. Georgia executes every design perfectly.",
    rating: 5,
    date: "April 2026",
    avatar: "L"
  },
  {
    id: "t5",
    name: "Philline Vicente",
    review: "Recently started BIAB and my nails last so well every time.",
    rating: 5,
    date: "May 2026",
    avatar: "P"
  },
  {
    id: "t6",
    name: "Megan Morphew",
    review: "Every appointment is relaxing and the results are flawless.",
    rating: 5,
    date: "March 2026",
    avatar: "M"
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "port1",
    title: "BIAB French Finish with Fine Chrome",
    category: "BIAB Nails",
    imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
    description: "Elegant builder gel base layered with minimalist signature white arches and gentle champagne gold chrome overlay."
  },
  {
    id: "port2",
    title: "Delicate Autumnal Forest Nail Art",
    category: "Nail Art",
    imageUrl: "https://images.unsplash.com/photo-1632345031435-8797b2d58045?q=80&w=600&auto=format&fit=crop",
    description: "Expertly hand-painted micro leaf motifs and gold leaf flakes on a sheer lavender pink core."
  },
  {
    id: "port3",
    title: "Milky White Builder Gel Restructuring",
    category: "Builder Gel",
    imageUrl: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=600&auto=format&fit=crop",
    description: "Highly requested BIAB formula structured to re-balance nail curves and extend natural durability."
  },
  {
    id: "port4",
    title: "Lash Lift & Signature Tint Lift",
    category: "Lashes",
    imageUrl: "https://images.unsplash.com/photo-1583001809224-119390eaec18?q=80&w=600&auto=format&fit=crop",
    description: "Perfect upward sweep lift paired with blue-black rich pigment tinting. Low maintenance, highly visible."
  },
  {
    id: "port5",
    title: "Sculpted Fluffy Brow Lamination",
    category: "Brow Lamination Result",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
    description: "Feathery, symmetrical lamination designed to maximize brow thickness and frames the eyes gracefully."
  },
  {
    id: "port6",
    title: "Bespoke Hand-Painted Nail Art",
    category: "Custom Nail Design",
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
    description: "Elegant personalized custom detailed art designs to complement your personal style beautifully."
  },
  {
    id: "port7",
    title: "Chic Salon Consultation Room",
    category: "Salon Interior",
    imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop",
    description: "The pristine treatment station at Millers Lane. Clean, modern, comfortable, with natural lighting."
  },
  {
    id: "port8",
    title: "Soft Velvet Apricot Gel Nails",
    category: "Gel Nails",
    imageUrl: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=600&auto=format&fit=crop",
    description: "A gorgeous glossy overlay of custom mixed peach apricot gels with meticulous cuticle hydration."
  },
  {
    id: "port9",
    title: "Premium Acrylic Sculpted Extensions",
    category: "Acrylic Nails",
    imageUrl: "https://images.unsplash.com/photo-1632345031435-8797b2d58045?q=80&w=600&auto=format&fit=crop",
    description: "Sculpted full set with glass extensions and micro glitter gradients for maximum showstopping length."
  }
];

export const SALON_INFO = {
  name: "Glamified Beauty & Massage",
  owner: "Georgia",
  locationName: "Norwich, United Kingdom",
  address: "10 Millers Lane, Norwich, NR3 3LU, United Kingdom",
  phone: "+44 7940 451627",
  whatsapp: "447940451627", // Int format for deep-link
  instagramUrl: "https://www.instagram.com/glamifiedbeautyandmassage",
  facebookUrl: "https://www.facebook.com/GlamifiedBeautyandMassage",
  rating: "4.9",
  reviewsCount: "76+",
  stats: {
    experience: "8+ Years",
    happiness: "99%",
    treatmentsCount: "4,000+"
  }
};

export const OPENING_HOURS = [
  { day: "Monday", hours: "Closed" },
  { day: "Tuesday", hours: "09:00 - 18:00" },
  { day: "Wednesday", hours: "09:00 - 18:00" },
  { day: "Thursday", hours: "09:00 - 20:00 (Late Night)" },
  { day: "Friday", hours: "09:00 - 18:00" },
  { day: "Saturday", hours: "09:00 - 16:00" },
  { day: "Sunday", hours: "Closed" }
];
