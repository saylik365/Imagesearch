import express from 'express';
import axios from 'axios';
import Search from '../models/Search.js';
const router = express.Router();

const ensureAuth = (req, res, next) => {
  if (req.user) return next();
  return res.status(401).json({ ok: false, message: 'Unauthorized' });
};

router.post('/search', ensureAuth, async (req, res) => {
  try {
    const { term } = req.body;
    if (!term || !term.trim()) return res.status(400).json({ ok: false, message: 'Search term required' });
    await Search.create({ userId: req.user._id, term: term.trim() });

    const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
    if (!unsplashKey) return res.status(500).json({ ok: false, message: 'Unsplash key not configured' });

    const resp = await axios.get('https://api.unsplash.com/search/photos', {
      params: { query: term, per_page: 30 },
      headers: { Authorization: `Client-ID ${unsplashKey}` }
    });

    const results = (resp.data.results || []).map(img => ({
      id: img.id,
      url: img.urls.small,
      full: img.urls.full,
      description: img.alt_description || img.description || ''
    }));

    res.json({ ok: true, term, results });
  } catch (err) {
    console.error(err.message || err);
    res.status(500).json({ ok: false, message: 'Search failed' });
  }
});

router.get('/top-searches', async (req, res) => {
  const top = await Search.aggregate([
    { $group: { _id: '$term', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);
  res.json({ ok: true, top });
});

export default router;
