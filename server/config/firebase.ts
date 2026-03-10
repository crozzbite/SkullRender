import admin from 'firebase-admin';
import * as path from 'path';
import { fileURLToPath } from 'url';

export const connectFirebase = () => {
  try {
    const serviceAccountPath = path.resolve(process.cwd(), 'service-account.json');
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccountPath)
    });
    
    console.log('Firebase Admin Initialized');
  } catch (error) {
    console.error('Firebase Admin Error:', error);
    // Non-blocking error for now (allows server to start without keys during dev)
  }
};
