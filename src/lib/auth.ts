import { betterAuth } from 'better-auth';
import { MongoClient } from 'mongodb';
import { mongodbAdapter } from '@better-auth/mongo-adapter';

const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db('news-bangla-24');

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      prompt: 'select_account',
    },
    facebook: {
      clientId: process.env.FACEBOOK_ID as string,
      clientSecret: process.env.FACEBOOK_APP_SECRET as string,
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
});
