type P = { className?: string };
const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const WhatsAppIcon = ({ className }: P) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
  </svg>
);
export const PhoneIcon = ({ className }: P) => (
  <svg className={className} {...base}><path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /></svg>
);
export const MailIcon = ({ className }: P) => (
  <svg className={className} {...base}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
);
export const LanguagesIcon = ({ className }: P) => (
  <svg className={className} {...base}><path d="M4 6h10M9 4v2c0 4-2 7-5 9M6 10c1 2 3 4 6 5" /><path d="m13 20 4-9 4 9M14.5 17h5" /></svg>
);
export const MoonIcon = ({ className }: P) => (
  <svg className={className} {...base}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
);
export const CalendarIcon = ({ className }: P) => (
  <svg className={className} {...base}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4" /></svg>
);
export const BellIcon = ({ className }: P) => (
  <svg className={className} {...base}><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20a2 2 0 0 0 4 0" /></svg>
);
export const ChatIcon = ({ className }: P) => (
  <svg className={className} {...base}><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 9.5h8M8 12.5h5" /></svg>
);
export const CallbackIcon = ({ className }: P) => (
  <svg className={className} {...base}><path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L15.5 14l4 1.5V19a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1Z" /><path d="M15 3h6v6M21 3l-6 6" /></svg>
);
export const StarIcon = ({ className }: P) => (
  <svg className={className} {...base}><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" /></svg>
);
export const SparkIcon = ({ className }: P) => (
  <svg className={className} {...base}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></svg>
);
export const CheckIcon = ({ className }: P) => (
  <svg className={className} {...base} width="14" height="14" strokeWidth={2}><path d="m5 12 4.5 4.5L19 7" /></svg>
);
export const ChevronIcon = ({ className }: P) => (
  <svg className={className} {...base} strokeWidth={2.4}><path d="m9.5 5.5 6.5 6.5-6.5 6.5" /></svg>
);
