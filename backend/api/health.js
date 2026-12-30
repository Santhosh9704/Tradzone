// Vercel serverless entry point for GET /api/health.
import { requestHandler } from '../src/app.js';

export default function handler(req, res) {
  return requestHandler(req, res);
}
