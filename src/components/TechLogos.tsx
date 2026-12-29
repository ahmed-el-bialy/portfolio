import React from 'react';

export interface TechLogoProps {
  className?: string;
  size?: number;
}

// Official Google Flutter Brand Logo (Multi-Layer 45° Ribbon)
export const FlutterLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Flutter">
    <path d="M14.314 0L2.3 12L6 15.7L21.684 0H14.314Z" fill="#54C5F8" />
    <path d="M14.328 11.072L7.857 17.53L11.551 21.225L21.7 11.072H14.328Z" fill="#54C5F8" />
    <path d="M11.551 21.225L14.328 24H21.7L15.241 17.532L11.551 21.225Z" fill="#01579B" />
    <path d="M7.857 17.53L11.551 13.835L15.245 17.53L11.551 21.225L7.857 17.53Z" fill="#29B6F6" />
  </svg>
);

// Official Google Dart Brand Logo
export const DartLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Dart">
    <path d="M5.4 5.4L2.2 8.6V17.4L5.4 20.6H15.8L18.2 18.2L5.4 5.4Z" fill="#01579B" />
    <path d="M5.4 5.4L18.2 18.2L21.8 14.6V7.8L16.2 2.2H8.6L5.4 5.4Z" fill="#29B6F6" />
    <path d="M5.4 5.4L8.6 2.2H16.2L19.6 5.6L5.4 5.4Z" fill="#40C4FF" />
    <path d="M5.4 5.4V17.4L8.6 20.6H15.8L18.2 18.2L5.4 5.4Z" fill="#00BFA5" fillOpacity="0.88" />
    <path d="M18.2 18.2L15.8 20.6H19.4V17L18.2 18.2Z" fill="#00838F" />
  </svg>
);

// Official Android Studio Emblem (Green Compass & Blueprint Divider)
export const AndroidStudioLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Android Studio">
    <rect x="2" y="2" width="20" height="20" rx="5" fill="#263238" />
    <circle cx="12" cy="12" r="8.2" fill="#3DDC84" />
    <circle cx="12" cy="12" r="6.2" fill="#1E293B" />
    <path d="M12 5.2V7.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="8.4" r="1.4" fill="#FFFFFF" />
    <path d="M11 9.5L7.6 17.4M13 9.5L16.4 17.4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M8.6 14.3A4.8 4.8 0 0 0 15.4 14.3" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Official Postman Brand Logo
export const PostmanLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Postman">
    <circle cx="12" cy="12" r="10.5" fill="#FF6C37" />
    <circle cx="12" cy="12" r="7.4" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.9" />
    <path
      d="M15.7 7.3L10.3 12.7L7.5 11.4L6.3 12.6L9.7 15L11.2 18L12.4 16.8L11.5 13.9L16.9 8.5C17.4 8 17.4 7.2 16.9 6.8C16.5 6.4 16.1 6.9 15.7 7.3Z"
      fill="#FFFFFF"
    />
    <circle cx="13.5" cy="10.5" r="1.5" fill="#FF6C37" stroke="#FFFFFF" strokeWidth="1.1" />
  </svg>
);

// Official Google Firebase Flame Logo
export const FirebaseLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Firebase">
    <path
      d="M4.2 17.8L6.55 2.58C6.65 1.98 7.45 1.88 7.72 2.42L10.4 7.45L4.2 17.8Z"
      fill="#FFA000"
    />
    <path
      d="M19.8 18.2L17.6 4.45C17.5 3.88 16.8 3.68 16.38 4.1L4.2 17.8L11.35 21.85C11.75 22.08 12.25 22.08 12.65 21.85L19.8 18.2Z"
      fill="#FFCA28"
    />
    <path
      d="M14.3 7.95L12.48 4.48C12.26 4.05 11.65 4.05 11.43 4.48L4.2 17.8L14.3 7.95Z"
      fill="#F57C00"
    />
  </svg>
);

// Official Visual Studio Code Ribbon Logo
export const VSCodeLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="VS Code">
    <path
      d="M17.35 22.15L22 19.9V4.1L17.35 1.85L9.15 9.35L4.6 5.9L2.25 7.1L7.35 12L2.25 16.9L4.6 18.1L9.15 14.65L17.35 22.15Z"
      fill="#0065A9"
    />
    <path d="M17.35 22.15L22 19.9V4.1L17.35 1.85V22.15Z" fill="#007ACC" />
    <path d="M17.35 1.85L9.15 9.35L4.6 5.9L2.25 7.1L17.35 22.15V1.85Z" fill="#1F9CF0" fillOpacity="0.88" />
    <path d="M17.35 7.05L12.2 12L17.35 16.95V7.05Z" fill="#0E1726" fillOpacity="0.35" />
  </svg>
);

// Official Figma 5-Petal Logo
export const FigmaLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Figma">
    <path d="M8.5 8.5H12V1.5H8.5C6.57 1.5 5 3.07 5 5C5 6.93 6.57 8.5 8.5 8.5Z" fill="#F24E1E" />
    <path d="M12 1.5V8.5H15.5C17.43 8.5 19 6.93 19 5C19 3.07 17.43 1.5 15.5 1.5H12Z" fill="#FF7262" />
    <path d="M5 12C5 13.93 6.57 15.5 8.5 15.5H12V8.5H8.5C6.57 8.5 5 10.07 5 12Z" fill="#A259FF" />
    <circle cx="15.5" cy="12" r="3.5" fill="#1ABCFE" />
    <path d="M5 19C5 20.93 6.57 22.5 8.5 22.5C10.43 22.5 12 20.93 12 19V15.5H8.5C6.57 15.5 5 17.07 5 19Z" fill="#0ACF83" />
  </svg>
);

// Official Git Orange Diamond & Branching Graph Logo
export const GitLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Git">
    <path
      d="M22.56 10.94L13.06 1.44C12.48 0.86 11.53 0.86 10.94 1.44L8.96 3.42L11.46 5.92C12.05 5.72 12.73 5.85 13.2 6.32C13.68 6.8 13.81 7.49 13.6 8.08L16.01 10.49C16.6 10.28 17.29 10.41 17.77 10.89C18.43 11.55 18.43 12.62 17.77 13.28C17.11 13.94 16.04 13.94 15.38 13.28C14.88 12.78 14.76 12.04 15.02 11.42L12.77 9.17V15.08C12.93 15.16 13.08 15.27 13.21 15.4C13.87 16.06 13.87 17.13 13.21 17.79C12.55 18.45 11.48 18.45 10.82 17.79C10.16 17.13 10.16 16.06 10.82 15.4C10.98 15.24 11.17 15.11 11.37 15.03V9.07C11.17 8.99 10.98 8.87 10.82 8.71C10.32 8.21 10.2 7.46 10.47 6.84L8 4.38L1.44 10.94C0.86 11.52 0.86 12.47 1.44 13.06L10.94 22.56C11.52 23.14 12.47 23.14 13.06 22.56L22.56 13.06C23.14 12.47 23.14 11.52 22.56 10.94Z"
      fill="#F05032"
    />
  </svg>
);

// Official Python Dual-Snake Emblem
export const PythonLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Python">
    <path
      d="M11.9 2C7.3 2 7.6 3.98 7.6 3.98V6.05H12.02V6.68H5.82C5.82 6.68 2.85 6.34 2.85 11.02C2.85 15.7 5.44 15.53 5.44 15.53H6.98V13.34C6.98 13.34 6.9 10.75 9.54 10.75H13.94C13.94 10.75 16.41 10.79 16.41 8.36V4.3C16.41 4.3 16.79 2 11.9 2ZM9.45 3.35C9.9 3.35 10.26 3.71 10.26 4.16C10.26 4.6 9.9 4.97 9.45 4.97C9.01 4.97 8.64 4.6 8.64 4.16C8.64 3.71 9.01 3.35 9.45 3.35Z"
      fill="#3776AB"
    />
    <path
      d="M12.1 22C16.7 22 16.4 20.02 16.4 20.02V17.95H11.98V17.32H18.18C18.18 17.32 21.15 17.66 21.15 12.98C21.15 8.3 18.56 8.47 18.56 8.47H17.02V10.66C17.02 10.66 17.1 13.25 14.46 13.25H10.06C10.06 13.25 7.59 13.21 7.59 15.64V19.7C7.59 19.7 7.21 22 12.1 22ZM14.55 20.65C14.1 20.65 13.74 20.29 13.74 19.84C13.74 19.4 14.1 19.03 14.55 19.03C14.99 19.03 15.36 19.4 15.36 19.84C15.36 20.29 14.99 20.65 14.55 20.65Z"
      fill="#FFD43B"
    />
  </svg>
);

// Official SQLite Feather Quill & Storage Emblem
export const SQLiteLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="SQLite">
    <rect x="2.5" y="3" width="15" height="18" rx="3" fill="#0F80CC" />
    <path d="M5.5 7.5H12.5M5.5 11H11.5M5.5 14.5H9.5" stroke="#BAE6FD" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M19.8 3.2C16.2 5.4 13.6 10.2 12.8 18.6L14.3 20.5C15.4 15 17.7 9.6 21.3 5.7C21.7 4.7 21.2 3.5 19.8 3.2Z" fill="#003B57" />
    <path d="M19.8 3.2C17.2 5.8 15.1 10.2 14.2 16.5L15.4 16.9C16.5 11.4 18.5 7.4 20.9 4.8C21 4 20.6 3.4 19.8 3.2Z" fill="#38BDF8" />
  </svg>
);

// Official felangel/bloc Multi-Faceted Isometric Cube Brand Logo
export const BlocLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="BLoC">
    <path d="M12 2L3.5 6.8V17.2L12 22L20.5 17.2V6.8L12 2Z" fill="#00D9FF" fillOpacity="0.16" />
    <path d="M12 2L3.5 6.8L12 11.6L20.5 6.8L12 2Z" fill="#38BDF8" />
    <path d="M3.5 6.8V17.2L12 22V11.6L3.5 6.8Z" fill="#0284C7" />
    <path d="M20.5 6.8V17.2L12 22V11.6L20.5 6.8Z" fill="#00B8E6" />
    <path d="M12 2L3.5 6.8V17.2L12 22L20.5 17.2V6.8L12 2Z" stroke="#7DD3FC" strokeWidth="0.9" strokeLinejoin="round" />
  </svg>
);

// Official Cubit Lightweight Reactive Cube Emblem
export const CubitLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Cubit">
    <path d="M12 2.4L3.8 7V17L12 21.6L20.2 17V7L12 2.4Z" fill="#22D3EE" fillOpacity="0.15" stroke="#06B6D4" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 2.4V11.5M12 11.5L3.8 7M12 11.5L20.2 7" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="12" cy="12" r="3" fill="#00D9FF" stroke="#FFFFFF" strokeWidth="1.2" />
  </svg>
);

// Authentic Hive Honeycomb Brand Emblem
export const HiveLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Hive">
    <path d="M12 2L15.6 4.1V8.3L12 10.4L8.4 8.3V4.1L12 2Z" fill="#FFCA28" />
    <path d="M7.9 9.1L11.5 11.2V15.4L7.9 17.5L4.3 15.4V11.2L7.9 9.1Z" fill="#FDB813" />
    <path d="M16.1 9.1L19.7 11.2V15.4L16.1 17.5L12.5 15.4V11.2L16.1 9.1Z" fill="#FFA000" />
    <path d="M12 15.8L15.6 17.9V21.7L12 23.6L8.4 21.7V17.9L12 15.8Z" fill="#F59E0B" />
  </svg>
);

// Official ISO C++ Brand Hexagon
export const CppLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="C++">
    <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#00599C" />
    <path d="M20.66 7V17L12 22V12L20.66 7Z" fill="#004482" />
    <path d="M20.66 7L12 12L3.34 7L12 2L20.66 7Z" fill="#659AD2" fillOpacity="0.35" />
    <path d="M13.5 14.5A3.4 3.4 0 1 1 13.5 9.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    <path d="M15.8 12H18.4M17.1 10.7V13.3" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

// Official 4-Color Google Play Store Triangle Logo
export const GooglePlayLogo: React.FC<TechLogoProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Google Play">
    <path d="M3.6 2.3C3.35 2.58 3.2 3.01 3.2 3.55V20.45C3.2 20.99 3.35 21.42 3.6 21.7L3.7 21.78L13.35 12.13V11.87L3.7 2.22L3.6 2.3Z" fill="#4285F4" />
    <path d="M16.57 15.35L13.35 12.13V11.87L16.57 8.65L16.65 8.7L20.47 10.87C21.56 11.49 21.56 12.51 20.47 13.13L16.65 15.3L16.57 15.35Z" fill="#FBBC05" />
    <path d="M16.65 15.3L13.35 12L3.6 21.7C3.96 22.08 4.55 22.13 5.22 21.75L16.65 15.3Z" fill="#EA4335" />
    <path d="M16.65 8.7L5.22 2.25C4.55 1.87 3.96 1.92 3.6 2.3L13.35 12L16.65 8.7Z" fill="#34A853" />
  </svg>
);

// Official GitHub Octocat Silhouette
export const GitHubLogo: React.FC<TechLogoProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-label="GitHub">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

// Authentic Dio Dart HTTP Client Emblem (Speed Wave & Packet Bolt)
export const DioLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Dio">
    <rect x="2.5" y="3.5" width="19" height="17" rx="4.5" fill="rgba(1, 117, 194, 0.16)" stroke="#0284C7" strokeWidth="1.6" />
    <path d="M6.5 9.5H15L12.7 7.2M17.5 14.5H9L11.3 16.8" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16.5" cy="9.5" r="1.4" fill="#00C7FF" />
    <circle cx="7.5" cy="14.5" r="1.4" fill="#027DFD" />
  </svg>
);

// Authentic Retrofit API Contract Emblem
export const RetrofitLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Retrofit">
    <rect x="3" y="3" width="18" height="18" rx="4" fill="rgba(16, 185, 129, 0.14)" stroke="#10B981" strokeWidth="1.6" />
    <path d="M8.5 8.5L5.5 12L8.5 15.5M15.5 8.5L18.5 12L15.5 15.5" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 7.5L11 16.5" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// Clean Architecture Concentric Onion Layers
export const CleanArchLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Clean Architecture">
    <circle cx="12" cy="12" r="9.5" stroke="#6366F1" strokeWidth="1.6" fill="rgba(99,102,241,0.12)" />
    <circle cx="12" cy="12" r="6.4" stroke="#38BDF8" strokeWidth="1.6" fill="rgba(56,189,248,0.16)" />
    <circle cx="12" cy="12" r="3.2" fill="#10B981" />
  </svg>
);

// Artificial Intelligence / Neural Node Processor
export const AiLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="AI and CS">
    <rect x="5.5" y="5.5" width="13" height="13" rx="3" stroke="#F43F5E" strokeWidth="1.6" fill="rgba(244,63,94,0.14)" />
    <circle cx="12" cy="12" r="2.2" fill="#FB7185" />
    <path d="M9 2.5V5.5M15 2.5V5.5M9 18.5V21.5M15 18.5V21.5M2.5 9H5.5M2.5 15H5.5M18.5 9H21.5M18.5 15H21.5" stroke="#F43F5E" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Official WhatsApp Brand SVG
export const WhatsAppLogo: React.FC<TechLogoProps> = ({ className = '', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM9.27 7.42C9.09 7.42 8.79 7.49 8.54 7.76C8.29 8.04 7.6 8.68 7.6 10C7.6 11.32 8.56 12.6 8.69 12.78C8.83 12.96 10.59 15.65 13.29 16.81C15.54 17.78 16 17.58 16.49 17.54C16.98 17.5 18.06 16.9 18.28 16.27C18.5 15.65 18.5 15.11 18.43 15C18.36 14.89 18.18 14.83 17.9 14.69C17.63 14.55 16.3 13.9 16.05 13.81C15.8 13.72 15.63 13.67 15.45 13.94C15.27 14.22 14.77 14.83 14.62 15C14.47 15.18 14.32 15.2 14.05 15.07C13.77 14.93 12.89 14.64 11.85 13.71C11.03 12.98 10.48 12.08 10.33 11.81C10.18 11.53 10.32 11.38 10.46 11.24C10.59 11.11 10.74 10.91 10.88 10.75C11.03 10.59 11.07 10.47 11.16 10.29C11.25 10.11 11.21 9.95 11.14 9.81C11.07 9.68 10.55 8.39 10.33 7.87C10.12 7.37 9.91 7.43 9.75 7.42C9.6 7.42 9.43 7.42 9.27 7.42Z" fill="#25D366" />
  </svg>
);

// Official TikTok Brand SVG
export const TikTokLogo: React.FC<TechLogoProps> = ({ className = '', size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743 2.896 2.896 0 0 1 2.305-4.637c.312 0 .615.05.9.143V9.412a6.34 6.34 0 0 0-.9-.065 6.342 6.342 0 0 0-6.34 6.34 6.342 6.342 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V9.083a8.17 8.17 0 0 0 4.771 1.523v-3.47a4.767 4.767 0 0 1-1-.45z" />
  </svg>
);

// Official Instagram Brand SVG
export const InstagramLogo: React.FC<TechLogoProps> = ({ className = '', size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

// Official Facebook Brand SVG
export const FacebookLogo: React.FC<TechLogoProps> = ({ className = '', size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.5 21.5v-8h2.7l.4-3.1h-3.1v-2c0-.9.25-1.5 1.54-1.5h1.64V4.1c-.28-.04-1.26-.12-2.4-.12-2.38 0-4.01 1.45-4.01 4.12v2.3H7.6v3.1h2.7v8h3.2z" />
  </svg>
);

// Official Supabase Brand Vector Emblem
export const SupabaseLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="Supabase">
    <path
      d="M13.38 20.68c-.55.7-1.66.32-1.67-.58l-.19-8.11h7.63c1.38 0 2.15 1.61 1.29 2.7l-7.06 5.99z"
      fill="#3ECF8E"
    />
    <path
      d="M10.62 3.32c.55-.7 1.66-.32 1.67.58l.19 8.11H4.85c-1.38 0-2.15-1.61-1.29-2.7l7.06-5.99z"
      fill="#24B47E"
    />
  </svg>
);

// Official TensorFlow Isometric Orange Emblem
export const TensorFlowLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="TensorFlow">
    <path d="M12.4 2L3 7.4V12.1L9.2 8.5V20.5L12.4 22.3V2Z" fill="#FF6F00" />
    <path d="M13.4 2V22.3L16.6 20.5V14.7L19.4 16.3V12.5L16.6 10.9V8.5L21 11V7.4L13.4 2Z" fill="#FFA000" />
  </svg>
);

// REST API Vector Logo
export const RestApiLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="REST API">
    <rect x="2" y="5" width="20" height="14" rx="3.5" stroke="#0284C7" strokeWidth="1.6" fill="rgba(2,132,199,0.12)" />
    <path d="M6.5 12H17.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="7" cy="12" r="1.8" fill="#0284C7" />
    <circle cx="12" cy="12" r="1.8" fill="#38BDF8" />
    <circle cx="17" cy="12" r="1.8" fill="#0284C7" />
  </svg>
);

// SharedPreferences / Local Key-Value Config Emblem
export const SharedPrefsLogo: React.FC<TechLogoProps> = ({ className = '', size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-label="SharedPreferences">
    <rect x="3" y="4" width="18" height="16" rx="4" fill="rgba(16,185,129,0.14)" stroke="#10B981" strokeWidth="1.6" />
    <path d="M7.5 9.5H16.5M7.5 14.5H13.5" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="16.5" cy="14.5" r="1.5" fill="#10B981" />
  </svg>
);

// Map of canonical tech identifiers to their official logos and brand colors
export const TECH_ICON_REGISTRY: Record<
  string,
  {
    component: React.FC<TechLogoProps>;
    color: string;
    glowRgb: string;
    label: string;
  }
> = {
  flutter: { component: FlutterLogo, color: '#02569B', glowRgb: '2, 86, 155', label: 'Flutter' },
  dart: { component: DartLogo, color: '#00B4AB', glowRgb: '0, 180, 171', label: 'Dart' },
  firebase: { component: FirebaseLogo, color: '#FFCA28', glowRgb: '255, 202, 40', label: 'Firebase' },
  firestore: { component: FirebaseLogo, color: '#FFCA28', glowRgb: '255, 202, 40', label: 'Firestore' },
  supabase: { component: SupabaseLogo, color: '#3ECF8E', glowRgb: '62, 207, 142', label: 'Supabase' },
  supabaseflutter: { component: SupabaseLogo, color: '#3ECF8E', glowRgb: '62, 207, 142', label: 'Supabase' },
  python: { component: PythonLogo, color: '#3776AB', glowRgb: '55, 118, 171', label: 'Python' },
  cpp: { component: CppLogo, color: '#00599C', glowRgb: '0, 89, 156', label: 'C++' },
  cplusplus: { component: CppLogo, color: '#00599C', glowRgb: '0, 89, 156', label: 'C++' },
  tensorflow: { component: TensorFlowLogo, color: '#FF6F00', glowRgb: '255, 111, 0', label: 'TensorFlow' },
  bloc: { component: BlocLogo, color: '#00D9FF', glowRgb: '0, 217, 255', label: 'BLoC' },
  cubit: { component: CubitLogo, color: '#22D3EE', glowRgb: '34, 211, 238', label: 'Cubit' },
  hive: { component: HiveLogo, color: '#FDB813', glowRgb: '253, 184, 19', label: 'Hive' },
  hivece: { component: HiveLogo, color: '#FDB813', glowRgb: '253, 184, 19', label: 'Hive' },
  hivenosql: { component: HiveLogo, color: '#FDB813', glowRgb: '253, 184, 19', label: 'Hive NoSQL' },
  sharedprefs: { component: SharedPrefsLogo, color: '#10B981', glowRgb: '16, 185, 129', label: 'SharedPrefs' },
  sharedpreferences: { component: SharedPrefsLogo, color: '#10B981', glowRgb: '16, 185, 129', label: 'SharedPreferences' },
  dio: { component: DioLogo, color: '#0175C2', glowRgb: '1, 117, 194', label: 'Dio' },
  retrofit: { component: RetrofitLogo, color: '#10B981', glowRgb: '16, 185, 129', label: 'Retrofit' },
  sqlite: { component: SQLiteLogo, color: '#0F80CC', glowRgb: '15, 128, 204', label: 'SQLite' },
  git: { component: GitLogo, color: '#F05032', glowRgb: '240, 80, 50', label: 'Git' },
  github: { component: GitHubLogo, color: '#94A3B8', glowRgb: '148, 163, 184', label: 'GitHub' },
  googleplay: { component: GooglePlayLogo, color: '#34A853', glowRgb: '52, 168, 83', label: 'Google Play' },
  androidstudio: { component: AndroidStudioLogo, color: '#3DDC84', glowRgb: '61, 220, 132', label: 'Android Studio' },
  vscode: { component: VSCodeLogo, color: '#007ACC', glowRgb: '0, 122, 204', label: 'VS Code' },
  postman: { component: PostmanLogo, color: '#FF6C37', glowRgb: '255, 108, 55', label: 'Postman' },
  figma: { component: FigmaLogo, color: '#A259FF', glowRgb: '162, 89, 255', label: 'Figma' },
  cleanarch: { component: CleanArchLogo, color: '#6366F1', glowRgb: '99, 102, 241', label: 'Clean Architecture' },
  cleanarchitecture: { component: CleanArchLogo, color: '#6366F1', glowRgb: '99, 102, 241', label: 'Clean Architecture' },
  designpatterns: { component: CleanArchLogo, color: '#6366F1', glowRgb: '99, 102, 241', label: 'Design Patterns' },
  api: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'REST API' },
  rest: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'REST API' },
  restapi: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'REST API' },
  restful: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'RESTful APIs' },
  tmdb: { component: RestApiLogo, color: '#0284C7', glowRgb: '2, 132, 199', label: 'TMDB API' },
  slivers: { component: FlutterLogo, color: '#02569B', glowRgb: '2, 86, 155', label: 'Flutter UI' },
  responsive: { component: FlutterLogo, color: '#02569B', glowRgb: '2, 86, 155', label: 'Responsive UI' },
  solid: { component: CleanArchLogo, color: '#6366F1', glowRgb: '99, 102, 241', label: 'SOLID Principles' },
  ai: { component: AiLogo, color: '#F43F5E', glowRgb: '244, 63, 94', label: 'AI / ML' },
};

export const getTechIconInfo = (tagText: string) => {
  const lower = tagText.toLowerCase();
  if (lower.includes('python')) return TECH_ICON_REGISTRY.python;
  if (lower.includes('c++')) return TECH_ICON_REGISTRY.cpp;
  const normalized = lower.replace(/[\s\-_.()\/&]/g, '');
  if (TECH_ICON_REGISTRY[normalized]) {
    return TECH_ICON_REGISTRY[normalized];
  }
  for (const [key, value] of Object.entries(TECH_ICON_REGISTRY)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return value;
    }
  }
  return null;
};

// Minimalist pill badge with official brand icon hover micro-interaction
export interface TechIconBadgeProps {
  label: string;
  id?: string;
  category?: string;
  className?: string;
  compact?: boolean;
}

export const TechIconBadge: React.FC<TechIconBadgeProps> = ({
  label,
  id,
  category,
  className = '',
  compact = false,
}) => {
  const iconInfo = getTechIconInfo(id || label);
  const IconComponent = iconInfo ? iconInfo.component : null;
  const brandColor = iconInfo?.color || '#38BDF8';

  return (
    <span
      className={`group relative inline-flex items-center gap-1.5 rounded-full transition-all duration-200 cursor-default select-none border font-mono font-medium shadow-2xs ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      } bg-slate-100/90 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border-slate-200/90 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:bg-white dark:hover:bg-white/[0.08] hover:text-slate-900 dark:hover:text-white hover:shadow-xs ${className}`}
      style={{
        ['--brand-accent' as string]: brandColor,
      }}
      title={`${label}${category ? ` (${category})` : ''}`}
    >
      {/* Brand Icon or Minimal Dot */}
      {IconComponent ? (
        <span className="relative flex items-center justify-center shrink-0 w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-125">
          <IconComponent size={14} className="transition-opacity" />
        </span>
      ) : (
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-150"
          style={{ backgroundColor: brandColor }}
        />
      )}

      {/* Label Text */}
      <span className="truncate transition-colors">{label}</span>
    </span>
  );
};
