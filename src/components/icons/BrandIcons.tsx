import { useId, type ReactNode } from 'react';

export interface ToolIconMeta {
  name: string;
  tileBg: string;
  tileShadow: string;
  icon: ReactNode;
}

export function MetaIcon({ className = 'h-6 w-6' }: { className?: string }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="4" y1="24" x2="32" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0064E0" />
          <stop offset="50%" stopColor="#0081FB" />
          <stop offset="100%" stopColor="#00A3FF" />
        </linearGradient>
      </defs>
      <path
        d="M8.6 24.5C5.9 24.5 4.2 22.1 4.2 18.8C4.2 14.3 6.9 10.6 10.6 10.6C13.6 10.6 15.6 12.8 17.8 16.5L18.4 17.6C20.9 21.8 22.5 24.5 25.9 24.5C28.8 24.5 31.8 21.9 31.8 17.8C31.8 13.7 29.2 10.6 25.7 10.6C23.1 10.6 21.3 12.4 19.6 15.1"
        stroke={`url(#${gradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 20.8C14.6 23.2 12.3 24.5 8.6 24.5"
        stroke="#0064E0"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#0A66C2" />
      <circle cx="11.2" cy="11.5" r="2.2" fill="#FFFFFF" />
      <rect x="9.2" y="15.4" width="4" height="11.6" rx="0.8" fill="#FFFFFF" />
      <path
        d="M16.2 15.4H20V17.1C20.8 15.9 22.3 15.1 24.1 15.1C27.4 15.1 28.8 17.3 28.8 20.9V27H24.8V21.5C24.8 19.7 24.2 18.6 22.6 18.6C21 18.6 20.2 19.7 20.2 21.5V27H16.2V15.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#1877F2" />
      <path
        d="M23.2 19.6L24 14.8H19.4V11.8C19.4 10.4 20.1 9.1 22.3 9.1H24.3V5C24.3 5 22.4 4.7 20.6 4.7C16.8 4.7 14.3 7 14.3 11.1V14.8H10.2V19.6H14.3V31.3H19.4V19.6H23.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FacebookAdsIcon({ className = 'h-6 w-6' }: { className?: string }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0081FB" />
          <stop offset="100%" stopColor="#0052CC" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="9" fill={`url(#${gradId})`} />
      <path
        d="M11 21.5V14.5L23.5 9.8V26.2L11 21.5Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
      />
      <rect x="8" y="14.5" width="3.5" height="7" rx="1.2" fill="#B6DCFF" />
      <path
        d="M12.2 22.2L14 27.2C14.3 28 15.2 28.4 16 28.1C16.8 27.8 17.2 26.9 16.9 26.1L15.4 22.2"
        fill="#B6DCFF"
      />
      <path
        d="M26.5 14.2C27.9 15.1 28.6 16.5 28.6 18C28.6 19.5 27.9 20.9 26.5 21.8"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NotionIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.8 7.6C8.1 8.6 8.6 8.5 11.1 8.3L26.8 7.3C27.4 7.3 26.9 6.6 26.7 6.5L23.9 4.6C23.3 4.2 22.5 3.7 20.9 3.8L5.9 4.9C5.3 5 5.2 5.4 5.5 5.7L6.8 7.6Z"
        fill="#FFFFFF"
        stroke="#191919"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M7.6 10.6V29.5C7.6 30.6 8.2 31 9.5 30.9L28.6 29.8C29.9 29.7 30.2 28.9 30.2 28V9.4C30.2 8.5 29.8 8 28.8 8.1L9.2 9.2C8.2 9.3 7.6 9.6 7.6 10.6Z"
        fill="#FFFFFF"
        stroke="#191919"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 13.8L16.3 13.5L22.3 23.1V13.1L25.4 12.9V26.4L21.9 26.6L15.4 16.5V27L12.2 27.2V13.8Z"
        fill="#191919"
      />
    </svg>
  );
}

export function WordIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="6" width="21" height="24" rx="2.5" fill="#41A5EE" />
      <rect x="10" y="12" width="21" height="6" fill="#2B7CD3" />
      <rect x="10" y="18" width="21" height="6" fill="#185ABD" />
      <rect x="10" y="24" width="21" height="6" rx="1.5" fill="#103F91" />
      <rect x="4" y="10" width="16" height="16" rx="2.5" fill="#185ABD" />
      <path
        d="M7.6 13.6H9.6L10.8 19.6L12.3 13.6H13.9L15.4 19.6L16.6 13.6H18.5L16.3 22.4H14.5L13.1 16.8L11.7 22.4H9.9L7.6 13.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function PowerPointIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="20.5" cy="18" r="11.5" fill="#D24726" />
      <path d="M20.5 6.5A11.5 11.5 0 0 1 32 18H20.5V6.5Z" fill="#F39268" />
      <path d="M20.5 6.5A11.5 11.5 0 0 0 9 18H20.5V6.5Z" fill="#ED6C47" />
      <rect x="4" y="10" width="16" height="16" rx="2.5" fill="#C43E1C" />
      <path
        d="M9 13.5H12.7C14.7 13.5 15.9 14.6 15.9 16.5C15.9 18.4 14.6 19.5 12.6 19.5H11V22.5H9V13.5ZM11 17.8H12.4C13.3 17.8 13.9 17.3 13.9 16.5C13.9 15.7 13.3 15.2 12.4 15.2H11V17.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ExcelIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="6" width="21" height="24" rx="2.5" fill="#33C481" />
      <rect x="10" y="12" width="21" height="6" fill="#21A366" />
      <rect x="10" y="18" width="21" height="6" fill="#107C41" />
      <rect x="10" y="24" width="21" height="6" rx="1.5" fill="#185C37" />
      <rect x="4" y="10" width="16" height="16" rx="2.5" fill="#107C41" />
      <path
        d="M8.5 13.6H10.7L12 16.5L13.3 13.6H15.5L13.1 17.9L15.7 22.4H13.4L12 19.3L10.6 22.4H8.3L10.9 17.9L8.5 13.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ClaudeIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <g stroke="#D97757" strokeWidth="2.9" strokeLinecap="round">
        <line x1="18" y1="5" x2="18" y2="31" />
        <line x1="6.7" y1="11.5" x2="29.3" y2="24.5" />
        <line x1="29.3" y1="11.5" x2="6.7" y2="24.5" />
        <line x1="11.5" y1="6.7" x2="24.5" y2="29.3" />
        <line x1="24.5" y1="6.7" x2="11.5" y2="29.3" />
        <line x1="5" y1="18" x2="31" y2="18" />
      </g>
      <circle cx="18" cy="18" r="3.4" fill="#D97757" />
    </svg>
  );
}

export function ChatGptIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#10A37F" />
      <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8.5C21.2 8.5 23.8 11.1 23.8 14.3V17.4L19.1 20.1" />
        <path d="M26.2 13.2C27.8 16 26.8 19.6 24 21.2L21.3 22.8L16.6 20.1" />
        <path d="M26.2 22.8C24.6 25.6 21 26.5 18.2 24.9L15.5 23.3V17.9" />
        <path d="M18 27.5C14.8 27.5 12.2 24.9 12.2 21.7V18.6L16.9 15.9" />
        <path d="M9.8 22.8C8.2 20 9.2 16.4 12 14.8L14.7 13.2L19.4 15.9" />
        <path d="M9.8 13.2C11.4 10.4 15 9.5 17.8 11.1L20.5 12.7V18.1" />
      </g>
    </svg>
  );
}

export function GoogleAiStudioIcon({ className = 'h-6 w-6' }: { className?: string }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="5" y1="6" x2="31" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="52%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#00A67E" />
        </linearGradient>
      </defs>
      <path
        d="M18 4.5C18.6 12.4 23.6 17.4 31.5 18C23.6 18.6 18.6 23.6 18 31.5C17.4 23.6 12.4 18.6 4.5 18C12.4 17.4 17.4 12.4 18 4.5Z"
        fill={`url(#${gradId})`}
      />
      <circle cx="26.5" cy="9.5" r="2.2" fill="#4285F4" />
    </svg>
  );
}

export function CapCutIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#111111" />
      <path
        d="M8.5 12.2L27.5 23.6M8.5 23.8L27.5 12.4"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M8.5 12.2V14.8L14.2 18L8.5 21.2V23.8"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function getToolIcon(name: string): ToolIconMeta {
  switch (name) {
    case 'Meta Business Suite':
      return {
        name,
        tileBg: '#FFFFFF',
        tileShadow: '0 14px 32px -12px rgba(0, 129, 251, 0.35)',
        icon: <MetaIcon className="h-7 w-7" />,
      };
    case 'LinkedIn':
      return {
        name,
        tileBg: '#0A66C2',
        tileShadow: '0 16px 34px -12px rgba(10, 102, 194, 0.45)',
        icon: <LinkedInIcon className="h-full w-full" />,
      };
    case 'Facebook':
      return {
        name,
        tileBg: '#1877F2',
        tileShadow: '0 16px 34px -12px rgba(24, 119, 242, 0.45)',
        icon: <FacebookIcon className="h-full w-full" />,
      };
    case 'Facebook Ads':
      return {
        name,
        tileBg: '#0064E0',
        tileShadow: '0 16px 34px -12px rgba(0, 100, 224, 0.42)',
        icon: <FacebookAdsIcon className="h-full w-full" />,
      };
    case 'Notion':
      return {
        name,
        tileBg: '#FFFFFF',
        tileShadow: '0 14px 30px -12px rgba(17, 22, 19, 0.22)',
        icon: <NotionIcon className="h-7 w-7" />,
      };
    case 'Microsoft Word':
      return {
        name,
        tileBg: '#FFFFFF',
        tileShadow: '0 14px 30px -12px rgba(24, 90, 189, 0.35)',
        icon: <WordIcon className="h-7 w-7" />,
      };
    case 'Microsoft PowerPoint':
      return {
        name,
        tileBg: '#FFFFFF',
        tileShadow: '0 14px 30px -12px rgba(196, 62, 28, 0.35)',
        icon: <PowerPointIcon className="h-7 w-7" />,
      };
    case 'Microsoft Excel':
      return {
        name,
        tileBg: '#FFFFFF',
        tileShadow: '0 14px 30px -12px rgba(16, 124, 65, 0.35)',
        icon: <ExcelIcon className="h-7 w-7" />,
      };
    case 'Claude AI':
      return {
        name,
        tileBg: '#FFF7F4',
        tileShadow: '0 16px 34px -12px rgba(217, 119, 87, 0.38)',
        icon: <ClaudeIcon className="h-7 w-7" />,
      };
    case 'ChatGPT':
      return {
        name,
        tileBg: '#10A37F',
        tileShadow: '0 16px 34px -12px rgba(16, 163, 127, 0.44)',
        icon: <ChatGptIcon className="h-full w-full" />,
      };
    case 'Google AI Studio':
      return {
        name,
        tileBg: '#FFFFFF',
        tileShadow: '0 14px 32px -12px rgba(66, 133, 244, 0.35)',
        icon: <GoogleAiStudioIcon className="h-7 w-7" />,
      };
    case 'CapCut':
      return {
        name,
        tileBg: '#111111',
        tileShadow: '0 16px 34px -12px rgba(17, 17, 17, 0.4)',
        icon: <CapCutIcon className="h-full w-full" />,
      };
    default:
      return {
        name,
        tileBg: '#FFFFFF',
        tileShadow: '0 14px 30px -12px rgba(17, 22, 19, 0.18)',
        icon: <span className="font-display text-sm font-bold text-[#008A33]">{name.slice(0, 2)}</span>,
      };
  }
}
