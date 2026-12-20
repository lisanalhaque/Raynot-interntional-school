import { FALLBACK_NEWS } from '../data/newsData';

const STORAGE_KEY = 'ris_demo_submissions_v1';

const wait = (ms = 350) => new Promise((resolve) => window.setTimeout(resolve, ms));

const readStore = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { admissions: {}, counter: 100 };
  } catch {
    return { admissions: {}, counter: 100 };
  }
};

const writeStore = (state) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota errors should not break demo interactions.
  }
};

export const mockApi = {
  async submitAdmission() {
    await wait(450);
    const store = readStore();
    const nextSeq = (store.counter || 100) + 1;
    const year = new Date().getFullYear() + 1;
    const applicationNumber = `RIS-${year}-${String(nextSeq).padStart(6, '0')}`;
    store.counter = nextSeq;
    store.admissions[applicationNumber] = {
      applicationNumber,
      status: 'Received',
      updatedAt: new Date().toISOString(),
    };
    writeStore(store);

    return {
      success: true,
      message: 'Admission application submitted successfully',
      data: { applicationNumber, status: 'Received' },
    };
  },

  async getAdmissionStatus(applicationNumber) {
    await wait(250);
    const clean = String(applicationNumber || '').trim().toUpperCase();
    const store = readStore();
    const match = store.admissions?.[clean];
    if (!match) {
      throw new Error('No application found with that application number');
    }
    return {
      success: true,
      message: 'Application status retrieved',
      data: match,
    };
  },

  async submitForm(message) {
    await wait(350);
    return {
      success: true,
      message,
      data: { recordedAt: new Date().toISOString() },
    };
  },

  async getNews(category = '') {
    await wait(200);
    const items = category
      ? FALLBACK_NEWS.filter((item) => item.category === category)
      : FALLBACK_NEWS;
    return { success: true, message: 'News loaded', data: items };
  },
};
