import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HandIconDuoSolid,
  HandIconSolid,
  HeadphonesIconDuoSolid,
  HeadphonesIconSolid,
  HeartIconDuoSolid,
  HeartIconSolid,
  HeartHalfIconDuoSolid,
  HeartHalfIconSolid,
  HomeIconDuoSolid,
  HomeIconSolid,
  HourglassIconDuoSolid,
  HourglassIconSolid,
} from "../../../icons/static/notdog/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HandVariants = {
  "duo-solid": HandIconDuoSolid,
  "solid": HandIconSolid,
};

export const HandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandVariants[variant as keyof typeof HandVariants]
      ?? HandVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandIcon instead. */
export { HandIcon as Hand };

const HeadphonesVariants = {
  "duo-solid": HeadphonesIconDuoSolid,
  "solid": HeadphonesIconSolid,
};

export const HeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadphonesVariants[variant as keyof typeof HeadphonesVariants]
      ?? HeadphonesVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadphonesIcon instead. */
export { HeadphonesIcon as Headphones };

const HeartVariants = {
  "duo-solid": HeartIconDuoSolid,
  "solid": HeartIconSolid,
};

export const HeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartVariants[variant as keyof typeof HeartVariants]
      ?? HeartVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartIcon instead. */
export { HeartIcon as Heart };

const HeartHalfVariants = {
  "duo-solid": HeartHalfIconDuoSolid,
  "solid": HeartHalfIconSolid,
};

export const HeartHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartHalfVariants[variant as keyof typeof HeartHalfVariants]
      ?? HeartHalfVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartHalfIcon instead. */
export { HeartHalfIcon as HeartHalf };

const HomeVariants = {
  "duo-solid": HomeIconDuoSolid,
  "solid": HomeIconSolid,
};

export const HomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeVariants[variant as keyof typeof HomeVariants]
      ?? HomeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeIcon instead. */
export { HomeIcon as Home };

const HourglassVariants = {
  "duo-solid": HourglassIconDuoSolid,
  "solid": HourglassIconSolid,
};

export const HourglassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HourglassVariants[variant as keyof typeof HourglassVariants]
      ?? HourglassVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HourglassIcon instead. */
export { HourglassIcon as Hourglass };
