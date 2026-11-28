import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Base for the outline icon set used across the Be-to-system design (24px grid, 2px stroke). */
function Icon({ size = 24, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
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

export const ListIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M3 6h13M3 12h13M3 18h13" />
    <path d="M20 6h.01M20 12h.01M20 18h.01" strokeWidth={3} />
  </Icon>
);

export const GridIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="4" y="4" width="6.5" height="6.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" />
  </Icon>
);

export const TrashIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 6h16M9 6V4h6v2" />
    <rect x="6" y="6" width="12" height="15" rx="1.5" />
    <path d="M10 10v7M14 10v7" />
  </Icon>
);

export const SearchIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="10" cy="10" r="6" />
    <path d="M15 15l5 5" strokeWidth={2.5} />
  </Icon>
);

export const ChevronDownIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M6 9l6 6 6-6" strokeWidth={2.5} />
  </Icon>
);

export const InfoIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 11v6" />
    <path d="M12 7.5h.01" strokeWidth={2.5} />
  </Icon>
);

const cloudPath =
  "M7 19h10.5a4.5 4.5 0 0 0 .6-8.96A6 6 0 0 0 6.4 9.1 5 5 0 0 0 7 19z";

export const CloudUploadIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d={cloudPath} />
    <path d="M12 19v-7M9 14.5l3-3 3 3" />
  </Icon>
);

export const CloudDoneIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d={cloudPath} />
    <path d="M9 14l2.2 2.2L15.5 12" />
  </Icon>
);

/** From the design's `done_outline` asset, used inside checkboxes. */
export const CheckIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4.5 12.5l5 5L20 7" strokeWidth={2.5} />
  </Icon>
);

export const ImagePlaceholderIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="3" y="4.5" width="18" height="15" rx="1.5" />
    <circle cx="8" cy="9" r="1.6" fill="currentColor" stroke="none" />
    <path d="M4 19l5.5-6 3.5 3.5 2.5-2.5 4.5 5" fill="currentColor" strokeLinejoin="round" />
  </Icon>
);

/** Not in the design: process images with AI. Same outline convention. */
export const ProcessIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M10 3.5l1.6 4.4L16 9.5l-4.4 1.6L10 15.5l-1.6-4.4L4 9.5l4.4-1.6z" />
    <path d="M17.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
  </Icon>
);

/** Not in the design: download the selected image. Same outline convention. */
export const DownloadIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5" />
    <path d="M5 19.5h14" />
  </Icon>
);
