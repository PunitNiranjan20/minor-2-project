import dotenv from "dotenv";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import path from "path";
import { fileURLToPath } from "url";

import User from "../models/User.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  throw new Error(
    "Google OAuth env missing. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in backend/.env",
  );
}

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
      userProfileURL: "https://openidconnect.googleapis.com/v1/userinfo",
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const googleId = profile.id || profile._json?.sub || null;
        const email = profile.emails?.[0]?.value;
        if (!email) {
          return done(new Error("Google account does not provide an email"), null);
        }

        let user = await User.findOne({ email });
        if (!user && googleId) {
          user = await User.findOne({ googleId });
        }

        if (!user) {
          user = await User.create({
            name: profile.displayName || "Google User",
            email,
            googleId,
          });
        } else if (!user.googleId && googleId) {
          user.googleId = googleId;
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    },
  ),
);
