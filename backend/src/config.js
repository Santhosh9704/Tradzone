// Backend configuration — values come from environment variables only.
// Copy .env.example to .env and adjust. Never hardcode secrets here.
export const config = {
  port: Number(process.env.PORT) || 5000,
  host: process.env.HOST || '127.0.0.1',
  env: process.env.NODE_ENV || 'development',
  // Comma-separated list of allowed frontend origins (CORS), e.g. http://localhost:5173
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
};
