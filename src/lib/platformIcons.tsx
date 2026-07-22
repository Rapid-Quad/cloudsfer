import type { ReactNode } from "react";

export type PlatformIconData = { color: string; icon: ReactNode };

export const PLATFORM_ICON_MAP: Record<string, PlatformIconData> = {
  "Google Drive": {
    color: "#34A853",
    icon: (
      <path
        d="M12 3 21 19H3L12 3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    ),
  },
  Dropbox: {
    color: "#0061FF",
    icon: (
      <>
        <path
          d="M4 7.5 12 3l8 4.5-8 4.5-8-4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M4 7.5v9l8 4.5v-9M20 7.5v9l-8 4.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  OneDrive: {
    color: "#0078D4",
    icon: (
      <path
        d="M7 18h10a3 3 0 0 0 .6-5.94A5 5 0 0 0 8 9.1 4 4 0 0 0 7 18Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  SharePoint: {
    color: "#038387",
    icon: (
      <>
        <circle cx="9" cy="12" r="6" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="15" cy="12" r="6" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  "SharePoint Online": {
    color: "#038387",
    icon: (
      <>
        <circle cx="9" cy="12" r="6" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="15" cy="12" r="6" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  Box: {
    color: "#0061D5",
    icon: (
      <>
        <path
          d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M3 7.5v9l9 4.5 9-4.5v-9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M12 12v9" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  Egnyte: {
    color: "#00A758",
    icon: (
      <path
        d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  "Amazon S3": {
    color: "#FF9900",
    icon: (
      <>
        <path
          d="M6 7h12l-1.4 11.5a2 2 0 0 1-2 1.8h-5.2a2 2 0 0 1-2-1.8L6 7Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M8.5 7V5.5a3.5 3.5 0 0 1 7 0V7" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  "Azure Blob": {
    color: "#0078D4",
    icon: (
      <path
        d="M12 3s6 7.2 6 11.2a6 6 0 0 1-12 0C6 10.2 12 3 12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  Procore: {
    color: "#FF5000",
    icon: (
      <>
        <path d="M4 14.5a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M2.5 14.5h19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 7v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  "BIM 360": {
    color: "#7B61FF",
    icon: (
      <>
        <path
          d="M12 3 20 7.5 12 12 4 7.5 12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M4 7.5v9L12 21l8-4.5v-9" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M12 12v9" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  "FTP / WebDAV": {
    color: "#64748B",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="4" y="14" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="7.5" cy="7" r="0.9" fill="currentColor" />
        <circle cx="7.5" cy="17" r="0.9" fill="currentColor" />
      </>
    ),
  },
};

const DEFAULT_PLATFORM_ICON: PlatformIconData = {
  color: "#64748B",
  icon: <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />,
};

export function getPlatformIcon(name: string): PlatformIconData {
  return PLATFORM_ICON_MAP[name] ?? DEFAULT_PLATFORM_ICON;
}
