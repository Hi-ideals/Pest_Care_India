import { PrismaClient, Role, ContentStatus, MenuLocation } from '@prisma/client';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const prisma = new PrismaClient();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
function loadData(name) {
  return JSON.parse(fs.readFileSync(path.join(__dirname, 'data', name), 'utf8'));
}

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
  const siteSettingData = {
    siteName: 'Pest Care India',
    tagline: 'Total Freedom From Pests!',
    logoUrl: '/uploads/logo.png',
    faviconUrl: '/uploads/favicon.png',
    phonePrimary: '6364469651',
    phoneSecondary: '7676537903',
    email: 'ppestcareindia@gmail.com',
    whatsappNumber: '917676537903',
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
  };

  await prisma.siteSetting.upsert({
    where: { id: 'singleton' },
    update: siteSettingData,
    create: { id: 'singleton', ...siteSettingData },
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
    { id: 'header-1', label: 'Home', url: '/', order: 1 },
    { id: 'header-2', label: 'Pests', url: '/pests', order: 2 },
    { id: 'header-3', label: 'Residential', url: '/services/residential', order: 3 },
    { id: 'header-4', label: 'Commercial', url: '/services/commercial', order: 4 },
    { id: 'header-5', label: 'Locations', url: '/locations', order: 5 },
    { id: 'header-6', label: 'Blog', url: '/blog', order: 6 },
    { id: 'header-7', label: 'About Us', url: '/about', order: 7 },
    { id: 'header-8', label: 'Contact', url: '/contact', order: 8 },
  ];

  for (const { id, ...item } of headerItems) {
    await prisma.menuItem.upsert({
      where: { id },
      update: item,
      create: { id, menuId: header.id, ...item },
    });
  }

  // One-time cleanup: these were created with random ids by a one-off script
  // before footer-process/footer-amc existed as fixed ids, leaving duplicates.
  await prisma.menuItem.deleteMany({
    where: { id: { in: ['cmx2xaxzi000ktypvfjoiecm5', 'cmx2xaxzj000mtypvmu8ym4xs'] } },
  });

  const footerItems = [
    { id: 'footer-1', label: 'About Us', url: '/about', order: 1 },
    { id: 'footer-process', label: 'Our Process', url: '/our-process', order: 2 },
    { id: 'footer-amc', label: 'AMC Plans', url: '/amc', order: 3 },
    { id: 'footer-2', label: 'Services', url: '/services', order: 4 },
    { id: 'footer-3', label: 'Locations', url: '/locations', order: 5 },
    { id: 'footer-4', label: 'Blog', url: '/blog', order: 6 },
    { id: 'footer-careers', label: 'Careers', url: '/careers', order: 7 },
    { id: 'footer-5', label: 'Book a Survey', url: '/book-a-survey', order: 8 },
    { id: 'footer-6', label: 'Contact', url: '/contact', order: 9 },
  ];

  for (const { id, ...item } of footerItems) {
    await prisma.menuItem.upsert({
      where: { id },
      update: item,
      create: { id, menuId: footer.id, ...item },
    });
  }
}

async function seedPests() {
  const pests = loadData('pests.json');

  for (const pest of pests) {
    await prisma.pest.upsert({
      where: { slug: pest.slug },
      update: pest,
      create: pest,
    });
  }

  return pests;
}

async function seedServices() {
  const services = loadData('services.json');

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service,
    });
  }

  return services;
}

async function seedLocations() {
  const locations = loadData('locations.json');

  for (const location of locations) {
    await prisma.location.upsert({
      where: { slug: location.slug },
      update: location,
      create: location,
    });
  }
}

async function seedBlog(authorId) {
  const categories = loadData('blog-categories.json');
  const categoryBySlug = {};
  for (const cat of categories) {
    const row = await prisma.blogCategory.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categoryBySlug[cat.slug] = row.id;
  }

  const posts = loadData('blog-posts.json');
  for (const { categorySlug, authorEmail, ...post } of posts) {
    const data = {
      ...post,
      publishedAt: post.publishedAt ? new Date(post.publishedAt) : new Date(),
      authorId,
      categoryId: categorySlug ? categoryBySlug[categorySlug] : null,
    };
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: data,
      create: data,
    });
  }
}

async function seedFaqs() {
  const faqs = loadData('faqs.json');

  for (const { pestSlug, serviceSlug, ...faq } of faqs) {
    const pest = pestSlug ? await prisma.pest.findUnique({ where: { slug: pestSlug } }) : null;
    const service = serviceSlug ? await prisma.service.findUnique({ where: { slug: serviceSlug } }) : null;
    const data = { ...faq, pestId: pest?.id || null, serviceId: service?.id || null };
    await prisma.faq.upsert({
      where: { id: faq.id },
      update: data,
      create: { id: faq.id, ...data },
    });
  }
}

async function seedTestimonials() {
  const testimonials = loadData('testimonials.json');

  for (const [index, t] of testimonials.entries()) {
    const id = `testimonial-${index + 1}`;
    await prisma.testimonial.upsert({
      where: { id },
      update: t,
      create: { id, ...t },
    });
  }
}

async function seedBanners() {
  const banners = loadData('banners.json');

  for (const { id, ...banner } of banners) {
    await prisma.banner.upsert({
      where: { id },
      update: banner,
      create: { id, ...banner },
    });
  }
}

async function seedStats() {
  const stats = loadData('stats.json');

  for (const { id, ...stat } of stats) {
    await prisma.stat.upsert({ where: { id }, update: stat, create: { id, ...stat } });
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
