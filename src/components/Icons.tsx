import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement>;

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.62 10.79a15.53 15.53 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
    </svg>
  );
}

export function PhoneCallIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.62 10.79a15.53 15.53 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
      <path d="M14.5 3.25a.75.75 0 0 1 .75-.75A6.25 6.25 0 0 1 21.5 8.75a.75.75 0 0 1-1.5 0A4.75 4.75 0 0 0 15.25 4a.75.75 0 0 1-.75-.75Z" />
      <path d="M14.5 6.75a.75.75 0 0 1 .75-.75A2.75 2.75 0 0 1 18 8.75a.75.75 0 0 1-1.5 0 1.25 1.25 0 0 0-1.25-1.25.75.75 0 0 1-.75-.75Z" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.47 5.22a.75.75 0 0 1 1.06 0l6.25 6.25a.75.75 0 0 1 0 1.06l-6.25 6.25a.75.75 0 1 1-1.06-1.06l4.97-4.97H3.75a.75.75 0 0 1 0-1.5h14.69l-4.97-4.97a.75.75 0 0 1 0-1.06Z" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M7.5 5.25a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-1.5 0V7.06L6.28 18.78a.75.75 0 1 1-1.06-1.06L16.94 6H8.25a.75.75 0 0 1-.75-.75Z" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.28 5.22a.75.75 0 0 1 0 1.06l-11 11a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 1 1 1.06-1.06l3.97 3.97L19.22 5.22a.75.75 0 0 1 1.06 0Z" />
    </svg>
  );
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm4.28 7.53a.75.75 0 0 0-1.06-1.06l-4.47 4.47-1.97-1.97a.75.75 0 1 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l5-5Z"
      />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <rect x="3" y="5" width="18" height="2.25" rx="1" />
      <rect x="3" y="10.875" width="18" height="2.25" rx="1" />
      <rect x="3" y="16.75" width="18" height="2.25" rx="1" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 4a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2h-6v6a1 1 0 1 1-2 0v-6H5a1 1 0 1 1 0-2h6V5a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

export function RotateCcwIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 4a8 8 0 1 1-7.446 10.909.9.9 0 1 1 1.676-.654A6.2 6.2 0 1 0 7.61 7.61L9.5 9.5H3.5V3.5l2.835 2.835A7.97 7.97 0 0 1 12 4Z" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.25c-4.556 0-8.25 3.694-8.25 8.25 0 5.66 6.72 10.46 7.82 11.21a.75.75 0 0 0 .86 0c1.1-.75 7.82-5.55 7.82-11.21 0-4.556-3.694-8.25-8.25-8.25Zm0 11.25a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
      />
    </svg>
  );
}

export function UploadCloudIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.5 19.5a4.5 4.5 0 0 1-.82-8.925A6.002 6.002 0 0 1 18.25 9.75a4.25 4.25 0 0 1-.25 8.5H16v-1.75h2a2.5 2.5 0 0 0 .148-4.996l-1.158-.068-.224-1.138A4.252 4.252 0 0 0 8.39 11.44l-.165 1.087-1.084.198A2.75 2.75 0 0 0 7.5 17.75h.5v1.75h-.5Zm4.5-9.75a.75.75 0 0 1 .53.22l3 3a.75.75 0 1 1-1.06 1.06l-1.72-1.72V20a.75.75 0 0 1-1.5 0v-7.69l-1.72 1.72a.75.75 0 0 1-1.06-1.06l3-3a.75.75 0 0 1 .53-.22Z"
      />
    </svg>
  );
}

export function LoaderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.25a9.75 9.75 0 1 0 9.75 9.75.75.75 0 0 0-1.5 0A8.25 8.25 0 1 1 12 3.75a.75.75 0 0 0 0-1.5Z"
      />
    </svg>
  );
}

export function RadarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.25C6.615 2.25 2.25 6.615 2.25 12S6.615 21.75 12 21.75 21.75 17.385 21.75 12 17.385 2.25 12 2.25Zm0 2.5a7.25 7.25 0 1 0 7.25 7.25A7.25 7.25 0 0 0 12 4.75Zm0 2.75a4.5 4.5 0 1 0 4.5 4.5.75.75 0 0 0-1.5 0 3 3 0 1 1-3-3 .75.75 0 0 0 0-1.5Zm1.75 4.5a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0Zm4.03-5.78a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 1 1-1.06-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
      />
    </svg>
  );
}

export function FileTextIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.5 2.5A1.5 1.5 0 0 0 4 4v16a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 20V8.25L14.25 2.5H5.5Zm8 1.75V9h4.75L13.5 4.25ZM8 12.25a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1-.75-.75Zm0 3.75a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 8 16Zm.75-8.25a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5h-2.5Z"
      />
    </svg>
  );
}

export function RulerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.88 2.47a1.5 1.5 0 0 1 2.12 0l3.53 3.53a1.5 1.5 0 0 1 0 2.12L8.12 21.53a1.5 1.5 0 0 1-2.12 0L2.47 18a1.5 1.5 0 0 1 0-2.12L15.88 2.47Zm-.35 3.18-1.06 1.06 1.77 1.77a.75.75 0 1 1-1.06 1.06l-1.77-1.77-1.41 1.41 1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06-1.42 1.42 1.77 1.77a.75.75 0 1 1-1.06 1.06l-1.77-1.77-1.41 1.41 1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06-1.06 1.06 2.47 2.47 12.35-12.35-2.47-2.47-1.7 1.7Z"
      />
    </svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M9.5 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16.5 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2.5 19.5c0-3.038 3.134-5.5 7-5.5s7 2.462 7 5.5a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1Zm15.5 1h2.5a1 1 0 0 0 1-1c0-2.28-2.01-4.185-4.7-4.65a7.3 7.3 0 0 1 1.2 4.65v1Z" />
    </svg>
  );
}

export function LayersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M11.64 2.58a.75.75 0 0 1 .72 0l9.25 5a.75.75 0 0 1 0 1.32l-9.25 5a.75.75 0 0 1-.72 0l-9.25-5a.75.75 0 0 1 0-1.32l9.25-5Z" />
      <path d="m2.93 12.1 8.71 4.71a.75.75 0 0 0 .72 0l8.71-4.71a.75.75 0 1 1 .72 1.32l-9.07 4.9a1.5 1.5 0 0 1-1.44 0l-9.07-4.9a.75.75 0 1 1 .72-1.32Z" />
      <path d="m2.93 16.1 8.71 4.71a.75.75 0 0 0 .72 0l8.71-4.71a.75.75 0 1 1 .72 1.32l-9.07 4.9a1.5 1.5 0 0 1-1.44 0l-9.07-4.9a.75.75 0 1 1 .72-1.32Z" />
    </svg>
  );
}

export function CalculatorIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.5 2.5A1.5 1.5 0 0 0 4 4v16a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 20V4a1.5 1.5 0 0 0-1.5-1.5h-13ZM7 5.5h10v3.75H7V5.5Zm0 6h2.25v2.25H7V11.5Zm3.875 0h2.25v2.25h-2.25V11.5Zm3.875 0H17v2.25h-2.25V11.5ZM7 15.75h2.25V18H7v-2.25Zm3.875 0h2.25V18h-2.25v-2.25Zm3.875 0H17V18h-2.25v-2.25Z"
      />
    </svg>
  );
}

export function FileSpreadsheetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.5 2.5A1.5 1.5 0 0 0 4 4v16a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 20V8.25L14.25 2.5H5.5Zm8 1.75V9h4.75L13.5 4.25ZM7.5 11.5h4v2.5h-4v-2.5Zm5 0h4v2.5h-4v-2.5Zm-5 3.75h4v2.5h-4v-2.5Zm5 0h4v2.5h-4v-2.5Z"
      />
    </svg>
  );
}

export function MapIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M8.5 3.75 3.45 5.91A.75.75 0 0 0 3 6.6v12.9a.75.75 0 0 0 1.05.69L8.5 18.28V3.75Zm1.5 0v14.53l4 1.97V5.72l-4-1.97Zm5.5 1.97v14.53l5.05-2.16a.75.75 0 0 0 .45-.69V4.5a.75.75 0 0 0-1.05-.69L15.5 5.72Z" />
    </svg>
  );
}

export function BuildingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4 3.5A1.5 1.5 0 0 1 5.5 2h9A1.5 1.5 0 0 1 16 3.5V9h2.5A1.5 1.5 0 0 1 20 10.5V20h1a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5h1V3.5ZM7.5 5.5h2v2h-2v-2Zm4 0h2v2h-2v-2Zm-4 4h2v2h-2v-2Zm4 0h2v2h-2v-2Zm-4 4h2v2h-2v-2Zm4 0h2v2h-2v-2Zm-2.5 4h2V20H9v-2.5Zm7.5-6h1.5v2H16.5v-2Zm0 4h1.5v2H16.5v-2Z"
      />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.5 3a7.5 7.5 0 1 0 4.65 13.38l4.49 4.49a1 1 0 0 0 1.42-1.42l-4.49-4.49A7.5 7.5 0 0 0 10.5 3Zm-5.5 7.5a5.5 5.5 0 1 1 11 0 5.5 5.5 0 0 1-11 0Z"
      />
    </svg>
  );
}

export function MonitorIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.75 3.5A2.25 2.25 0 0 0 2.5 5.75v9.5A2.25 2.25 0 0 0 4.75 17.5h5.5v1.75H8.25a.75.75 0 0 0 0 1.5h7.5a.75.75 0 0 0 0-1.5h-2V17.5h5.5a2.25 2.25 0 0 0 2.25-2.25v-9.5A2.25 2.25 0 0 0 19.25 3.5H4.75ZM4 5.75c0-.414.336-.75.75-.75h14.5c.414 0 .75.336.75.75v9.5a.75.75 0 0 1-.75.75H4.75a.75.75 0 0 1-.75-.75v-9.5Z" />
    </svg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.2 14.35A8.25 8.25 0 0 1 9.65 3.8a.75.75 0 0 0-.92-.98A9.75 9.75 0 1 0 21.18 15.27a.75.75 0 0 0-.98-.92Z" />
    </svg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 7.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5ZM12 2.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 12 2.5Zm0 16.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V20a.75.75 0 0 1 .75-.75ZM4.22 4.22a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06L4.22 5.28a.75.75 0 0 1 0-1.06Zm13.44 13.44a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06ZM2.5 12a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 2.5 12Zm16.75 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5H20a.75.75 0 0 1-.75-.75ZM4.22 19.78a.75.75 0 0 1 0-1.06l1.06-1.06a.75.75 0 1 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06 0Zm13.44-13.44a.75.75 0 0 1 0-1.06l1.06-1.06a.75.75 0 1 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06 0Z" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M5.47 8.47a.75.75 0 0 1 1.06 0L12 13.94l5.47-5.47a.75.75 0 1 1 1.06 1.06l-6 6a.75.75 0 0 1-1.06 0l-6-6a.75.75 0 0 1 0-1.06Z" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M15.53 5.47a.75.75 0 0 1 0 1.06L10.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06l-6-6a.75.75 0 0 1 0-1.06l6-6a.75.75 0 0 1 1.06 0Z" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M8.47 5.47a.75.75 0 0 1 1.06 0l6 6a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06L13.94 12 8.47 6.53a.75.75 0 0 1 0-1.06Z" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M10.53 5.22a.75.75 0 0 0-1.06 0l-6.25 6.25a.75.75 0 0 0 0 1.06l6.25 6.25a.75.75 0 1 0 1.06-1.06L5.56 12.75h14.69a.75.75 0 0 0 0-1.5H5.56l4.97-4.97a.75.75 0 0 0 0-1.06Z" />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.53 3.22a.75.75 0 0 0-1.06 0l-6.25 6.25a.75.75 0 0 0 1.06 1.06l4.97-4.97v14.69a.75.75 0 0 0 1.5 0V5.56l4.97 4.97a.75.75 0 1 0 1.06-1.06l-6.25-6.25Z" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7 2.25a.75.75 0 0 1 .75.75v1h8.5V3a.75.75 0 0 1 1.5 0v1h1.75A1.5 1.5 0 0 1 21 5.5v14a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-14A1.5 1.5 0 0 1 4.5 4h1.75V3A.75.75 0 0 1 7 2.25ZM4.5 9.5v10h15v-10h-15Zm3 2.5h3v3h-3v-3Z"
      />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.5 1.65a8.26 8.26 0 0 0-5.63 4.85h3.55c.46-1.97 1.19-3.67 2.08-4.85Zm3 0c.89 1.18 1.62 2.88 2.08 4.85h3.55a8.26 8.26 0 0 0-5.63-4.85ZM12 4.35c-.86 1.15-1.58 2.75-2 4.4h4c-.42-1.65-1.14-3.25-2-4.4Zm-7.63 5.9a8.29 8.29 0 0 0 0 3.5h3.74a17.4 17.4 0 0 1 0-3.5H4.37Zm5.25 0a15.8 15.8 0 0 0 0 3.5h4.76a15.8 15.8 0 0 0 0-3.5H9.62Zm6.27 0a17.4 17.4 0 0 1 0 3.5h3.74a8.29 8.29 0 0 0 0-3.5h-3.74Zm-11.02 5a8.26 8.26 0 0 0 5.63 4.85c-.89-1.18-1.62-2.88-2.08-4.85H4.87Zm5.13 0c.42 1.65 1.14 3.25 2 4.4.86-1.15 1.58-2.75 2-4.4h-4Zm5.58 0c-.46 1.97-1.19 3.67-2.08 4.85a8.26 8.26 0 0 0 5.63-4.85h-3.55Z"
      />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006Z" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z" />
    </svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 3.25a.75.75 0 0 1 .75.75v9.19l2.72-2.72a.75.75 0 1 1 1.06 1.06l-4 4a.75.75 0 0 1-1.06 0l-4-4a.75.75 0 0 1 1.06-1.06l2.72 2.72V4A.75.75 0 0 1 12 3.25Z" />
      <path d="M5 16.25a.75.75 0 0 1 .75.75v1.5c0 .69.56 1.25 1.25 1.25h10c.69 0 1.25-.56 1.25-1.25V17a.75.75 0 0 1 1.5 0v1.5A2.75 2.75 0 0 1 17 21.25H7A2.75 2.75 0 0 1 4.25 18.5V17a.75.75 0 0 1 .75-.75Z" />
    </svg>
  );
}

export function PencilIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.86 3.49a2.25 2.25 0 0 1 3.18 3.18l-1.1 1.1-3.18-3.18 1.1-1.1ZM14.7 5.65l3.18 3.18-8.7 8.7-3.9.72.72-3.9 8.7-8.7Z" />
    </svg>
  );
}

export function FilterIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.5 5.25A.75.75 0 0 1 5.25 4.5h13.5a.75.75 0 0 1 .53 1.28L14.25 10.8v6.45a.75.75 0 0 1-1.14.64l-3-1.8A.75.75 0 0 1 9.75 15.4V10.8L4.72 5.78a.75.75 0 0 1-.22-.53Z" />
    </svg>
  );
}

export function TableIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.5 5.25A1.75 1.75 0 0 1 6.25 3.5h11.5A1.75 1.75 0 0 1 19.5 5.25v13.5a1.75 1.75 0 0 1-1.75 1.75H6.25A1.75 1.75 0 0 1 4.5 18.75V5.25ZM6 8.5h12V5.25a.25.25 0 0 0-.25-.25H6.25a.25.25 0 0 0-.25.25V8.5Zm0 1.5v3.25h5.25V10H6Zm6.75 0v3.25H18V10h-5.25ZM6 14.75v4c0 .14.11.25.25.25H11.25v-4.25H6Zm6.75 0V19h5c.14 0 .25-.11.25-.25v-4H12.75Z" />
    </svg>
  );
}

export function HistoryIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 3.25a8.75 8.75 0 1 1-8.2 5.72.75.75 0 1 1 1.4.52A7.25 7.25 0 1 0 12 4.75c-1.7 0-3.26.59-4.48 1.57l1.4 1.4A.75.75 0 0 1 8.4 9H4.25A.75.75 0 0 1 3.5 8.25V4.1a.75.75 0 0 1 1.28-.53l1.2 1.2A8.72 8.72 0 0 1 12 3.25Zm0 4a.75.75 0 0 1 .75.75v3.69l2.28 1.32a.75.75 0 1 1-.76 1.3l-2.65-1.53A.75.75 0 0 1 11.25 12V8A.75.75 0 0 1 12 7.25Z" />
    </svg>
  );
}

export function RefreshIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 4.25a7.75 7.75 0 0 1 7.2 4.86.75.75 0 1 1-1.4.54A6.25 6.25 0 0 0 6.7 8.1l1.55.02a.75.75 0 0 1 0 1.5H5.1A.75.75 0 0 1 4.35 8.87V5.72a.75.75 0 0 1 1.5 0v1.3A7.73 7.73 0 0 1 12 4.25Zm7.65 9.88a.75.75 0 0 1 .75.75v3.15a.75.75 0 0 1-1.5 0v-1.3A7.75 7.75 0 0 1 4.8 14.9a.75.75 0 1 1 1.4-.54 6.25 6.25 0 0 0 11.1 1.55l-1.55-.02a.75.75 0 0 1 0-1.5h3.15a.75.75 0 0 1 .75.74Z" />
    </svg>
  );
}

export function PuzzleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M9.25 3.5A2.25 2.25 0 0 1 11.5 5.75V7h2.75A1.75 1.75 0 0 1 16 8.75V11h1.25a2.25 2.25 0 1 1 0 4.5H16v2.75A1.75 1.75 0 0 1 14.25 20H11.5v-1.25a2.25 2.25 0 1 0-4.5 0V20H5.75A1.75 1.75 0 0 1 4 18.25V15.5h1.25a2.25 2.25 0 1 0 0-4.5H4V8.75C4 7.78 4.78 7 5.75 7H8.5V5.75A2.25 2.25 0 0 1 9.25 3.5Z" />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 3.25a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5ZM6.2 19.1c.7-2.55 3.02-4.35 5.8-4.35s5.1 1.8 5.8 4.35a.9.9 0 0 1-.87 1.15H7.07a.9.9 0 0 1-.87-1.15Z" />
    </svg>
  );
}

export function GoogleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#4285F4" d="M23.49 12.27c0-.82-.07-1.64-.23-2.43H12v4.6h6.46a5.52 5.52 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.55-5.17 3.55-8.8Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.97-1.07 7.96-2.93l-3.88-3c-1.08.74-2.47 1.16-4.08 1.16-3.13 0-5.79-2.11-6.74-4.96H1.27v3.09A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.26 14.27A7.2 7.2 0 0 1 4.88 12c0-.79.14-1.55.38-2.27V6.64H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.36l3.99-3.09Z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.6 4.59 1.79l3.44-3.44C17.96 1.14 15.24 0 12 0 7.31 0 3.26 2.69 1.27 6.64l3.99 3.09C6.21 6.86 8.87 4.75 12 4.75Z" />
    </svg>
  );
}

export function HomeOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5.25 9.25V20a1 1 0 0 0 1 1h4.25v-5.5h3V21h4.25a1 1 0 0 0 1-1V9.25" />
    </svg>
  );
}

export function LayersOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 3 2.5 8 12 13 21.5 8 12 3" />
      <polyline points="2.5 12.5 12 17.5 21.5 12.5" />
      <polyline points="2.5 16.5 12 21.5 21.5 16.5" />
    </svg>
  );
}

export function MeasurePencilIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      <path d="m13.5 6.5 4 4" />
    </svg>
  );
}

export function MeasureAreaIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="4" width="3.5" height="3.5" rx="0.5" />
      <rect x="16.5" y="4" width="3.5" height="3.5" rx="0.5" />
      <rect x="4" y="16.5" width="3.5" height="3.5" rx="0.5" />
      <rect x="16.5" y="16.5" width="3.5" height="3.5" rx="0.5" />
      <line x1="7.5" y1="5.75" x2="16.5" y2="5.75" />
      <line x1="7.5" y1="18.25" x2="16.5" y2="18.25" />
      <line x1="5.75" y1="7.5" x2="5.75" y2="16.5" />
      <line x1="18.25" y1="7.5" x2="18.25" y2="16.5" />
    </svg>
  );
}

export function SnappingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 9V5a1 1 0 0 1 1-1h4" />
      <path d="M20 9V5a1 1 0 0 0-1-1h-4" />
      <path d="M4 15v4a1 1 0 0 0 1 1h4" />
      <path d="M20 15v4a1 1 0 0 1-1 1h-4" />
      <path d="M9.5 14.5 14.5 9.5" />
      <circle cx="9.5" cy="9.5" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="14.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ExportDocIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 2.5H6.5A1.5 1.5 0 0 0 5 4v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5Z" />
      <polyline points="14 2.5 14 7.5 19 7.5" />
      <line x1="9" y1="13" x2="15" y2="13" />
      <line x1="9" y1="16.5" x2="13" y2="16.5" />
    </svg>
  );
}

export function Cube3dIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.75 20 7.25v9.5l-8 4.5-8-4.5v-9.5l8-4.5Z" />
      <path d="M12 12 20 7.25" />
      <path d="M12 12v9.25" />
      <path d="M12 12 4 7.25" />
    </svg>
  );
}

export function PrintIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6.5 9V4.25A1.25 1.25 0 0 1 7.75 3h8.5a1.25 1.25 0 0 1 1.25 1.25V9" />
      <rect x="3.5" y="9" width="17" height="8" rx="1.75" />
      <path d="M6.5 14.5h11V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-5.5Z" />
      <circle cx="17" cy="12" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TuneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="4" y1="8.5" x2="10" y2="8.5" />
      <circle cx="13" cy="8.5" r="2.2" />
      <line x1="15.2" y1="8.5" x2="20" y2="8.5" />
      <line x1="4" y1="15.5" x2="8.8" y2="15.5" />
      <circle cx="11" cy="15.5" r="2.2" />
      <line x1="13.2" y1="15.5" x2="20" y2="15.5" />
    </svg>
  );
}

export function StarOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 2.75 14.95 8.7 21.5 9.65 16.75 14.25 17.9 20.8 12 17.7 6.1 20.8 7.25 14.25 2.5 9.65 9.05 8.7 12 2.75" />
    </svg>
  );
}

export function MoreVerticalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <circle cx="12" cy="5.5" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="12" cy="18.5" r="1.6" />
    </svg>
  );
}

export function BrowserSidePanelIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <line x1="14.5" y1="4.5" x2="14.5" y2="19.5" />
      <circle cx="17.5" cy="9.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M7 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <rect x="6.5" y="5" width="4" height="14" rx="1" />
      <rect x="13.5" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

export function VolumeOnIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.8 5.8a9 9 0 0 1 0 12.4" />
    </svg>
  );
}

export function VolumeOffIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  );
}

export function GridIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function BookmarkIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

