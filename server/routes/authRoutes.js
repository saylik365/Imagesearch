import express from 'express';
import passport from 'passport';
import '../config/passport.js';
const router = express.Router();

// start Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// callback
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    const redirectTo = process.env.CLIENT_URL
      ? `${process.env.CLIENT_URL}/home`
      : 'http://localhost:3000/home';
    res.redirect(redirectTo);
  }
);

router.get('/logout', (req, res) => {
  req.logout(() => {});
  res.redirect(process.env.CLIENT_URL || 'http://localhost:3000');
});

router.get('/user', (req, res) => {
  if (!req.user) return res.status(401).json({ ok: false, message: 'Not authenticated' });
  res.json({ ok: true, user: req.user });
});

export default router;
