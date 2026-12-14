import type { SVGProps } from 'react';

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

const iconProps = ({ size = 24, ...rest }: IconProps): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  ...rest,
});

export const LockIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <rect x="4" y="11" width="16" height="9" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export const ScanIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M7 12h10" />
  </svg>
);

export const ShieldIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <path d="M12 3l7 3v5c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const KeyIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <circle cx="7.5" cy="15.5" r="3.5" />
    <path d="M10 13l9-9" />
    <path d="M16 7l3 3" />
    <path d="M13 10l2 2" />
  </svg>
);

export const EyeOffIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <path d="M3 3l18 18" />
    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
    <path d="M9.9 4.9A10.7 10.7 0 0 1 12 4c4.5 0 8.3 2.7 10 6.5a15 15 0 0 1-2.5 3.8" />
    <path d="M6.2 6.2C4.2 7.4 2.6 9.3 2 10.5 3.7 14.3 7.5 17 12 17c1.5 0 2.9-.3 4.2-.9" />
  </svg>
);

export const FileIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
    <path d="M14 3v5h5" />
  </svg>
);

export const UploadIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <path d="M12 16V5" />
    <path d="M7 9l5-5 5 5" />
    <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
  </svg>
);

export const TrashIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <path d="M4 7h16" />
    <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
  </svg>
);

export const ArrowRightIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

export const GlobeIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a14 14 0 0 1 0 18" />
    <path d="M12 3a14 14 0 0 0 0 18" />
  </svg>
);

export const LockOpenIcon = (props: IconProps) => (
  <svg {...iconProps(props)}>
    <rect x="4" y="11" width="16" height="9" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 7.7-1.5" />
  </svg>
);
