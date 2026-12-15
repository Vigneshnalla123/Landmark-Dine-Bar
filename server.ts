import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { INITIAL_MENU_DISHES } from './src/data/initialMenu.ts';
import type { ContactEnquiry, MenuDish, ReservationEnquiry } from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MANAGER_PIN = process.env.MANAGER_PIN || '2026';
const DATA_DIR = path.resolve(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'landmark-store.json');

interface StoreSchema {
  menu: MenuDish[];
  reservations: ReservationEnquiry[];
  contacts: ContactEnquiry[];
}

function ensureStore(): StoreSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const seed: StoreSchema = {
      menu: INITIAL_MENU_DISHES,
      reservations: [],
      contacts: [],
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(seed, null, 2), 'utf-8');
    return seed;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreSchema>;
    return {
      menu: Array.isArray(parsed.menu) && parsed.menu.length > 0 ? parsed.menu : INITIAL_MENU_DISHES,
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
  } catch {
    const fallback: StoreSchema = {
      menu: INITIAL_MENU_DISHES,
      reservations: [],
      contacts: [],
    };
    return fallback;
  }
}

function writeStore(store: StoreSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DATA_FILE);
}

function isAuthorizedManager(req: express.Request): boolean {
  const pin = req.header('x-manager-pin');
  return typeof pin === 'string' && pin === MANAGER_PIN;
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Healthcheck
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'Landmark Dine & Bar' });
  });

  // Dynamic SEO sitemap & robots
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const cleanBase = baseUrl.replace(/\/$/, '');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${cleanBase}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>${cleanBase}/#about</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${cleanBase}/#menu</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>${cleanBase}/#gallery</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${cleanBase}/#reservations</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>${cleanBase}/#contact</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const cleanBase = baseUrl.replace(/\/$/, '');
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${cleanBase}/sitemap.xml\n`);
  });

  // Menu API
  app.get('/api/menu', (_req, res) => {
    const store = ensureStore();
    res.json({ items: store.menu });
  });

  app.post('/api/menu', (req, res) => {
    if (!isAuthorizedManager(req)) {
      res.status(401).json({ error: 'Valid management passcode required.' });
      return;
    }
    const name = sanitizeText(req.body?.name, 100);
    const description = sanitizeText(req.body?.description, 260);
    const course = req.body?.course;
    const cuisine = req.body?.cuisine;
    const dietary = req.body?.dietary;
    const rawPrice = req.body?.price;

    const validCourses = ['Starters', 'Main Course', 'Desserts', 'Beverages'];
    const validCuisines = ['Indian Cuisine', 'Chinese Cuisine', 'Continental & Bar'];
    const validDietary = ['Vegetarian', 'Non-Vegetarian'];

    if (!name || !description || !validCourses.includes(course) || !validCuisines.includes(cuisine) || !validDietary.includes(dietary)) {
      res.status(400).json({ error: 'Please complete all required dish fields.' });
      return;
    }

    let price: number | null = null;
    if (rawPrice !== null && rawPrice !== undefined && rawPrice !== '') {
      const parsedPrice = Number(rawPrice);
      if (Number.isNaN(parsedPrice) || parsedPrice < 0 || parsedPrice > 100000) {
        res.status(400).json({ error: 'Price must be a valid positive number.' });
        return;
      }
      price = Math.round(parsedPrice);
    }

    const newDish: MenuDish = {
      id: `dish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      description,
      course,
      cuisine,
      dietary,
      price,
      priceVerified: price !== null,
      imageUrl: sanitizeText(req.body?.imageUrl, 240) || undefined,
      featured: Boolean(req.body?.featured),
      available: req.body?.available !== false,
    };

    const store = ensureStore();
    store.menu.unshift(newDish);
    writeStore(store);
    res.status(201).json({ item: newDish });
  });

  app.put('/api/menu/:id', (req, res) => {
    if (!isAuthorizedManager(req)) {
      res.status(401).json({ error: 'Valid management passcode required.' });
      return;
    }
    const { id } = req.params;
    const store = ensureStore();
    const idx = store.menu.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Menu item not found.' });
      return;
    }

    const existing = store.menu[idx];
    let updatedPrice = existing.price;
    if ('price' in (req.body || {})) {
      const rawPrice = req.body.price;
      if (rawPrice === null || rawPrice === '') {
        updatedPrice = null;
      } else {
        const parsed = Number(rawPrice);
        if (Number.isNaN(parsed) || parsed < 0 || parsed > 100000) {
          res.status(400).json({ error: 'Invalid price value.' });
          return;
        }
        updatedPrice = Math.round(parsed);
      }
    }

    const updated: MenuDish = {
      ...existing,
      name: sanitizeText(req.body?.name, 100) || existing.name,
      description: sanitizeText(req.body?.description, 260) || existing.description,
      course: ['Starters', 'Main Course', 'Desserts', 'Beverages'].includes(req.body?.course)
        ? req.body.course
        : existing.course,
      cuisine: ['Indian Cuisine', 'Chinese Cuisine', 'Continental & Bar'].includes(req.body?.cuisine)
        ? req.body.cuisine
        : existing.cuisine,
      dietary: ['Vegetarian', 'Non-Vegetarian'].includes(req.body?.dietary)
        ? req.body.dietary
        : existing.dietary,
      price: updatedPrice,
      priceVerified: updatedPrice !== null,
      available: typeof req.body?.available === 'boolean' ? req.body.available : existing.available,
      featured: typeof req.body?.featured === 'boolean' ? req.body.featured : existing.featured,
    };

    store.menu[idx] = updated;
    writeStore(store);
    res.json({ item: updated });
  });

  app.delete('/api/menu/:id', (req, res) => {
    if (!isAuthorizedManager(req)) {
      res.status(401).json({ error: 'Valid management passcode required.' });
      return;
    }
    const { id } = req.params;
    const store = ensureStore();
    const nextMenu = store.menu.filter((item) => item.id !== id);
    if (nextMenu.length === store.menu.length) {
      res.status(404).json({ error: 'Menu item not found.' });
      return;
    }
    store.menu = nextMenu;
    writeStore(store);
    res.json({ ok: true });
  });

  // Table Reservation Enquiries (Never auto-confirmed!)
  app.post('/api/reservations', (req, res) => {
    const customerName = sanitizeText(req.body?.customerName, 80);
    const phone = sanitizeText(req.body?.phone, 24);
    const email = sanitizeText(req.body?.email, 120);
    const date = sanitizeText(req.body?.date, 20);
    const preferredTime = sanitizeText(req.body?.preferredTime, 30);
    const guests = Number(req.body?.guests);
    const specialRequests = sanitizeText(req.body?.specialRequests, 400);

    if (!customerName || customerName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!phone || phone.replace(/\D/g, '').length < 8) {
      res.status(400).json({ error: 'Please enter a valid contact phone number.' });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address or leave it blank.' });
      return;
    }
    if (!date || !preferredTime) {
      res.status(400).json({ error: 'Please select your preferred date and time.' });
      return;
    }
    if (Number.isNaN(guests) || guests < 1 || guests > 40) {
      res.status(400).json({ error: 'Guest count must be between 1 and 40.' });
      return;
    }

    const referenceCode = `LDB-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now().toString().slice(-3)}`;
    const enquiry: ReservationEnquiry = {
      id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      referenceCode,
      customerName,
      phone,
      email: email || undefined,
      date,
      preferredTime,
      guests,
      specialRequests: specialRequests || undefined,
      status: 'pending_confirmation',
      createdAt: new Date().toISOString(),
    };

    const store = ensureStore();
    store.reservations.unshift(enquiry);
    writeStore(store);

    res.status(201).json({
      enquiry,
      message: 'Your table enquiry has been received and forwarded to our hospitality team for confirmation.',
    });
  });

  app.get('/api/reservations', (req, res) => {
    if (!isAuthorizedManager(req)) {
      res.status(401).json({ error: 'Valid management passcode required.' });
      return;
    }
    const store = ensureStore();
    res.json({ enquiries: store.reservations });
  });

  app.patch('/api/reservations/:id', (req, res) => {
    if (!isAuthorizedManager(req)) {
      res.status(401).json({ error: 'Valid management passcode required.' });
      return;
    }
    const { id } = req.params;
    const nextStatus = req.body?.status;
    if (!['pending_confirmation', 'confirmed_by_staff', 'declined'].includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const store = ensureStore();
    const idx = store.reservations.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Reservation enquiry not found.' });
      return;
    }
    store.reservations[idx] = { ...store.reservations[idx], status: nextStatus };
    writeStore(store);
    res.json({ enquiry: store.reservations[idx] });
  });

  // Verify manager passcode endpoint
  app.post('/api/manager/verify', (req, res) => {
    const pin = sanitizeText(req.body?.pin, 30);
    if (pin === MANAGER_PIN) {
      res.json({ ok: true });
    } else {
      res.status(401).json({ error: 'Incorrect management passcode.' });
    }
  });

  // General Contact Enquiry API
  app.post('/api/contact', (req, res) => {
    const name = sanitizeText(req.body?.name, 80);
    const phone = sanitizeText(req.body?.phone, 24);
    const email = sanitizeText(req.body?.email, 120);
    const subject = sanitizeText(req.body?.subject, 120) || 'General Enquiry';
    const message = sanitizeText(req.body?.message, 800);

    if (!name || !phone || !message) {
      res.status(400).json({ error: 'Please provide your name, phone number, and message.' });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    const contact: ContactEnquiry = {
      id: `cnt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      phone,
      email: email || undefined,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    const store = ensureStore();
    store.contacts.unshift(contact);
    writeStore(store);

    res.status(201).json({
      contact,
      message: 'Thank you. Your message has been delivered to Landmark Dine & Bar.',
    });
  });

  app.get('/api/contact', (req, res) => {
    if (!isAuthorizedManager(req)) {
      res.status(401).json({ error: 'Valid management passcode required.' });
      return;
    }
    const store = ensureStore();
    res.json({ enquiries: store.contacts });
  });

  // Vite dev middleware or production static files
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Landmark Dine & Bar server running on port ${PORT}`);
  });
}

startServer();
