import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HandIconSemibold,
  HardDriveIconSemibold,
  HeadphonesIconSemibold,
  HeartIconSemibold,
  HeartHalfIconSemibold,
  HeartSlashIconSemibold,
  HomeIconSemibold,
  HourglassIconSemibold,
} from "../../../icons/static/whiteboard/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HandVariants = {
  "semibold": HandIconSemibold,
};

export const HandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandVariants[variant as keyof typeof HandVariants]
      ?? HandVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandIcon instead. */
export { HandIcon as Hand };

const HardDriveVariants = {
  "semibold": HardDriveIconSemibold,
};

export const HardDriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HardDriveVariants[variant as keyof typeof HardDriveVariants]
      ?? HardDriveVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HardDriveIcon instead. */
export { HardDriveIcon as HardDrive };

const HeadphonesVariants = {
  "semibold": HeadphonesIconSemibold,
};

export const HeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadphonesVariants[variant as keyof typeof HeadphonesVariants]
      ?? HeadphonesVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadphonesIcon instead. */
export { HeadphonesIcon as Headphones };

const HeartVariants = {
  "semibold": HeartIconSemibold,
};

export const HeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartVariants[variant as keyof typeof HeartVariants]
      ?? HeartVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartIcon instead. */
export { HeartIcon as Heart };

const HeartHalfVariants = {
  "semibold": HeartHalfIconSemibold,
};

export const HeartHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartHalfVariants[variant as keyof typeof HeartHalfVariants]
      ?? HeartHalfVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartHalfIcon instead. */
export { HeartHalfIcon as HeartHalf };

const HeartSlashVariants = {
  "semibold": HeartSlashIconSemibold,
};

export const HeartSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartSlashVariants[variant as keyof typeof HeartSlashVariants]
      ?? HeartSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartSlashIcon instead. */
export { HeartSlashIcon as HeartSlash };

const HomeVariants = {
  "semibold": HomeIconSemibold,
};

export const HomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeVariants[variant as keyof typeof HomeVariants]
      ?? HomeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeIcon instead. */
export { HomeIcon as Home };

const HourglassVariants = {
  "semibold": HourglassIconSemibold,
};

export const HourglassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HourglassVariants[variant as keyof typeof HourglassVariants]
      ?? HourglassVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HourglassIcon instead. */
export { HourglassIcon as Hourglass };
