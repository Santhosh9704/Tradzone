// Vercel serverless entry point for POST /api/enquiries.
import { requestHandler } from '../src/app.js';

export default function handler(req, res) {
  return requestHandler(req, res);
}
