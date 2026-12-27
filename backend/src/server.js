import { createApp } from './app.js';
import { config } from './config.js';

const server = createApp();

server.listen(config.port, config.host, () => {
  console.log(`Tradzone API listening on http://${config.host}:${config.port} (${config.env})`);
  console.log(`Health check:  http://${config.host}:${config.port}/api/health`);
});
