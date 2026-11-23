export const site = {
  name: 'SparkPro Electrical Services',
  shortName: 'SparkPro',
  tagline: 'Reliable electrical services for your home & business.',
  description:
    'A concept project prototype for a Manchester-based electrical services business, built by TechPock for portfolio and development purposes.',
  location: 'Manchester, United Kingdom',
  email: 'hello@sparkpro-electric.example',
  phone: '0161 000 0000',
  hours: [
    { day: 'Monday – Friday', time: '8:00 am – 6:00 pm' },
    { day: 'Saturday', time: '9:00 am – 4:00 pm' },
    { day: 'Sunday', time: 'Emergency enquiries only' },
  ],
  disclosure:
    'SparkPro Electrical Services is a Concept Project Prototype developed by TechPock for portfolio and development purposes. It does not represent an operating business. All contact details, testimonials and figures on this website are illustrative.',
  // SparkPro is a concept prototype, so it has no real social profiles. These
  // entries are labels only — deliberately no `href`, so the site never links
  // out to a company page that does not exist. Add a real, approved URL in
  // Phase 2 if the project lead supplies one.
  socials: [
    { label: 'Facebook', icon: 'facebook' },
    { label: 'Instagram', icon: 'instagram' },
    { label: 'LinkedIn', icon: 'linkedin' },
  ],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

export const trustHighlights = [
  {
    icon: 'shield',
    title: 'Safety-first approach',
    text: 'Every job starts with safe isolation and ends with testing before we leave.',
  },
  {
    icon: 'clock',
    title: 'Clear appointment windows',
    text: 'Arrival windows confirmed in advance, with a call if anything changes.',
  },
  {
    icon: 'message',
    title: 'Plain-English advice',
    text: 'What the problem is, what it takes to fix it, and what it costs — explained simply.',
  },
  {
    icon: 'home',
    title: 'Homes & small businesses',
    text: 'Residential and light commercial work across Manchester and nearby areas.',
  },
]

export const whyChooseUs = [
  {
    icon: 'badge',
    title: 'A professional approach',
    text: 'Tidy work, protective coverings and a clear explanation of what is being done and why.',
  },
  {
    icon: 'message',
    title: 'Clear communication',
    text: 'Quotes in writing, honest timelines and updates if anything changes during the job.',
  },
  {
    icon: 'shield',
    title: 'Attention to safety',
    text: 'Correct isolation, tested circuits and properly rated protection — never shortcuts.',
  },
  {
    icon: 'building',
    title: 'Residential & commercial',
    text: 'From a single socket in a flat to planned maintenance for a small business unit.',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Submit an enquiry',
    text: 'Share a few details about the property and the work you have in mind using the contact form.',
    icon: 'send',
  },
  {
    step: '02',
    title: 'Discuss your requirements',
    text: 'We talk through what you need, ask the right questions and arrange a visit if it helps.',
    icon: 'messages',
  },
  {
    step: '03',
    title: 'Receive a quote',
    text: 'You get a written quote that sets out the work, materials and any optional extras.',
    icon: 'file',
  },
  {
    step: '04',
    title: 'Arrange the service',
    text: 'Confirm a date that suits you. We arrive in the agreed window and leave the space clean.',
    icon: 'calendar',
  },
]

export const values = [
  {
    icon: 'shield',
    title: 'Reliability',
    text: 'Turning up when we say we will, finishing what we start and keeping you informed if plans change.',
  },
  {
    icon: 'hardhat',
    title: 'Safety',
    text: 'Safe isolation, correct protection and proper testing on every visit — the parts you never see but always rely on.',
  },
  {
    icon: 'badge',
    title: 'Professionalism',
    text: 'Tidy work areas, respectful conduct in your home and clear written quotes before work begins.',
  },
  {
    icon: 'message',
    title: 'Customer communication',
    text: 'Explaining faults and options in everyday language, so you can make an informed decision.',
  },
]

export const team = [
  {
    name: 'Ayesha Nadeem',
    role: 'Frontend Developer — TechPock',
    image: '/images/team-1.jpg',
    imageAlt: 'Ayesha Nadeem, frontend developer, standing in a workshop in a navy polo shirt',
    bio: 'Built the SparkPro brand assets, design system and every page in this prototype, working from the TechPock concept project brief.',
  },
  {
    name: 'Mubeen Islam',
    role: 'Project Lead & Reviewer — TechPock',
    image: '/images/team-2.jpg',
    imageAlt: 'Mubeen Islam, project lead, holding a voltage tester in a navy polo shirt',
    bio: 'Prepared the concept brief, reviewed the frontend build and manages deployment for approved TechPock projects.',
  },
  {
    name: 'Illustrative Electrician',
    role: 'Lead Electrician — sample profile',
    image: '/images/hero-electrician.jpg',
    imageAlt: 'Illustrative lead electrician in a navy uniform holding test equipment in a kitchen',
    bio: 'Stands in for the kind of experienced electrician the brand is written for: methodical testing and clear customer explanations.',
  },
]

export const testimonials = [
  {
    quote:
      'The electrician talked me through the fault before touching anything and explained the fix in a way I actually understood. Everything was left spotless.',
    name: 'Sample Customer',
    meta: 'Homeowner, Didsbury',
    rating: 5,
  },
  {
    quote:
      'We needed extra sockets through a rented flat between tenancies. Clear quote, tidy work and completed inside the agreed window.',
    name: 'Sample Customer',
    meta: 'Landlord, Salford',
    rating: 5,
  },
  {
    quote:
      'The lighting plan for our café made a huge difference to how the space feels in the evening. Practical suggestions, not an upselling pitch.',
    name: 'Sample Customer',
    meta: 'Small business, Ancoats',
    rating: 5,
  },
]

export const serviceAreas = [
  'Manchester City Centre',
  'Salford',
  'Didsbury',
  'Chorlton',
  'Stockport',
  'Trafford',
  'Oldham',
  'Bury',
]

export const generalFaqs = [
  {
    q: 'How do I get a quote?',
    a: 'Send an enquiry through the contact form or call the illustrative number listed on the contact page. Describe the work as fully as you can and we will follow up with next steps.',
  },
  {
    q: 'Do you work with landlords and property managers?',
    a: 'Yes. Alongside homeowners, the business is written for landlords, property managers and small businesses needing planned or reactive electrical work.',
  },
  {
    q: 'What areas do you cover?',
    a: 'This prototype presents Manchester and surrounding areas such as Salford, Trafford and Stockport as an illustrative service area.',
  },
  {
    q: 'Are appointments given as a time window?',
    a: 'Yes — arrival windows are confirmed in advance with a call if anything changes during the day.',
  },
  {
    q: 'Is this a real business?',
    a: 'No. SparkPro Electrical Services is a Concept Project Prototype developed by TechPock for portfolio and development purposes. All details are illustrative.',
  },
]
