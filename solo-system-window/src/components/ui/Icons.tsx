import type { ReactNode, SVGProps } from 'react';

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children' | 'strokeWidth'>;

interface IconBaseProps extends IconProps {
  children: ReactNode;
  strokeWidth?: number | string;
}

function IconBase({ children, strokeWidth = 1.8, ...props }: IconBaseProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/* --------------------------------------------------------------------------
   STATUS vitals & attributes
   -------------------------------------------------------------------------- */

export function HealthIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M9.2 3h5.6v6.2H21v5.6h-6.2V21H9.2v-6.2H3V9.2h6.2V3Z"
        fill="currentColor"
        stroke="none"
      />
    </IconBase>
  );
}

export function FlaskIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9.2 3h5.6M10.2 3v5.4l-4.7 8.8A2.3 2.3 0 0 0 7.5 21h9a2.3 2.3 0 0 0 2-3.8l-4.7-8.8V3" />
      <path d="M7.7 15.2h8.6" />
      <circle cx="11" cy="12.2" r=".75" fill="currentColor" stroke="none" />
      <circle cx="13.4" cy="9.9" r=".65" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function FatigueIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" strokeDasharray="2.2 2.5" />
      <path d="M12 5.6v12.8M6.5 8.8l11 6.4M17.5 8.8l-11 6.4" />
      <path d="m10.1 7.5 1.9-1.9 1.9 1.9M10.1 16.5l1.9 1.9 1.9-1.9" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function StrengthIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={2.1} {...props}>
      <path d="M2.8 9.8v4.4M5.4 7.2v9.6M8.3 9.2v5.6h7.4V9.2M15.7 7.2v9.6M18.6 9.8v4.4M8.3 12h7.4" />
    </IconBase>
  );
}

export function BootIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M7.3 3.2 9.1 8.1c.3.8 1 1.3 1.9 1.3h2l3.4 2.8c.7.6 1.6.9 2.5.9h1.4v4.6H7.9A3.9 3.9 0 0 1 4 13.8V3.2h3.3Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M2.2 6.1h3.1M1.5 8.9h3.1M2.6 11.7h2.8" strokeWidth="1.5" />
    </IconBase>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M12 20.5S3.5 15.3 3.5 9.1A4.6 4.6 0 0 1 12 6.3a4.6 4.6 0 0 1 8.5 2.8c0 6.2-8.5 11.4-8.5 11.4Z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <path d="M12 6.3v5.6l3.2 2.3" opacity=".55" strokeWidth="1.4" />
    </IconBase>
  );
}

/* --------------------------------------------------------------------------
   QUEST panel
   -------------------------------------------------------------------------- */

export function AlertCircleIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={1.8} {...props}>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M12 6.8v6.6" strokeWidth="2.2" />
      <circle cx="12" cy="16.9" r="1.15" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <IconBase strokeWidth={2.6} {...props}>
      <path d="m5 12.6 4.5 4.6L19 7.2" />
    </IconBase>
  );
}

export function SealCheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.8" />
      <path d="m8.1 12.2 2.8 2.9 5.2-5.8" />
    </IconBase>
  );
}

/* --------------------------------------------------------------------------
   Demo controls
   -------------------------------------------------------------------------- */

export function SparkIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 2.6 14 9l6.4 2-6.4 2-2 6.4-2-6.4L3.6 11 10 9l2-6.4Z" />
      <path d="m18.6 3.4.7 2.2 2.2.7-2.2.7-.7 2.2-.7-2.2-2.2-.7 2.2-.7.7-2.2Z" strokeWidth="1.2" />
    </IconBase>
  );
}

export function ResetIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.4 12a8.6 8.6 0 1 0 2.6-6.2L3 8.6" />
      <path d="M3 3.6v5h5" />
    </IconBase>
  );
}

/* --------------------------------------------------------------------------
   SKILLS panel
   -------------------------------------------------------------------------- */

export function SkillRecoverIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 20.2S4 15.5 4 9.4a4 4 0 0 1 8-1.8 4 4 0 0 1 8 1.8c0 6.1-8 10.8-8 10.8Z" />
      <path d="M12 9.4v4.8M9.6 11.8h4.8" strokeWidth="1.7" />
    </IconBase>
  );
}

export function SkillPersistenceIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3 19 6v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6l7-3Z" />
      <path d="M12 7.2v8M9 11.2h6" strokeWidth="1.6" />
    </IconBase>
  );
}

export function SkillDaggerIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M19.6 4.4 14 6.1l-7 7 3.9 3.9 7-7 1.7-5.6Z" />
      <path d="m5.6 13.6 4.8 4.8M4.2 19.8l3.4-3.4" />
    </IconBase>
  );
}

export function SkillInstinctIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M2.8 12S6.2 6.1 12 6.1 21.2 12 21.2 12 17.8 17.9 12 17.9 2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M12 3v1.5M12 19.5V21" strokeWidth="1.4" />
    </IconBase>
  );
}

export function SkillWindIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.4 8.2h9.8a2.4 2.4 0 1 0-2.4-2.4" />
      <path d="M3.4 12.2h14.4a2.5 2.5 0 1 1-2.5 2.5" />
      <path d="M3.4 16.1h7.2a2 2 0 1 1-2 2" />
    </IconBase>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="5.2" y="10.4" width="13.6" height="9.8" rx="1" />
      <path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6" />
      <circle cx="12" cy="15.2" r="1.15" fill="currentColor" stroke="none" />
    </IconBase>
  );
}
