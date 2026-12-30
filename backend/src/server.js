import { createApp } from './app.js';
import { config } from './config.js';
import { isEmailConfigured, getMissingEmailConfig } from './services/emailService.js';

const server = createApp();

server.listen(config.port, config.host, () => {
  console.log(`Tradzone API listening on http://${config.host}:${config.port} (${config.env})`);
  console.log(`Health check:  http://${config.host}:${config.port}/api/health`);
  console.log(`Enquiries:     POST http://${config.host}:${config.port}/api/enquiries`);
  if (isEmailConfigured()) {
    console.log(`Email:         configured via SMTP ${config.smtp.host}:${config.smtp.port} → ${config.enquiryReceiverEmail}`);
  } else {
    console.warn(`Email:         NOT configured — missing ${getMissingEmailConfig().join(', ')} (see backend/.env.example)`);
  }
});
