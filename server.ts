import fs from 'fs';
import path from 'path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { INITIAL_GUESTBOOK, GuestbookEntry } from './src/data/weddingData';
import { RsvpPayload, validateGuestbook, validateRsvp } from './src/utils/validation';

interface RsvpRecord extends RsvpPayload {
  id: string;
  createdAt: string;
}

interface WeddingStoreData {
  rsvps: RsvpRecord[];
  guestbook: GuestbookEntry[];
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'wedding-records.json');

function loadStore(): WeddingStoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<WeddingStoreData>;
      return {
        rsvps: Array.isArray(parsed.rsvps) ? parsed.rsvps : [],
        guestbook:
          Array.isArray(parsed.guestbook) && parsed.guestbook.length > 0
            ? parsed.guestbook
            : [...INITIAL_GUESTBOOK],
      };
    }
  } catch {
    // Fallback to initial store
  }
  return {
    rsvps: [],
    guestbook: [...INITIAL_GUESTBOOK],
  };
}

function saveStore(data: WeddingStoreData): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch {
    // Ignore disk write errors in read-only sandboxes; memory store stays current
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  let store = loadStore();

  app.use(express.json({ limit: '64kb' }));

  // RSVP endpoints
  app.get('/api/rsvp', (_req, res) => {
    res.json({ count: store.rsvps.length });
  });

  app.post('/api/rsvp', (req, res) => {
    const payload = req.body as RsvpPayload;
    const result = validateRsvp(payload);
    if (!result.valid) {
      res.status(400).json({ error: Object.values(result.errors)[0], errors: result.errors });
      return;
    }

    const record: RsvpRecord = {
      fullName: payload.fullName.trim(),
      contact: payload.contact.trim(),
      attending: payload.attending === 'no' ? 'no' : 'yes',
      guestCount: payload.attending === 'no' ? 0 : Math.min(10, Math.max(1, Number(payload.guestCount) || 1)),
      side: payload.side === 'bride' || payload.side === 'groom' ? payload.side : 'both',
      dietaryNote: (payload.dietaryNote || '').trim().slice(0, 200),
      message: (payload.message || '').trim().slice(0, 500),
      id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };

    store.rsvps.unshift(record);
    saveStore(store);

    res.status(201).json({ ok: true, record });
  });

  // Guestbook endpoints
  app.get('/api/guestbook', (_req, res) => {
    res.json({ entries: store.guestbook });
  });

  app.post('/api/guestbook', (req, res) => {
    const { author = '', relation = '', message = '' } = req.body || {};
    const result = validateGuestbook({ author, relation, message });
    if (!result.valid) {
      res.status(400).json({ error: Object.values(result.errors)[0], errors: result.errors });
      return;
    }

    const entry: GuestbookEntry = {
      id: `gb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      author: String(author).trim().slice(0, 80),
      relation: String(relation || 'Khách mời thân thiết').trim().slice(0, 80),
      message: String(message).trim().slice(0, 500),
      createdAt: new Date().toISOString(),
    };

    store.guestbook.unshift(entry);
    saveStore(store);

    res.status(201).json({ ok: true, entry });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Wedding server listening on http://localhost:${port}`);
  });
}

startServer();
