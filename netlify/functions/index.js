/**
 * Netlify Functions - Next.js 15 Handler
 * 
 * This function handles all incoming requests and routes them
 * to the Next.js server-side rendering engine.
 * 
 * Key features:
 * - Routes all requests through Next.js
 * - Handles App Router navigation
 * - Supports API routes
 * - Provides proper caching headers
 */

const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

// Determine if we're in dev or production
const isDev = process.env.NODE_ENV !== 'production';
const nextApp = next({ dev: isDev, dir: '.' });
const handle = nextApp.getRequestHandler();

// Initialize the Next.js app
let server;
let initialized = false;

exports.handler = async (event, context) => {
  // Initialize server once
  if (!initialized) {
    await nextApp.prepare();
    initialized = true;
  }

  // Create Node.js request/response objects
  return new Promise((resolve, reject) => {
    const req = Object.assign(
      new (require('http').IncomingMessage)(),
      {
        url: event.path,
        method: event.httpMethod,
        headers: event.headers || {},
        body: event.body ? Buffer.from(event.body) : undefined,
      }
    );

    const res = Object.assign(
      new (require('http').ServerResponse)(),
      {
        statusCode: 200,
        headers: {},
        write: function(chunk) {
          this.body = (this.body || '') + chunk.toString();
        },
        end: function() {
          resolve({
            statusCode: this.statusCode,
            headers: this.headers,
            body: this.body || '',
            isBase64Encoded: false,
          });
        },
      }
    );

    // Route to Next.js handler
    handle(req, res);
  });
};
