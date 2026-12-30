import { BRAND } from '../config/brand';
import type { MacAppId } from './MacOsMiniApps';

interface MacOsDockProps {
  activeApp: MacAppId;
  windowState: 'open' | 'minimized' | 'closed' | 'maximized';
  onOpenApp: (app: MacAppId) => void;
}

export function MacOsDock({ activeApp, windowState, onOpenApp }: MacOsDockProps) {
  return (
    <div className="flex justify-center pb-1.5 shrink-0">
      <div className="inline-flex items-end gap-1.5 px-2 py-1 rounded-[12px] bg-white/40 backdrop-blur-xl border border-white/55 shadow-[0_8px_22px_rgba(7,16,26,0.28),inset_0_1px_0_rgba(255,255,255,0.65)]">
        {/* 1. Finder */}
        <button
          type="button"
          onClick={() => onOpenApp('finder')}
          aria-label="Open Finder"
          className="group/dock relative flex flex-col items-center cursor-pointer"
        >
          <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
            Finder
          </span>
          <svg
            viewBox="0 0 36 36"
            className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="finderBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#42B0FF" />
                <stop offset="100%" stopColor="#1B75E8" />
              </linearGradient>
              <linearGradient id="finderWhite" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#DCE8F8" />
              </linearGradient>
            </defs>
            <rect width="36" height="36" rx="8" fill="url(#finderWhite)" />
            <path d="M0 8C0 3.58 3.58 0 8 0H19.5C17.2 8 15.8 14.5 16.5 21H20.5C19.8 26.5 19.5 31.5 19.5 36H8C3.58 36 0 32.42 0 28V8Z" fill="url(#finderBlue)" />
            <rect x="10.5" y="11" width="2.2" height="5" rx="1.1" fill="#0B1D36" />
            <rect x="23.3" y="11" width="2.2" height="5" rx="1.1" fill="#0B1D36" />
            <path d="M9.5 23.5C12.5 27.2 23.5 27.2 26.5 23.5" fill="none" stroke="#0B1D36" strokeWidth="2.1" strokeLinecap="round" />
          </svg>
          <span
            className={`size-[3px] rounded-full mt-0.5 ${
              activeApp === 'finder' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-ink/40'
            }`}
          />
        </button>

        {/* 2. Safari */}
        <button
          type="button"
          onClick={() => onOpenApp('planpanther')}
          aria-label="Open Safari PlanPanther"
          className="group/dock relative flex flex-col items-center cursor-pointer"
        >
          <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
            Safari
          </span>
          <svg
            viewBox="0 0 36 36"
            className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="safariDial" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3CC4FF" />
                <stop offset="100%" stopColor="#1676F3" />
              </linearGradient>
            </defs>
            <rect width="36" height="36" rx="8" fill="#FFFFFF" />
            <circle cx="18" cy="18" r="14" fill="url(#safariDial)" />
            <circle cx="18" cy="18" r="12.2" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.9" strokeDasharray="1.2 2.6" />
            <polygon points="25.5,10.5 19.8,19.8 16.2,16.2" fill="#FF453A" />
            <polygon points="10.5,25.5 16.2,16.2 19.8,19.8" fill="#FFFFFF" />
            <circle cx="18" cy="18" r="1.4" fill="#E5E7EB" />
          </svg>
          <span
            className={`size-[3px] rounded-full mt-0.5 ${
              activeApp === 'planpanther' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
            }`}
          />
        </button>

        {/* 3. Messages */}
        <button
          type="button"
          onClick={() => onOpenApp('messages')}
          aria-label="Open Messages"
          className="group/dock relative flex flex-col items-center cursor-pointer"
        >
          <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
            Messages
          </span>
          <svg
            viewBox="0 0 36 36"
            className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="msgGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#65F278" />
                <stop offset="100%" stopColor="#1EC944" />
              </linearGradient>
            </defs>
            <rect width="36" height="36" rx="8" fill="url(#msgGreen)" />
            <path d="M18 8.5C11.9 8.5 7 12.6 7 17.7c0 2.7 1.4 5.2 3.6 6.8-.3 1.7-1.2 3.1-2.1 4 2.3-.1 4.6-.9 6.2-2.1 1 .3 2.1.5 3.3.5 6.1 0 11-4.1 11-9.2S24.1 8.5 18 8.5Z" fill="#FFFFFF" />
          </svg>
          <span
            className={`size-[3px] rounded-full mt-0.5 ${
              activeApp === 'messages' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
            }`}
          />
        </button>

        {/* 4. Mail */}
        <button
          type="button"
          onClick={() => onOpenApp('mail')}
          aria-label="Open Mail"
          className="group/dock relative flex flex-col items-center cursor-pointer"
        >
          <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
            Mail
          </span>
          <svg
            viewBox="0 0 36 36"
            className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mailBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3BB3FF" />
                <stop offset="100%" stopColor="#1B66F0" />
              </linearGradient>
            </defs>
            <rect width="36" height="36" rx="8" fill="url(#mailBlue)" />
            <rect x="6.5" y="10.5" width="23" height="15" rx="2.4" fill="#FFFFFF" />
            <path d="M7.5 11.5L18 19.2L28.5 11.5" fill="none" stroke="#1B66F0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span
            className={`size-[3px] rounded-full mt-0.5 ${
              activeApp === 'mail' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
            }`}
          />
        </button>

        {/* 5. Calendar */}
        <button
          type="button"
          onClick={() => onOpenApp('calendar')}
          aria-label="Open Calendar"
          className="group/dock relative flex flex-col items-center cursor-pointer"
        >
          <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
            Calendar
          </span>
          <svg
            viewBox="0 0 36 36"
            className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="8" fill="#FFFFFF" />
            <path d="M0 8C0 3.58 3.58 0 8 0H28C32.42 0 36 3.58 36 8V12H0V8Z" fill="#FF3B30" />
            <text x="18" y="9.2" textAnchor="middle" fontFamily="Barlow, sans-serif" fontSize="6.5" fontWeight="700" fill="#FFFFFF">TUE</text>
            <text x="18" y="28" textAnchor="middle" fontFamily="Barlow, sans-serif" fontSize="16" fontWeight="700" fill="#1C1C1E">19</text>
          </svg>
          <span
            className={`size-[3px] rounded-full mt-0.5 ${
              activeApp === 'calendar' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
            }`}
          />
        </button>

        {/* 6. Notes */}
        <button
          type="button"
          onClick={() => onOpenApp('notes')}
          aria-label="Open Notes"
          className="group/dock relative flex flex-col items-center cursor-pointer"
        >
          <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
            Notes
          </span>
          <svg
            viewBox="0 0 36 36"
            className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="8" fill="#FFFFFF" />
            <path d="M0 8C0 3.58 3.58 0 8 0H28C32.42 0 36 3.58 36 8V11.5H0V8Z" fill="#FFCC00" />
            <line x1="0" y1="12.5" x2="36" y2="12.5" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2 1.5" />
            <line x1="5" y1="18.5" x2="31" y2="18.5" stroke="#E5E7EB" strokeWidth="1.2" />
            <line x1="5" y1="24" x2="31" y2="24" stroke="#E5E7EB" strokeWidth="1.2" />
            <line x1="5" y1="29.5" x2="24" y2="29.5" stroke="#E5E7EB" strokeWidth="1.2" />
          </svg>
          <span
            className={`size-[3px] rounded-full mt-0.5 ${
              activeApp === 'notes' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
            }`}
          />
        </button>

        {/* macOS Dock Vertical Divider */}
        <span className="w-px h-5 bg-black/20 mx-0.5 mb-1.5" aria-hidden="true" />

        {/* 7. PlanPanther (Active App) */}
        <button
          type="button"
          onClick={() => onOpenApp('planpanther')}
          aria-label={`Open ${BRAND.name}`}
          className="group/dock relative flex flex-col items-center cursor-pointer"
        >
          <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
            {BRAND.name}
          </span>
          <div className="size-6 rounded-[6px] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.28)] flex items-center justify-center p-0.5 overflow-hidden transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115">
            <img
              src={BRAND.logos.stacked.src}
              alt=""
              width={24}
              height={24}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="w-full h-auto object-contain"
            />
          </div>
          <span
            className={`size-[3px] rounded-full mt-0.5 ${
              activeApp === 'planpanther' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
            }`}
          />
        </button>

        {/* 8. Takeoffs Folder */}
        <button
          type="button"
          onClick={() => onOpenApp('finder')}
          aria-label="Open Takeoffs Folder"
          className="group/dock relative flex flex-col items-center cursor-pointer"
        >
          <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
            Takeoffs
          </span>
          <svg
            viewBox="0 0 36 36"
            className="size-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.24)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="macFolderFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6EC6FF" />
                <stop offset="100%" stopColor="#2687E8" />
              </linearGradient>
            </defs>
            <path d="M3 9.5C3 7.8 4.4 6.5 6 6.5H13.2C14.3 6.5 15.2 7.1 15.8 8L17.2 10H30C31.7 10 33 11.3 33 13V28C33 29.7 31.7 31 30 31H6C4.3 31 3 29.7 3 28V9.5Z" fill="#3B9DF2" />
            <rect x="3" y="12" width="30" height="19" rx="3.2" fill="url(#macFolderFront)" />
            <path d="M18 17v7m0 0-3-3m3 3 3-3" fill="none" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="size-[3px] rounded-full bg-transparent mt-0.5" />
        </button>
      </div>
    </div>
  );
}
