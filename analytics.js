/**
 * Vercel Web Analytics Initialization
 * This module initializes Vercel Analytics for the Wayang AR application
 */
import { inject } from '@vercel/analytics';

// Initialize Vercel Web Analytics
inject({
  mode: 'auto', // Automatically detects development vs production
  debug: false,  // Set to true for debugging analytics events
});

console.log('Vercel Web Analytics initialized');
