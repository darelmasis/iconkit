import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HandIconDuoSemibold,
  HandIconFillSemibold,
  HandIconSemibold,
  HardDriveIconDuoSemibold,
  HardDriveIconFillSemibold,
  HardDriveIconSemibold,
  HeadphonesIconDuoSemibold,
  HeadphonesIconFillSemibold,
  HeadphonesIconSemibold,
  HeartIconDuoSemibold,
  HeartIconFillSemibold,
  HeartIconSemibold,
  HeartHalfIconDuoSemibold,
  HeartHalfIconFillSemibold,
  HeartHalfIconSemibold,
  HeartSlashIconDuoSemibold,
  HeartSlashIconFillSemibold,
  HeartSlashIconSemibold,
  HomeIconDuoSemibold,
  HomeIconFillSemibold,
  HomeIconSemibold,
  HourglassIconDuoSemibold,
  HourglassIconFillSemibold,
  HourglassIconSemibold,
} from "../../../icons/static/utility/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HandVariants = {
  "duo-semibold": HandIconDuoSemibold,
  "fill-semibold": HandIconFillSemibold,
  "semibold": HandIconSemibold,
};

export const HandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandVariants[variant as keyof typeof HandVariants]
      ?? HandVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandIcon instead. */
export { HandIcon as Hand };

const HardDriveVariants = {
  "duo-semibold": HardDriveIconDuoSemibold,
  "fill-semibold": HardDriveIconFillSemibold,
  "semibold": HardDriveIconSemibold,
};

export const HardDriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HardDriveVariants[variant as keyof typeof HardDriveVariants]
      ?? HardDriveVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HardDriveIcon instead. */
export { HardDriveIcon as HardDrive };

const HeadphonesVariants = {
  "duo-semibold": HeadphonesIconDuoSemibold,
  "fill-semibold": HeadphonesIconFillSemibold,
  "semibold": HeadphonesIconSemibold,
};

export const HeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadphonesVariants[variant as keyof typeof HeadphonesVariants]
      ?? HeadphonesVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadphonesIcon instead. */
export { HeadphonesIcon as Headphones };

const HeartVariants = {
  "duo-semibold": HeartIconDuoSemibold,
  "fill-semibold": HeartIconFillSemibold,
  "semibold": HeartIconSemibold,
};

export const HeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartVariants[variant as keyof typeof HeartVariants]
      ?? HeartVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartIcon instead. */
export { HeartIcon as Heart };

const HeartHalfVariants = {
  "duo-semibold": HeartHalfIconDuoSemibold,
  "fill-semibold": HeartHalfIconFillSemibold,
  "semibold": HeartHalfIconSemibold,
};

export const HeartHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartHalfVariants[variant as keyof typeof HeartHalfVariants]
      ?? HeartHalfVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartHalfIcon instead. */
export { HeartHalfIcon as HeartHalf };

const HeartSlashVariants = {
  "duo-semibold": HeartSlashIconDuoSemibold,
  "fill-semibold": HeartSlashIconFillSemibold,
  "semibold": HeartSlashIconSemibold,
};

export const HeartSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartSlashVariants[variant as keyof typeof HeartSlashVariants]
      ?? HeartSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartSlashIcon instead. */
export { HeartSlashIcon as HeartSlash };

const HomeVariants = {
  "duo-semibold": HomeIconDuoSemibold,
  "fill-semibold": HomeIconFillSemibold,
  "semibold": HomeIconSemibold,
};

export const HomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeVariants[variant as keyof typeof HomeVariants]
      ?? HomeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeIcon instead. */
export { HomeIcon as Home };

const HourglassVariants = {
  "duo-semibold": HourglassIconDuoSemibold,
  "fill-semibold": HourglassIconFillSemibold,
  "semibold": HourglassIconSemibold,
};

export const HourglassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HourglassVariants[variant as keyof typeof HourglassVariants]
      ?? HourglassVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HourglassIcon instead. */
export { HourglassIcon as Hourglass };
