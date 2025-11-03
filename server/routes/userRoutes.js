import express from 'express';
import Search from '../models/Search.js';
const router = express.Router();

const ensureAuth = (req, res, next) => {
  if (req.user) return next();
  return res.status(401).json({ ok: false, message: 'Unauthorized' });
};

router.get('/history', ensureAuth, async (req, res) => {
  const history = await Search.find({ userId: req.user._id }).sort({ timestamp: -1 }).limit(100);
  res.json({ ok: true, history });
});

export default router;
