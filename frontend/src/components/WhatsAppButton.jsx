import { siteConfig, whatsappLink } from '../config/site.js';

/** Floating WhatsApp button. Routes to /contact until a real number is configured. */
export default function WhatsAppButton() {
  const configured = Boolean(siteConfig.whatsappNumber);
  return (
    <a
      href={whatsappLink()}
      {...(configured ? { target: '_blank', rel: 'noreferrer' } : {})}
      aria-label={configured ? 'Chat with TradZone on WhatsApp' : 'Enquire via the contact form'}
      title={configured ? 'Chat on WhatsApp' : 'Enquire now'}
      className="group fixed bottom-5 right-5 z-50 flex items-center rounded-full bg-[#1FAF7A] p-3.5 text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-[#15885E] focus:outline-none focus-visible:ring-4 focus-visible:ring-orange/40 sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.79h-.01a9.77 9.77 0 0 1-4.98-1.37l-.36-.21-3.7.97 1-3.6-.23-.37a9.77 9.77 0 1 1 8.28 4.58m0-21.54A11.75 11.75 0 0 0 .3 12.05c0 2.07.54 4.1 1.56 5.88L.2 23.82l6.05-1.59a11.7 11.7 0 0 0 5.79 1.48h.01c6.48 0 11.75-5.27 11.75-11.75S18.53.21 12.05.25" transform="scale(.95) translate(.6,.4)"/>
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:ml-2 group-hover:max-w-[160px]">
        {configured ? 'Chat with us' : 'Enquire now'}
      </span>
    </a>
  );
}
