import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/User.js';
import dotenv from 'dotenv';
dotenv.config();

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK || '/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const existing = await User.findOne({ providerId: profile.id });
    if (existing) return done(null, existing);
    const email = profile.emails && profile.emails[0] && profile.emails[0].value;
    const user = await User.create({
      name: profile.displayName,
      email,
      provider: 'google',
      providerId: profile.id
    });
    done(null, user);
  } catch (err) {
    done(err, null);
  }
}));

passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
  try {
    const u = await User.findById(id);
    done(null, u);
  } catch (err) {
    done(err, null);
  }
});
