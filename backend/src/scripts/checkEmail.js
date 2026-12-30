// Diagnostic: check SMTP environment configuration and connectivity without
// sending an email or printing secrets. Run with `npm run check:email`.
import { config } from '../config.js';
import {
  getMissingEmailConfig,
  verifyEmailConnection,
  EmailConfigError,
} from '../services/emailService.js';

const mask = (value) => (value ? `<set, ${value.length} chars>` : '<empty>');

console.log('TradZone email configuration check');
console.log('  Receiver (ENQUIRY_RECEIVER_EMAIL):', config.enquiryReceiverEmail || '<empty>');
console.log('  Sender   (EMAIL_FROM):            ', config.smtp.from || '<empty>');
console.log('  SMTP host/port/secure:            ', `${config.smtp.host || '<empty>'}:${config.smtp.port} secure=${config.smtp.secure}`);
console.log('  SMTP_USER:                        ', config.smtp.user || '<empty>');
console.log('  SMTP_PASS:                        ', mask(config.smtp.pass));
console.log('  .env loaded from:                  backend/.env (if present)');

const missing = getMissingEmailConfig();
if (missing.length) {
  console.error(`\nNOT CONFIGURED — missing or incomplete: ${missing.join(', ')}`);
  console.error('Fill these variables in backend/.env (see backend/.env.example) and restart the backend.');
  process.exit(1);
}

try {
  const target = await verifyEmailConnection();
  console.log(`\nSMTP connection + authentication OK (${target.host}:${target.port}, secure=${target.secure}).`);
} catch (err) {
  if (err instanceof EmailConfigError) {
    console.error(`\nCONFIG ERROR: ${err.message}`);
  } else {
    console.error(`\nSMTP CHECK FAILED: ${err?.code || err?.name || 'Error'} — ${err?.message || 'unknown error'}`);
    if (err?.responseCode) console.error(`  SMTP response code: ${err.responseCode}`);
  }
  process.exit(1);
}
