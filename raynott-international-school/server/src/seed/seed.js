import { connectDatabase, disconnectDatabase } from '../config/db.js';
import '../config/env.js';
import { NewsItem } from '../models/NewsItem.js';
import { User, hashPassword } from '../models/User.js';
import { STRONG_PASSWORD_MESSAGE, STRONG_PASSWORD_REGEX } from '../utils/constants.js';
import { logger } from '../utils/logger.js';

const seedNewsItems = [
  {
    slug: 'admissions-open-2027-28',
    title: 'Admissions Open for Academic Year 2027–28 (Nursery to Grade 12)',
    category: 'Circulars',
    publishedAt: new Date('2026-12-10T09:00:00Z'),
    summary:
      'Online applications and campus tour slots are now open across Pre-Primary, Primary, Middle, Secondary, and Senior Secondary wings.',
    content:
      'Raynott International School invites applications for the 2027–28 academic session from Nursery to Grade 12. Parents may complete the multi-step online admission form or schedule a guided campus tour with our admissions counsellors.',
    featured: true,
  },
  {
    slug: 'national-robotics-olympiad-gold',
    title: 'Senior Robotics Team Wins Gold at National STEM & Robotics Olympiad',
    category: 'Achievements',
    publishedAt: new Date('2026-11-28T10:30:00Z'),
    summary:
      'Four Grade 11 innovators secured first place for their autonomous water-quality monitoring rover.',
    content:
      'Mentored in our Atal & Robotics Innovation Lab, our Grade 11 student team engineered an autonomous solar-assisted rover capable of real-time turbidity and pH sensing, earning top honours among 140 participating schools.',
    featured: true,
  },
  {
    slug: 'annual-science-innovation-expo',
    title: 'Annual Science & Experiential Learning Expo Showcases 180 Student Models',
    category: 'Academics',
    publishedAt: new Date('2026-11-15T11:00:00Z'),
    summary:
      'Students from Grades 3 to 12 presented working prototypes in renewable energy, agritech, and mathematical modelling.',
    content:
      'Parents and visiting educators explored 180 hands-on student projects demonstrating inquiry-based learning, environmental stewardship, and cross-disciplinary research across all wings.',
    featured: true,
  },
  {
    slug: 'inter-school-athletics-meet',
    title: 'Raynott Athletics Squad Clinches Overall Championship Trophy',
    category: 'Sports',
    publishedAt: new Date('2026-10-22T08:30:00Z'),
    summary:
      'Our track, swimming, and basketball teams earned 18 medals at the Inter-School Regional Sports Meet.',
    content:
      'Consistent morning conditioning on our synthetic track and FIFA-standard turf paid off as Raynott International School lifted the Overall Championship Trophy with 9 gold, 5 silver, and 4 bronze medals.',
    featured: false,
  },
  {
    slug: 'literary-and-cultural-fest',
    title: 'Confluence 2026: Annual Literary, Theatre & Music Festival',
    category: 'Events',
    publishedAt: new Date('2026-10-05T14:00:00Z'),
    summary:
      'Three days of parliamentary debate, classical and contemporary music, drama, and multilingual poetry.',
    content:
      'Students celebrated linguistic diversity in English, Malayalam, and Hindi alongside visual arts exhibitions and theatrical productions in the Raynott Auditorium.',
    featured: false,
  },
];

const seedAdminUser = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const adminName = (process.env.ADMIN_NAME || 'School Administrator').trim();

  if (!adminEmail || !adminPassword) {
    logger.warn(
      'Admin account not seeded: set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env to provision the admin account.'
    );
    return;
  }

  if (!STRONG_PASSWORD_REGEX.test(adminPassword)) {
    throw new Error(`ADMIN_PASSWORD rejected: ${STRONG_PASSWORD_MESSAGE}`);
  }

  const passwordHash = await hashPassword(adminPassword);
  await User.findOneAndUpdate(
    { email: adminEmail },
    {
      name: adminName,
      email: adminEmail,
      role: 'admin',
      portalId: 'ADM-001',
      passwordHash,
      isActive: true,
      passwordChangedAt: new Date(),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  logger.info(`Provisioned admin account for ${adminEmail}`);
};

const runSeed = async () => {
  try {
    await connectDatabase();
    for (const item of seedNewsItems) {
      await NewsItem.findOneAndUpdate({ slug: item.slug }, item, {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      });
    }
    logger.info(`Seeded ${seedNewsItems.length} news items`);
    await seedAdminUser();
  } catch (err) {
    logger.error('Seed failed', { message: err.message });
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
};

runSeed();
