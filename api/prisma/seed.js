import { PrismaClient, Role, ContentStatus, ServiceType, MenuLocation } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const SUPER_ADMIN_NAME = process.env.SUPER_ADMIN_NAME || 'Super Admin';
const SUPER_ADMIN_EMAIL = process.env.SUPER_ADMIN_EMAIL || 'admin@pestcareindia.in';
const SUPER_ADMIN_PASSWORD = process.env.SUPER_ADMIN_PASSWORD || 'ChangeMe123!';

async function seedUsers() {
  const passwordHash = await bcrypt.hash(SUPER_ADMIN_PASSWORD, 10);

  const superAdmin = await prisma.user.upsert({
    where: { email: SUPER_ADMIN_EMAIL },
    update: {},
    create: {
      name: SUPER_ADMIN_NAME,
      email: SUPER_ADMIN_EMAIL,
      password: passwordHash,
      role: Role.SUPER_ADMIN,
    },
  });

  const editor = await prisma.user.upsert({
    where: { email: 'editor@pestcareindia.in' },
    update: {},
    create: {
      name: 'Content Editor',
      email: 'editor@pestcareindia.in',
      password: await bcrypt.hash('Editor123!', 10),
      role: Role.EDITOR,
    },
  });

  const sales = await prisma.user.upsert({
    where: { email: 'sales@pestcareindia.in' },
    update: {},
    create: {
      name: 'Sales Executive',
      email: 'sales@pestcareindia.in',
      password: await bcrypt.hash('Sales123!', 10),
      role: Role.SALES,
    },
  });

  return { superAdmin, editor, sales };
}

async function seedSiteSettings() {
  await prisma.siteSetting.upsert({
    where: { id: 'singleton' },
    update: {
      phonePrimary: '6364469651',
      phoneSecondary: '7676537903',
      whatsappNumber: '916364469651',
    },
    create: {
      id: 'singleton',
      siteName: 'Pest Care India',
      tagline: 'Total Freedom From Pests!',
      logoUrl: '/uploads/logo.png',
      faviconUrl: '/uploads/favicon.png',
      phonePrimary: '6364469651',
      phoneSecondary: '7676537903',
      email: 'ppestcareindia@gmail.com',
      whatsappNumber: '916364469651',
      address: '# 37, Brigade Road, M.G. Road, Bengaluru - 560001',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Brigade%20Road%20Bengaluru&output=embed',
      facebookUrl: 'https://facebook.com/pestcareindia',
      instagramUrl: 'https://instagram.com/pestcareindia',
      linkedinUrl: 'https://linkedin.com/company/pestcareindia',
      businessHours: {
        mondayToSaturday: '9:00 AM - 7:00 PM',
        sunday: 'Emergency service only',
      },
      defaultMetaTitle: 'Pest Care India | Professional Pest Control Services',
      defaultMetaDescription:
        'Pest Care India delivers effective, eco-friendly pest management for homes and businesses across India. Fast & reliable service, guaranteed results.',
    },
  });
}

async function seedMenus() {
  const header = await prisma.menu.upsert({
    where: { location: MenuLocation.HEADER },
    update: {},
    create: { location: MenuLocation.HEADER },
  });
  const footer = await prisma.menu.upsert({
    where: { location: MenuLocation.FOOTER },
    update: {},
    create: { location: MenuLocation.FOOTER },
  });

  const headerItems = [
    { label: 'Home', url: '/', order: 1 },
    { label: 'Pests', url: '/pests', order: 2 },
    { label: 'Residential', url: '/services/residential', order: 3 },
    { label: 'Commercial', url: '/services/commercial', order: 4 },
    { label: 'Locations', url: '/locations', order: 5 },
    { label: 'Blog', url: '/blog', order: 6 },
    { label: 'About Us', url: '/about', order: 7 },
    { label: 'Contact', url: '/contact', order: 8 },
  ];

  for (const item of headerItems) {
    await prisma.menuItem.upsert({
      where: { id: `header-${item.order}` },
      update: {},
      create: { id: `header-${item.order}`, menuId: header.id, ...item },
    });
  }

  const footerItems = [
    { label: 'About Us', url: '/about', order: 1 },
    { label: 'Services', url: '/services', order: 2 },
    { label: 'Locations', url: '/locations', order: 3 },
    { label: 'Blog', url: '/blog', order: 4 },
    { label: 'Book a Survey', url: '/book-a-survey', order: 5 },
    { label: 'Contact', url: '/contact', order: 6 },
  ];

  for (const item of footerItems) {
    await prisma.menuItem.upsert({
      where: { id: `footer-${item.order}` },
      update: {},
      create: { id: `footer-${item.order}`, menuId: footer.id, ...item },
    });
  }
}

async function seedPests() {
  const pests = [
    {
      slug: 'cockroaches',
      name: 'Cockroaches',
      shortDescription: 'Odourless, eco-safe treatments that banish roaches for good.',
      description:
        'Cockroaches spread rapidly and contaminate food surfaces. Our technicians use a range of odourless, environment-safe treatments to eliminate roaches from kitchens, pantries and common areas.',
      commonSigns: 'Droppings near food storage, musty odour, sightings at night.',
      treatment: 'Gel baiting, targeted spraying and crack-and-crevice treatment.',
      featured: true,
      order: 1,
    },
    {
      slug: 'termites',
      name: 'Termites',
      shortDescription: 'Pre & post-construction anti-termite treatment with warranty.',
      description:
        'Termites can feed on a structure for years before damage is visible. We offer pre-construction soil treatment and post-construction chemical barrier treatment, backed by a written guarantee.',
      commonSigns: 'Mud tubes on walls, hollow-sounding wood, discarded wings.',
      treatment: 'Soil treatment, chemical barriers and bait systems with annual inspection.',
      featured: true,
      order: 2,
    },
    {
      slug: 'rodents',
      name: 'Rodents',
      shortDescription: 'Dual-mechanism control combining trapping and bait stations.',
      description:
        'Rats and mice damage property and carry disease. Our rodent control programme combines tamper-proof bait stations, trapping and entry-point sealing for lasting results.',
      commonSigns: 'Droppings, gnaw marks, scratching sounds in walls or ceilings.',
      treatment: 'Bait stations, snap/glue traps and rodent-proofing of entry points.',
      featured: true,
      order: 3,
    },
    {
      slug: 'mosquitoes',
      name: 'Mosquitoes',
      shortDescription: 'Fogging and larviciding that knocks down adults and breeding sites.',
      description:
        'Mosquitoes are a year-round nuisance and disease risk. We treat both adult populations and breeding grounds using public-health-grade fogging and larviciding.',
      commonSigns: 'Visible swarming at dusk, stagnant water nearby, frequent bites.',
      treatment: 'ULV fogging, larviciding of stagnant water and residual wall treatment.',
      featured: true,
      order: 4,
    },
    {
      slug: 'bed-bugs',
      name: 'Bed Bugs',
      shortDescription: 'Thorough inspection-led treatment for homes, hotels and hostels.',
      description:
        'Bed bugs travel in luggage and furniture and multiply quickly once indoors. After a detailed inspection, our specialists treat mattresses, furniture and voids with residual and dust formulations, with a follow-up visit.',
      commonSigns: 'Small blood spots on linen, bite marks, a sweet musty smell.',
      treatment: 'Residual liquid treatment, mattress/furniture treatment and a 2-3 week follow-up.',
      featured: true,
      order: 5,
    },
    {
      slug: 'ants',
      name: 'Ants',
      shortDescription: 'Nest-level treatment that stops colonies returning.',
      description:
        'Visible ants are often a sign of a larger nest nearby. We locate and treat nests directly and rotate insecticides for consistently effective control.',
      commonSigns: 'Visible trails, small nest mounds, activity near food sources.',
      treatment: 'Surface spraying, nest treatment and alternating insecticide classes.',
      featured: false,
      order: 6,
    },
    {
      slug: 'flies',
      name: 'Flies',
      shortDescription: 'Spray, bait and trap combinations for lasting fly control.',
      description:
        'Flies breed fast around waste and food-handling areas. We combine targeted spraying, baiting and fly traps to bring numbers down quickly.',
      commonSigns: 'Clusters near bins or drains, frequent indoor sightings.',
      treatment: 'Residual spraying, bait stations and strategically placed fly traps.',
      featured: false,
      order: 7,
    },
    {
      slug: 'birds',
      name: 'Bird Control',
      shortDescription: 'Humane deterrents that keep nesting birds off your property.',
      description:
        'Pigeons and other birds damage facades and create hygiene hazards. We use humane netting, spikes and scare devices to keep ledges and rooftops bird-free.',
      commonSigns: 'Nesting material on ledges, droppings, roosting at dusk.',
      treatment: 'Anti-roosting spikes, netting and sticky gels.',
      featured: false,
      order: 8,
    },
  ];

  for (const pest of pests) {
    await prisma.pest.upsert({
      where: { slug: pest.slug },
      update: {},
      create: { ...pest, status: ContentStatus.PUBLISHED },
    });
  }

  return pests;
}

async function seedServices() {
  const services = [
    {
      slug: 'general-pest-management',
      name: 'General Pest Management',
      type: ServiceType.GENERAL,
      shortDescription: 'Comprehensive, scheduled pest management for homes and businesses.',
      description:
        'Our General Pest Management programme covers cockroaches, rodents, ants, flies and other common pests with a structured treatment and inspection schedule.',
      features: ['Scheduled inspections', 'Eco-friendly chemicals', 'Free call-backs between visits'],
      featured: true,
      order: 1,
    },
    {
      slug: 'anti-termite-treatment',
      name: 'Anti-Termite Treatment',
      type: ServiceType.GENERAL,
      shortDescription: 'Pre and post-construction termite treatment with a written guarantee.',
      description:
        'We provide soil treatment during construction and chemical barrier treatment for existing buildings, with up to a 10-year guarantee on pre-construction work.',
      features: ['10-year guarantee (pre-construction)', '5-year warranty (post-construction)', 'ISI-recommended chemicals'],
      featured: true,
      order: 2,
    },
    {
      slug: 'residential-pest-control',
      name: 'Residential Pest Control',
      type: ServiceType.RESIDENTIAL,
      shortDescription: 'Family-safe pest control plans for apartments, villas and homes.',
      description:
        'Tailored treatment plans for households that keep your family safe while dealing with cockroaches, termites, mosquitoes, ants and rodents.',
      features: ['Child & pet-safe formulations', 'Flexible AMC plans', 'Same-week scheduling'],
      featured: true,
      order: 3,
    },
    {
      slug: 'commercial-pest-control',
      name: 'Commercial Pest Control',
      type: ServiceType.COMMERCIAL,
      shortDescription: 'Compliance-ready pest management for offices, hotels and factories.',
      description:
        'Protect customer satisfaction, hygiene standards and compliance audits with a dedicated commercial pest management plan for your facility.',
      features: ['Audit & compliance documentation', 'Night & off-hour servicing', 'Dedicated account manager'],
      featured: true,
      order: 4,
    },
    {
      slug: 'fumigation-services',
      name: 'Fumigation Services',
      type: ServiceType.COMMERCIAL,
      shortDescription: 'Fumigation for food products, agri-commodities and export containers.',
      description:
        'Certified fumigation services for warehouses, food products, agricultural commodities and export containers, carried out by trained applicators.',
      features: ['Export container fumigation', 'Certified applicators', 'Documentation for compliance'],
      featured: false,
      order: 5,
    },
    {
      slug: 'bird-control',
      name: 'Bird Control',
      type: ServiceType.COMMERCIAL,
      shortDescription: 'Humane bird-proofing for rooftops, ledges and facades.',
      description:
        'A combination of netting, anti-roosting spikes and scare devices to keep birds off commercial facades and rooftops without harming them.',
      features: ['Humane deterrents', 'Netting & spikes installation', 'Facade-safe application'],
      featured: false,
      order: 6,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: { ...service, status: ContentStatus.PUBLISHED },
    });
  }

  return services;
}

async function seedLocations() {
  const locations = [
    { slug: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', address: '# 37, Brigade Road, M.G. Road, Bengaluru - 560001', phone: '6364469651', featured: true, order: 1 },
    { slug: 'chennai', name: 'Chennai', state: 'Tamil Nadu', featured: true, order: 2 },
    { slug: 'hyderabad', name: 'Hyderabad', state: 'Telangana', featured: true, order: 3 },
    { slug: 'mumbai', name: 'Mumbai', state: 'Maharashtra', featured: false, order: 4 },
    { slug: 'pune', name: 'Pune', state: 'Maharashtra', featured: false, order: 5 },
  ];

  for (const location of locations) {
    await prisma.location.upsert({
      where: { slug: location.slug },
      update: { phone: location.phone },
      create: {
        ...location,
        description: `Pest Care India provides residential and commercial pest control services across ${location.name} and surrounding areas.`,
        status: ContentStatus.PUBLISHED,
      },
    });
  }
}

async function seedBlog(authorId) {
  const category = await prisma.blogCategory.upsert({
    where: { slug: 'pest-prevention-tips' },
    update: {},
    create: { name: 'Pest Prevention Tips', slug: 'pest-prevention-tips' },
  });

  const posts = [
    {
      slug: 'five-signs-you-have-a-termite-problem',
      title: '5 Signs You Have a Termite Problem',
      excerpt: 'Termites can feed on a structure for years before damage is visible. Here is what to look for.',
      content:
        '<p>Termites often go unnoticed for years. Watch for mud tubes along walls, hollow-sounding timber, discarded wings near windows and doors, and blistered or darkened wood.</p><p>If you spot any of these signs, schedule a professional inspection before damage spreads further.</p>',
    },
    {
      slug: 'monsoon-pest-control-checklist',
      title: 'Monsoon Pest Control Checklist for Your Home',
      excerpt: 'Humidity and stagnant water during the monsoon create ideal breeding conditions for pests.',
      content:
        '<p>The monsoon season brings a spike in mosquito, cockroach and ant activity. Clear stagnant water around your property, seal cracks in walls, and keep food storage areas dry and covered.</p><p>A pre-monsoon pest control visit can prevent a full-blown infestation later in the season.</p>',
    },
    {
      slug: 'why-annual-maintenance-contracts-make-sense',
      title: 'Why an Annual Maintenance Contract Makes Sense',
      excerpt: 'Regular scheduled visits are more effective and often more affordable than one-off treatments.',
      content:
        '<p>An Annual Maintenance Contract (AMC) keeps your property under continuous protection with scheduled inspections and free call-backs between visits, rather than waiting for an infestation to appear.</p>',
    },
  ];

  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        ...post,
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date(),
        authorId,
        categoryId: category.id,
        tags: ['pest-control', 'tips'],
      },
    });
  }
}

async function seedFaqs() {
  const faqs = [
    { question: 'Are your pest control treatments safe for children and pets?', answer: 'Yes. We use treatments formulated to be odourless and safe for homes with children and pets when applied as directed.', group: 'home', order: 1 },
    { question: 'How soon can I book a pest control survey?', answer: 'Most surveys can be scheduled within 24-48 hours of your request through our Book a Survey form or by phone.', group: 'home', order: 2 },
    { question: 'Do you offer a guarantee on termite treatment?', answer: 'Pre-construction anti-termite treatment carries up to a 10-year guarantee, and post-construction treatment carries a 5-year warranty.', group: 'home', order: 3 },
    { question: 'Do you serve commercial properties?', answer: 'Yes, we provide pest management programmes for offices, hotels, hospitals, warehouses and factories, including compliance documentation.', group: 'home', order: 4 },
  ];

  for (const [index, faq] of faqs.entries()) {
    await prisma.faq.upsert({
      where: { id: `faq-${index + 1}` },
      update: {},
      create: { id: `faq-${index + 1}`, ...faq, status: ContentStatus.PUBLISHED },
    });
  }
}

async function seedTestimonials() {
  const testimonials = [
    { name: 'Ananya R.', designation: 'Homeowner', company: 'Bengaluru', content: 'The team was punctual, explained the treatment clearly, and the cockroach problem in our kitchen was gone within a week.', rating: 5, featured: true, order: 1 },
    { name: 'Rakesh Mehta', designation: 'Facility Manager', company: 'Tech Park, Bengaluru', content: 'We switched our office AMC to Pest Care India last year. Their documentation makes our compliance audits far easier.', rating: 5, featured: true, order: 2 },
    { name: 'Priya Nair', designation: 'Homeowner', company: 'Chennai', content: 'Booked a termite inspection before renovation and they found an active colony we had no idea about. Glad we checked.', rating: 4, featured: true, order: 3 },
  ];

  for (const [index, t] of testimonials.entries()) {
    await prisma.testimonial.upsert({
      where: { id: `testimonial-${index + 1}` },
      update: {},
      create: { id: `testimonial-${index + 1}`, ...t, status: ContentStatus.PUBLISHED },
    });
  }
}

async function seedBanners() {
  const banners = [
    {
      id: 'banner-home-1',
      page: 'home',
      title: 'Total Freedom From Pests!',
      subtitle: 'Fast & reliable pest control for homes and businesses across India.',
      image: '/uploads/banners/home-hero-1.jpg',
      ctaText: 'Book a Free Survey',
      ctaLink: '/book-a-survey',
      order: 1,
    },
    {
      id: 'banner-home-2',
      page: 'home',
      title: 'Guaranteed Anti-Termite Treatment',
      subtitle: 'Up to 10 years guarantee on pre-construction treatment.',
      image: '/uploads/banners/home-hero-2.jpg',
      ctaText: 'Explore Services',
      ctaLink: '/services',
      order: 2,
    },
  ];

  for (const banner of banners) {
    await prisma.banner.upsert({
      where: { id: banner.id },
      update: {},
      create: { ...banner, status: ContentStatus.PUBLISHED },
    });
  }
}

async function seedStats() {
  const stats = [
    { id: 'stat-1', label: 'Years of Experience', value: '15+', order: 1 },
    { id: 'stat-2', label: 'Properties Serviced', value: '25,000+', order: 2 },
    { id: 'stat-3', label: 'Cities Covered', value: '10+', order: 3 },
    { id: 'stat-4', label: 'Trained Technicians', value: '100+', order: 4 },
  ];

  for (const stat of stats) {
    await prisma.stat.upsert({ where: { id: stat.id }, update: {}, create: stat });
  }
}

async function seedPages() {
  const pages = [
    {
      slug: 'home',
      title: 'Home',
      content: {
        introHeading: 'Pest Control Now in Control',
        introBody:
          'Pest Care India brings global pest control standards to your doorstep. We deliver effective, eco-friendly solutions that ensure a pest-free environment, whether at home or at your workplace.',
      },
      metaTitle: 'Pest Care India | Professional Pest Control Services',
      metaDescription: 'Fast, reliable and eco-friendly pest control for homes and businesses. Book a free survey today.',
    },
    {
      slug: 'about',
      title: 'About Us',
      content: {
        heading: 'Your Best Defence Against Pests',
        tagline: 'Total Freedom From Pests!',
        body:
          'Pest Care India brings global pest control standards to your doorstep in India. We deliver effective, eco-friendly solutions that ensure a pest-free environment — whether at home or at the workplace. Powered by decades of experience and a strong focus on research and development, we introduce better, more effective pest management solutions at a lower cost. Our comprehensive programmes have helped customers build pest-free environments, indoors and outdoors, at work and at home.',
        missionTitle: 'Pest-Free Business & Home Environments',
        missionBody:
          'Pests are as harmful to business as they are to health. Left unchecked, infestations cost the hospitality, retail, healthcare and tourism industries heavily in customer satisfaction, goodwill and lost business. Our team of trained professionals helps you maintain hygiene, avoid contamination and protect your reputation at all times.',
        whyChooseUs: [
          { title: 'Decades of Expertise', description: 'Innovations from several decades of experience and continuous research & development, so you get better pest control at a lower cost.' },
          { title: 'Specialised Equipment', description: 'Our technicians know exactly where to look for hidden entry points, using specialised equipment to root out even the toughest infestations.' },
          { title: 'Guaranteed Termite Protection', description: 'Pre-construction anti-termite treatment comes with a 10-year guarantee; post-construction treatment with a 5-year warranty certificate.' },
          { title: 'Eco-Friendly & Safe', description: 'Odourless, environment-safe treatments that are safe for your family, employees and customers, every time.' },
        ],
        guarantee: {
          title: 'Our Termite Guarantee',
          preYears: 10,
          postYears: 5,
          body:
            "Termites can feed on a building for 3–5 years before you even notice. That's why every anti-termite treatment from Pest Care India is proven, tested, and backed by a written guarantee certificate.",
        },
        industries: ['Hospitality & Hotels', 'Retail & Warehousing', 'Healthcare & Hospitals', 'Tourism', 'Corporate Offices', 'Residential Homes'],
      },
      metaTitle: 'About Pest Care India',
      metaDescription: 'Learn about Pest Care India, our methodology, and why businesses and homeowners trust us for pest control.',
    },
    {
      slug: 'contact',
      title: 'Contact Us',
      content: {
        heading: 'Get in Touch',
        body: 'Have a pest problem or want to schedule an inspection? Reach out and our team will get back to you shortly.',
      },
      metaTitle: 'Contact Pest Care India',
      metaDescription: 'Contact Pest Care India for a free pest control survey, quote or service enquiry.',
    },
    {
      slug: 'our-process',
      title: 'Our Process',
      content: {
        heading: 'How Pest Care India Works, Start to Finish',
        intro: 'Every service follows the same disciplined process — not a one-time spray and hope.',
        steps: [
          { title: 'Full Property Survey', description: 'We carry out a complete survey of your premises, with special emphasis on infested or at-risk areas, before any treatment begins.' },
          { title: 'Basic Treatment', description: 'Targeted treatment is carried out for the exact pests identified — rodents, flying insects, crawling insects, termites or others — using the right method for each.' },
          { title: 'Control Treatments', description: 'Follow-through control treatments are applied against the identified infestation at every location on your premises, for the full duration of your contract.' },
          { title: 'Routine Check-Ups', description: 'Our field supervisors carry out regular check-up routines to confirm every affected area has been properly treated, taking further action if needed.' },
          { title: 'Free Call-Backs, Anytime', description: "If you're not fully satisfied between scheduled visits, call us back at any time during your contract period at no extra charge." },
        ],
        commitment: 'We discharge every service in line with the agreed scope of work, and stand by the results with free call-backs throughout your contract period.',
      },
      metaTitle: 'Our Process | Pest Care India',
      metaDescription: 'See the full, disciplined process behind every Pest Care India service — from survey to free call-backs.',
    },
    {
      slug: 'amc',
      title: 'AMC Plans',
      content: {
        heading: 'Annual Maintenance Contracts (AMC)',
        intro: 'Keep your property protected year-round with a scheduled maintenance plan, instead of reacting to infestations after they appear.',
        included: [
          'A full survey of your premises before treatment begins',
          'Scheduled basic & control treatments for the pests covered under your plan',
          'Routine check-ups by our field supervisors',
          'Free call-backs anytime during your contract period',
        ],
        coverageOptions: ['Rodents', 'Crawling Insects', 'Flying Insects', 'Termites', 'Custom / Other Pests'],
        paymentNote: 'Payment is split across simple milestones — after the first treatment, then at agreed intervals through your contract term — rather than one large upfront amount.',
        cta: "Request a custom AMC quote for your home or business — our team will tailor a plan and pricing to your property.",
      },
      metaTitle: 'Annual Maintenance Contracts (AMC) | Pest Care India',
      metaDescription: "Explore Pest Care India's Annual Maintenance Contract plans for year-round pest protection.",
    },
  ];

  for (const page of pages) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: {
        title: page.title,
        content: page.content,
        metaTitle: page.metaTitle,
        metaDescription: page.metaDescription,
        status: ContentStatus.PUBLISHED,
      },
      create: { ...page, status: ContentStatus.PUBLISHED },
    });
  }
}

async function seedLeads(salesUserId) {
  const service = await prisma.service.findUnique({ where: { slug: 'residential-pest-control' } });
  const location = await prisma.location.findUnique({ where: { slug: 'bengaluru' } });

  const leads = [
    {
      id: 'lead-1',
      name: 'Suresh Kumar',
      phone: '9900011122',
      email: 'suresh.kumar@example.com',
      message: 'Cockroach infestation in kitchen, need urgent visit.',
      serviceId: service?.id,
      locationId: location?.id,
    },
    {
      id: 'lead-2',
      name: 'Divya Shetty',
      phone: '9900033344',
      email: 'divya.shetty@example.com',
      message: 'Want an AMC quote for a 3BHK apartment.',
      serviceId: service?.id,
      locationId: location?.id,
      assignedToId: salesUserId,
    },
  ];

  for (const lead of leads) {
    await prisma.lead.upsert({ where: { id: lead.id }, update: {}, create: lead });
  }
}

async function main() {
  const { superAdmin, sales } = await seedUsers();
  await seedSiteSettings();
  await seedMenus();
  await seedPests();
  await seedServices();
  await seedLocations();
  await seedBlog(superAdmin.id);
  await seedFaqs();
  await seedTestimonials();
  await seedBanners();
  await seedStats();
  await seedPages();
  await seedLeads(sales.id);

  console.log('Seed complete.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
