/** What a project is for. Drives the filter chips and the board's Type column. */
export type ProjectGroup = "brand" | "business" | "system" | "store" | "university"

export const projectGroups: { id: ProjectGroup; label: string; short: string }[] = [
  { id: "business", label: "Businesses", short: "Business" },
  { id: "brand", label: "Personal brands", short: "Brand" },
  { id: "system", label: "Systems & CRMs", short: "System" },
  { id: "store", label: "E-commerce", short: "Store" },
  { id: "university", label: "University", short: "Uni" },
]

// Project type definition
export interface Project {
  id: string
  title: string
  description: string
  image: string
  /** Real technologies (with logos) plus a few short highlights. */
  tags: string[]
  github: string
  demo: string
  category: "professional" | "academic" | "personal"
  group: ProjectGroup
  date?: string
  institution?: string
  hideButtons?: boolean
  featured?: boolean
  /** Departures-board row: short client name, project type, and region when known. */
  board?: { client: string; kind: string; region?: string }
}

const shot = (slug: string) => `/projects/live/${slug}.png`

// Order within a group matters: the board shows the first rows, the stack shows all of them.
// Groups always come in projectGroups order (businesses, personal brands, then the rest).
const projectList: Project[] = [
  {
    id: "system-healing-mindz",
    group: "system",
    board: { client: "Healing Mindz", kind: "Clinic system", region: "US" },
    title: "Healing Mindz - Clinic Operations System",
    description:
      "A staff-only system that runs a psychiatry clinic end to end: intake, booking, insurance checks, co-pay collection, SOAP notes with ICD-10/CPT coding, claims and payroll. Every role (front desk, reception, clinician, billing, admin, supplies) gets its own dashboard, with team chat and a full audit log.",
    image: shot("system-healing-mindz"),
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Stripe", "Role dashboards", "Insurance & claims", "Realtime team chat", "Audit log"],
    github: "#",
    demo: "https://system-healing-mindz.vercel.app/",
    category: "professional",
    featured: true,
  },
  {
    id: "reflections-with-rubina",
    group: "brand",
    board: { client: "Rubina", kind: "Therapy booking", region: "US" },
    title: "Reflections with Rubina - US based Therapy booking system",
    description:
      "Developed a comprehensive therapy booking system for a US-based therapist, featuring a live and CRUD dashboard for appointment management, secure payments (Authorize.net on the original site, Stripe on the new one), a user-friendly design, Supabase for database management, and automated email notifications.",
    image: shot("reflections-with-rubina"),
    tags: ["Next.js", "React", "Supabase", "Stripe", "Authorize.net", "Resend", "Booking wizard", "Intake forms", "E-book sales", "Therapist dashboard"],
    github: "#",
    demo: "https://www.reflectionswithrubina.com/",
    category: "professional",
    date: "2024",
    featured: true,
  },
  {
    id: "spaholics",
    group: "business",
    board: { client: "Spaholics", kind: "Spa booking", region: "UAE" },
    title: "Spaholics - At-Home Spa Booking, Dubai",
    description:
      "A boutique at-home spa brand in Dubai. Visitors pick a massage ritual by how they feel, book a therapist to their door, and can subscribe monthly. Built with a 3D, animation-heavy front end and real payments.",
    image: shot("spaholics"),
    tags: ["Next.js", "Supabase", "Stripe", "Resend", "GSAP", "Three.js", "Framer Motion", "Online booking", "Subscriptions"],
    github: "#",
    demo: "https://www.spaholicsuae.com/",
    category: "professional",
    featured: true,
  },
  {
    id: "prexella",
    group: "system",
    board: { client: "Prexella", kind: "Practice SaaS", region: "US" },
    title: "Prexella - Practice Management Software",
    description:
      "White-label practice management software for therapists and clinics: online booking, e-signed intake, payments, reminders, superbills and a patient portal, all on one screen under the clinic's own brand.",
    image: shot("prexella"),
    tags: ["Next.js", "Online booking", "E-signed intake", "Superbills", "Patient portal"],
    github: "#",
    demo: "https://www.prexella.com/",
    category: "professional",
    featured: true,
  },
  {
    id: "triadic-marketing",
    group: "business",
    board: { client: "Triadic Media", kind: "Agency site", region: "Pakistan" },
    title: "Triadic Marketing - Digital Marketing Agency",
    description:
      "Website for Triadic Media, a full-service, ROI-focused digital marketing agency: services, AI solutions, podcast, portfolio and team, with smooth 3D and scroll animation. Also built its New Zealand site (nz.triadicmarketing.com) with plans, pricing and a lead form.",
    image: shot("triadic-marketing"),
    tags: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js", "Framer Motion", "Resend", "Supabase", "NZ regional site"],
    github: "#",
    demo: "https://triadicmarketing.com/",
    category: "professional",
    date: "2023 - Present",
    featured: true,
  },
  {
    id: "cerebrix",
    group: "business",
    board: { client: "Cerebrix", kind: "Tech agency", region: "Pakistan" },
    title: "Cerebrix - AI Tech Services",
    description:
      "Website for an AI-powered tech services agency: SEO, web and mobile development, AI chatbots, content and ad campaigns, shown with 3D and scroll animation.",
    image: shot("cerebrix"),
    tags: ["Next.js", "GSAP", "Three.js", "Framer Motion"],
    github: "#",
    demo: "https://www.cerebrix.tech/",
    category: "professional",
    featured: true,
  },
  {
    id: "ocia",
    group: "store",
    board: { client: "OCIA", kind: "Watch store", region: "Pakistan" },
    title: "OCIA - 3D Watch Storefront",
    description:
      "A storefront for OCIA, a watch brand designed in Islamabad. A procedural 3D watch built in Three.js leads the page, with collections for her and him and a cart drawer. Runs on mock data and is ready to plug into the Shopify Storefront API.",
    image: shot("ocia"),
    tags: ["Next.js", "Three.js", "Motion", "Shopify", "Procedural 3D product", "Cart drawer"],
    github: "#",
    demo: "https://ocia-web.vercel.app/",
    category: "professional",
    featured: true,
  },
  {
    id: "melon-by-anam",
    group: "store",
    board: { client: "Melon by Anam", kind: "Fashion store", region: "Pakistan" },
    title: "Melon by Anam - Women's Fashion Store",
    description:
      "A live Shopify store for Melon by Anam, a Pakistani women's fashion label. Shoppers browse eastern and western collections (lawn, chikankari, block print, embroidered 3-piece suits, western wear and accessories), with hot-selling picks, sale pricing with a countdown banner, and checkout in PKR.",
    image: shot("melon-by-anam"),
    tags: ["Shopify", "Collections & catalog", "Sale countdown", "PKR checkout", "Newsletter sign-up"],
    github: "#",
    demo: "https://melonbyanam.com/",
    category: "professional",
  },
  {
    id: "juve-app",
    group: "system",
    board: { client: "Juve", kind: "Salon system", region: "Pakistan" },
    title: "Juve - Clinic & Salon Management App",
    description:
      "Management app for an aesthetic clinic and salon. Reception checks clients in, runs services and takes payment; managers handle staff, stock and the price list; the owner sees revenue and retention. Each workspace is locked behind its own PIN.",
    image: shot("juve-app"),
    tags: ["Next.js", "Supabase", "Tailwind CSS", "PIN-locked roles", "Stock & price list", "Owner overview"],
    github: "#",
    demo: "https://juve-ruby.vercel.app/",
    category: "professional",
  },
  {
    id: "aswb-examready",
    group: "brand",
    board: { client: "Exam Ready", kind: "Exam prep", region: "US" },
    title: "Social Work Exam Ready - ASWB Exam Prep",
    description:
      "LMSW and LCSW exam prep by Rubina K Singh, LCSW, built for the new ASWB blueprint: live Zoom classes, a workbook, a free readiness test, and booking straight into Stripe Checkout, with an admin dashboard behind it.",
    image: shot("aswb-examready"),
    tags: ["Next.js", "Supabase", "Stripe", "Resend", "Free readiness test", "Admin dashboard"],
    github: "#",
    demo: "https://socialworkexamready.com/",
    category: "professional",
  },
  {
    id: "the-airports-transfer",
    group: "business",
    board: { client: "Airports Transfer", kind: "Cab booking", region: "UK" },
    title: "The Airports Transfer Limited - UK Based CAB booking system",
    description:
      "Built a robust UK-based cab booking system for point-to-point and airport transfers. Features include a detailed booking flow, real-time journey route fare estimator, miles calculator, secure Stripe payment integration, advanced branding, and a comprehensive database.",
    image: shot("the-airports-transfer"),
    tags: ["Next.js", "React", "Supabase", "Stripe", "Resend", "Booking flow", "Fare estimator"],
    github: "#",
    demo: "https://www.theairportstransfer.co.uk/",
    category: "professional",
    date: "2023 - Present",
    featured: true,
  },
  {
    id: "savvy-perfumes",
    group: "store",
    board: { client: "Savvy Perfumes", kind: "Perfume store", region: "UAE" },
    title: "Savvy Perfumes - UAE based Ecommerce Store",
    description:
      "Crafted a minimal and luxurious e-commerce store for a UAE-based perfume brand. Unique features include GPT-generated product images, a comprehensive dashboard, advanced tracking system, automated email notifications, and seamless integration with Supabase for data management.",
    image: shot("savvy-perfumes"),
    tags: ["Next.js", "React", "Supabase", "Order tracking", "Admin dashboard", "AI product images"],
    github: "#",
    demo: "https://www.savvyintl.ae/",
    category: "professional",
    date: "2024",
    featured: true,
  },
  {
    id: "clad-creative",
    group: "business",
    board: { client: "CladCreative", kind: "Agency site", region: "Ireland" },
    title: "CladCreative - Video & Design Studio",
    description:
      "Website for CladCreative, a video editing and design studio in Ireland. A dark theme with orange accents, 3D and scroll animation, and pages for services, video production and packages.",
    image: shot("clad-creative"),
    tags: ["Next.js", "React", "Three.js", "GSAP", "Framer Motion", "Tailwind CSS"],
    github: "#",
    demo: "https://www.cladcreative.com/",
    category: "professional",
    date: "2024",
    featured: true,
  },
  {
    id: "shahana",
    group: "business",
    board: { client: "Shahana", kind: "Wedding studio", region: "Pakistan" },
    title: "Shahana - Wedding Photography & Film",
    description:
      "Editorial site for a wedding photography and film house in Lahore, Islamabad and Rawalpindi. Selected weddings, films, the process, and an enquiry form that saves leads to Supabase behind a protected leads page.",
    image: shot("shahana"),
    tags: ["Next.js", "Supabase", "Tailwind CSS", "Lead capture", "Protected leads page"],
    github: "#",
    demo: "https://www.shahanafilms.com/",
    category: "professional",
  },
  {
    id: "saleha-khan",
    group: "brand",
    board: { client: "Saleha Khan", kind: "Healer booking", region: "UAE" },
    title: "Saleha Khan - Healer & Therapist",
    description:
      "Developed a session booking website for healer and therapist Saleha Khan, featuring an integrated payment system and an admin dashboard for managing appointments. The site provides a serene, user-friendly interface that reflects her healing practice.",
    image: shot("saleha-khan"),
    tags: ["Next.js", "Supabase", "PayPal", "Resend", "GSAP", "Session booking", "Admin dashboard"],
    github: "#",
    demo: "https://www.salehakhanhealer.com/",
    category: "professional",
    date: "2023 - Present",
    featured: true,
  },
  {
    id: "kingsmen-portfolio",
    group: "brand",
    board: { client: "Kingsmen", kind: "Portfolio", region: "UAE" },
    title: "Anees Kingsmen Portfolio",
    description:
      "Designed and developed a sleek, luxury-themed portfolio website for Anees Antapur, the CEO of Kingsmen Real Estate, one of the most successful real estate companies in UAE. The site features elegant animations, responsive design, and a sophisticated black and gold color scheme that reflects the premium brand identity.",
    image: shot("kingsmen-portfolio"),
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Luxury branding"],
    github: "#",
    demo: "https://aneeskingsmen.com/",
    category: "professional",
    featured: true,
  },
  {
    id: "heart2heart",
    group: "brand",
    board: { client: "Heart2Heart", kind: "Courses", region: "UAE" },
    title: "Heart2Heart - Syed Ali Haider Courses",
    description:
      "Online learning for relationship coach Syed Ali Haider. Visitors explore, buy and stream his self-paced courses, with sign-in, Stripe payments and access control per course. A second site sells his live Heart 2 Heart masterclass and Soul Mapping sessions.",
    image: shot("h2h-courses"),
    tags: ["Next.js", "Firebase", "Supabase", "Stripe", "Resend", "GSAP", "Course access control", "Masterclass booking"],
    github: "#",
    demo: "https://h2hcourses.com/",
    category: "professional",
    date: "2023",
    featured: true,
  },
  {
    id: "courses-rwr",
    group: "system",
    board: { client: "Quiet the Storm", kind: "Course platform", region: "US" },
    title: "Quiet the Storm - Paid Video Course",
    description:
      "A self-guided course by Rubina K. Singh, LCSW: 6 modules, 18 story-led video lessons and a 62-page workbook for one $57 payment. Includes accounts, checkout, progress and a PDF workbook.",
    image: shot("courses-rwr"),
    tags: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "Resend", "Accounts & progress", "PDF workbook"],
    github: "#",
    demo: "https://coursesrwr.vercel.app/",
    category: "professional",
  },
  {
    id: "healing-mindz",
    group: "business",
    board: { client: "Healing Mindz", kind: "Clinic site", region: "US" },
    title: "Healing Mindz - Psychiatry & TMS Clinic",
    description:
      "Website for a board-certified psychiatry and TMS clinic in Rockland and Orange County, New York: services, TMS, the team, a blog and session booking.",
    image: shot("healing-mindz"),
    tags: ["Next.js", "Supabase", "Motion", "Session booking", "Local SEO"],
    github: "#",
    demo: "https://www.healingmindzbydrsingh.com/",
    category: "professional",
  },
  {
    id: "baba-fareed-suitings",
    group: "store",
    board: { client: "Baba Fareed", kind: "Suit store", region: "Pakistan" },
    title: "Baba Fareed Suitings - Ecommerce Store",
    description:
      "Developed a sophisticated e-commerce store for a suitings brand, featuring a user-friendly interface, comprehensive mail notification system, an intuitive dashboard for order management, and a robust order tracking system with integrated database.",
    image: shot("baba-fareed-suitings"),
    tags: ["Next.js", "React", "Supabase", "Resend", "Tailwind CSS", "Order tracking", "Admin dashboard"],
    github: "#",
    demo: "https://v0-baba-fareed-e-commerce.vercel.app/",
    category: "professional",
    date: "2023 - Present",
    featured: true,
  },
  {
    id: "rental-management-system",
    group: "system",
    board: { client: "Rental Mgmt", kind: "Property system", region: "Pakistan" },
    title: "Rental Management - Property & Tenant System",
    description:
      "An office system for managing rental properties: owners, tenants, rent collection, agreements and tax deductions, with charts on the dashboard. Managers verify entries and add staff.",
    image: shot("rental-management-system"),
    tags: ["Next.js", "React", "Supabase", "Rent collection", "Agreements", "Tax deductions"],
    github: "#",
    demo: "https://rental-management-system-rose.vercel.app/",
    category: "professional",
  },
  {
    id: "juve-website",
    group: "business",
    board: { client: "Juve", kind: "Clinic & salon", region: "Pakistan" },
    title: "Juve - Aesthetic Clinic, Salon & Spa",
    description:
      "Website for an aesthetics clinic and a salon and spa under one roof in DHA Phase II, Islamabad: treatments, the salon menu, a price list and booking on WhatsApp.",
    image: shot("juve-website"),
    tags: ["Next.js", "Motion", "Tailwind CSS", "WhatsApp booking", "Price list"],
    github: "#",
    demo: "https://www.juvepk.com/",
    category: "professional",
  },
  {
    id: "triadic-os",
    group: "system",
    board: { client: "Triadic OS", kind: "Agency OS", region: "Pakistan" },
    title: "Triadic OS - Agency Operating System",
    description:
      "The internal operating system for Triadic Marketing. Each team member, from founder to video editor, signs in to their own role-based workspace.",
    image: shot("triadic-os"),
    tags: ["Next.js", "Role-based sign-in", "Internal tool"],
    github: "#",
    demo: "https://os.triadicmarketing.com/",
    category: "professional",
  },
  {
    id: "mydoctor-online",
    group: "business",
    board: { client: "MyDoctor", kind: "Telehealth", region: "UAE" },
    title: "MyDoctor Online - Online Gynecology, UAE",
    description:
      "Online gynecology consultations for women in Dubai and the UAE: services, the care team, how it works, patient sign-up and booking.",
    image: shot("mydoctor-online"),
    tags: ["Next.js", "Supabase", "Framer Motion", "Patient accounts", "Consultation booking"],
    github: "#",
    demo: "https://www.mydoctoronline.ae/",
    category: "professional",
  },
  {
    id: "counselor-booking",
    group: "system",
    board: { client: "Dominican Univ.", kind: "Booking system", region: "US" },
    title: "Counselor Booking - Dominican University NY",
    description:
      "A four-step booking form for students to see the Mental Health and Addictions Counselor at Dominican University New York, with a password-protected dashboard and calendar for the counselor.",
    image: shot("counselor-booking"),
    tags: ["Next.js", "Supabase", "Multi-step form", "Counselor dashboard"],
    github: "#",
    demo: "https://v0-professor-booking-form.vercel.app/",
    category: "professional",
  },
  {
    id: "teskha",
    group: "business",
    board: { client: "Teskha", kind: "VR & marketing", region: "UAE" },
    title: "Teskha - VR/AR & Digital Marketing",
    description:
      "Website for an agency that pairs digital marketing with VR and AR: virtual training, tours, assistants and simulations, by industry.",
    image: shot("teskha"),
    tags: ["Next.js", "GSAP", "Three.js", "Framer Motion"],
    github: "#",
    demo: "https://v0-teskha-marketing-website.vercel.app/",
    category: "professional",
  },
  {
    id: "savvy-petrochem",
    group: "business",
    board: { client: "Savvy Petrochem", kind: "Supplier site", region: "UAE" },
    title: "Savvy Petrochem - Petrochemical Supplier",
    description:
      "Website for a Dubai petrochemical supplier: bitumen, urea, naphtha, sulphur and base oils, with compliance, safety, use cases and an inquiry form.",
    image: shot("savvy-petrochem"),
    tags: ["Next.js", "GSAP", "Framer Motion", "Inquiry form"],
    github: "#",
    demo: "https://v0-savvy-petrochem-website.vercel.app/",
    category: "professional",
  },
  {
    id: "the-big-hustler",
    group: "business",
    board: { client: "Big Hustler", kind: "Magazine", region: "UAE" },
    title: "The Big Hustler Website Page - Dubai Based Magazine",
    description:
      "Designed and developed a premium and elite website page for a Dubai-based magazine, 'The Big Hustler'. The site features a sophisticated theme, high-quality content presentation, and exclusive features tailored for a discerning audience.",
    image: shot("the-big-hustler"),
    tags: ["Next.js", "React", "GSAP", "Framer Motion"],
    github: "#",
    demo: "https://thebighustler.vercel.app/",
    category: "professional",
    date: "2024",
    featured: true,
  },
  {
    id: "meadows-crm",
    group: "system",
    board: { client: "Meadows", kind: "Rehab CRM", region: "Pakistan" },
    title: "Meadows Recovery Centre - CRM",
    description:
      "A front-end CRM demo for a recovery centre with admin, doctor and staff logins: billing, expenses, inventory and low-stock alerts.",
    image: shot("meadows-crm"),
    tags: ["Next.js", "Role logins", "Billing & expenses", "Low-stock alerts"],
    github: "#",
    demo: "https://v0-meadows-rehab-landing-page.vercel.app/",
    category: "professional",
  },
  {
    id: "pharmasys",
    group: "system",
    board: { client: "PharmaSys", kind: "Pharmacy system", region: "Pakistan" },
    title: "PharmaSys - Pharmacy Management",
    description:
      "A pharmacy management dashboard: medicines and inventory, sales, customers and suppliers.",
    image: shot("pharmasys"),
    tags: ["Next.js", "Supabase", "Inventory", "Sales"],
    github: "#",
    demo: "https://v0-pharmacy-management-frontend.vercel.app/",
    category: "professional",
  },
  {
    id: "dental-ai",
    group: "business",
    board: { client: "DentalAI", kind: "Health tech", region: "Pakistan" },
    title: "DentalAI - AI Dental Diagnostics",
    description:
      "Website for an AI dental diagnostics product that reads dental images to spot caries, gingivitis, calculus and ulcers, with a diagnostic suite overview and PDF reports.",
    image: shot("dental-ai"),
    tags: ["Next.js", "Supabase", "GSAP", "PDF reports"],
    github: "#",
    demo: "https://v0-ai-dental-diagnostic-website.vercel.app/",
    category: "professional",
  },
  {
    id: "naheed-mushhdi",
    group: "brand",
    board: { client: "Naheed Mushhdi", kind: "Therapist site", region: "Pakistan" },
    title: "Naheed Mushhdi - Humanistic Psychologist",
    description:
      "Personal site for a humanistic psychologist: therapy services, rehabilitation and OPD, her approach, client stories and session booking.",
    image: shot("naheed-mushhdi"),
    tags: ["Next.js", "Framer Motion", "Session booking"],
    github: "#",
    demo: "https://www.naheedmushhdi.com/",
    category: "professional",
  },
  {
    id: "celestial-hub",
    group: "business",
    board: { client: "Celestial Hub", kind: "Visa services", region: "Bahrain" },
    title: "Celestial Hub - Travel & Visa Services",
    description:
      "Landing page for a travel and visa consultancy: student, work and visit visas, destination countries, success stories and a free consultation form.",
    image: shot("celestial-hub"),
    tags: ["Next.js", "Framer Motion", "Consultation form"],
    github: "#",
    demo: "https://v0-celestial-hub-landing-page.vercel.app/",
    category: "professional",
  },
  {
    id: "etisalat-home-internet",
    group: "business",
    board: { client: "Etisalat Partner", kind: "Internet plans", region: "UAE" },
    title: "Etisalat Home Internet - Authorized Partner",
    description:
      "Landing page for an Etisalat authorized partner in the UAE: home internet and 5G plans by area, plan comparison and a sign-up form that saves leads.",
    image: shot("etisalat-home-internet"),
    tags: ["Next.js", "Supabase", "Three.js", "Plan comparison", "Lead form"],
    github: "#",
    demo: "https://v0-etisalat-landing-page.vercel.app/",
    category: "professional",
  },
  {
    id: "du-home-internet",
    group: "business",
    board: { client: "Du Partner", kind: "Internet plans", region: "UAE" },
    title: "Du Home Internet - Authorized Partner",
    description:
      "Landing page for a Du authorized partner in the UAE: 5G wireless and fibre plans for each coverage area, plan comparison and a sign-up form that saves leads.",
    image: shot("du-home-internet"),
    tags: ["Next.js", "Supabase", "Three.js", "Plan comparison", "Lead form"],
    github: "#",
    demo: "https://v0-simple-landing-page-one-omega.vercel.app/",
    category: "professional",
  },
  {
    id: "house-of-saloon",
    group: "system",
    board: { client: "House of Saloon", kind: "Salon site", region: "Pakistan" },
    title: "House of Saloon - Salon Website UI",
    description:
      "Website UI for a salon with separate Gentleman and Lady service menus, branches across Islamabad, the team and reviews.",
    image: shot("house-of-saloon"),
    tags: ["Next.js", "Tailwind CSS", "Service menus", "Branch list"],
    github: "#",
    demo: "https://v0-house-of-saloon-ui.vercel.app/",
    category: "professional",
  },
  {
    id: "zaibayi",
    group: "store",
    board: { client: "Zaibayi", kind: "Clothing store", region: "Pakistan" },
    title: "Zaibayi - Women's Clothing Store",
    description:
      "Shopify store for Zaibayi, a Pakistani women's clothing brand by Farah Qureshi: bridal, formal, semi-formal, casual and kids collections, product pages, cart and checkout.",
    image: shot("zaibayi"),
    tags: ["Shopify", "Liquid", "Collections", "Cart & checkout"],
    github: "#",
    demo: "https://zaibayi.com/",
    category: "professional",
  },
  {
    id: "safa-foods",
    group: "store",
    board: { client: "Safa Foods", kind: "Food store", region: "Pakistan" },
    title: "Safa Foods - Organic Food Store",
    description:
      "Online store for organic food products: product catalogue, cart, sustainability story and customer reviews.",
    image: shot("safa-foods"),
    tags: ["Next.js", "Framer Motion", "Product catalogue", "Cart"],
    github: "#",
    demo: "https://v0-safa-foods-ecommerce.vercel.app/",
    category: "professional",
  },
  {
    id: "anime-streaming",
    group: "university",
    title: "OtakuStream - Anime Streaming App",
    description:
      "Developed a feature-rich anime streaming application that allows users to browse, search, and watch their favorite anime series. Implemented user authentication, favorites list, and watch history tracking with a clean, intuitive interface designed for anime enthusiasts.",
    image: "/anime-streaming-app.png",
    tags: ["React Native", "Firebase", "API Integration", "Mobile Development", "UI/UX Design"],
    github: "#",
    demo: "#",
    category: "academic",
    date: "Feb 2024 - Apr 2024",
    institution: "Bahria University",
    hideButtons: true,
  },
  {
    id: "fake-news-detector",
    group: "university",
    title: "Vericheck Fake News Detector",
    description:
      "Developed an AI-powered platform that analyzes news articles, social media posts, and other content to detect misinformation in real-time. Using advanced NLP models and machine learning algorithms, VeriCheck separates fact from fiction with high accuracy, helping users verify the credibility of online information.",
    image: shot("fake-news-detector"),
    tags: ["Python", "NLP", "Machine Learning", "React", "Next.js", "AI"],
    github: "#",
    demo: "https://v0-veri-check-website-design.vercel.app/",
    category: "academic",
    date: "Nov 2024 - Jan 2025",
    institution: "Bahria University",
    hideButtons: false,
  },
  {
    id: "srs-document",
    group: "university",
    title: "SRS Document on Google Chrome",
    description:
      "Developed a comprehensive Software Requirements Specification (SRS) document for Google Chrome enhancements. Covered aspects like user classes, product functions, external interfaces, and nonfunctional requirements. Enhanced skills in requirement analysis and documentation.",
    image: "/srs-document-abstract.png",
    tags: ["Requirements Analysis", "UML", "Data-flow Diagrams", "Activity Diagrams", "ERD"],
    github: "#",
    demo: "#",
    category: "academic",
    date: "May 2024 - Jun 2024",
    institution: "Bahria University",
    hideButtons: true,
  },
  {
    id: "vulnerability-assessment",
    group: "university",
    title: "Nessus Vulnerability Assessment",
    description:
      "Utilized the Nessus Vulnerability Scanner to assess security vulnerabilities on our university's website and Yahoo. Analyzed scan results, prioritized critical issues, and provided actionable recommendations to enhance website security.",
    image: "/cyber-threat-overview.png",
    tags: ["Cybersecurity", "Vulnerability Assessment", "Security Analysis", "Nessus"],
    github: "#",
    demo: "#",
    category: "academic",
    date: "Apr 2024 - May 2024",
    institution: "Bahria University",
    hideButtons: true,
  },
  {
    id: "image-gallery",
    group: "university",
    title: "CodeAlpha Image Gallery",
    description:
      "A responsive image gallery built with HTML, CSS, and JavaScript. It features a seamless design that adjusts across all devices, allowing users to zoom in on images for detailed viewing. The gallery includes smooth transitions and a user-friendly interface.",
    image: "/image-gallery-project.png",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    github: "https://github.com/Dark-Clover/CodeAlpha_Image_Gallery",
    demo: "#",
    category: "personal",
    hideButtons: true,
  },
  {
    id: "music-player",
    group: "university",
    title: "Music Player",
    description:
      "Personal Portfolio and Music Player project that includes a simple music player. The portfolio showcases personal information, skills, projects, and contact details, while the integrated music player allows visitors to enjoy music while browsing.",
    image: "/music-player-project.png",
    tags: ["JavaScript", "HTML", "CSS", "Audio API"],
    github: "https://github.com/Dark-Clover/Music-Player",
    demo: "#",
    category: "personal",
    hideButtons: true,
  },
]

const groupRank = Object.fromEntries(projectGroups.map((g, i) => [g.id, i])) as Record<ProjectGroup, number>

/** Hand-picked running order inside a group; anything not listed follows in list order. */
const lead: Partial<Record<ProjectGroup, string[]>> = {
  business: [
    "triadic-marketing",
    "cerebrix",
    "clad-creative",
    "teskha",
    "juve-website",
    "the-big-hustler",
    "shahana",
    "spaholics",
    "healing-mindz",
    "mydoctor-online",
  ],
  brand: ["reflections-with-rubina", "aswb-examready", "naheed-mushhdi"],
}
const leadRank = (p: Project) => {
  const i = lead[p.group]?.indexOf(p.id) ?? -1
  return i < 0 ? 999 : i
}

export const projects: Project[] = [...projectList].sort(
  (a, b) => groupRank[a.group] - groupRank[b.group] || leadRank(a) - leadRank(b),
)

/**
 * The "All" grid, strongest work first. Listed ids lead in this order; every other
 * project follows in group order, so university work always ends the grid.
 */
const showcaseLead = [
  "triadic-marketing",
  "cerebrix",
  "system-healing-mindz",
  "the-airports-transfer",
  "prexella",
  "clad-creative",
  "reflections-with-rubina",
  "spaholics",
  "ocia",
  "savvy-perfumes",
  "baba-fareed-suitings",
  "teskha",
  "shahana",
  "aswb-examready",
  "naheed-mushhdi",
  "saleha-khan",
  "kingsmen-portfolio",
  "heart2heart",
  "the-big-hustler",
]
export const showcase: Project[] = [
  ...showcaseLead.map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => !!p),
  ...projects.filter((p) => !showcaseLead.includes(p.id)),
]
