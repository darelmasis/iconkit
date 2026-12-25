import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HandIconDuoRegular,
  HandIconFillRegular,
  HandIconRegular,
  HeadphonesIconDuoRegular,
  HeadphonesIconFillRegular,
  HeadphonesIconRegular,
  HeartIconDuoRegular,
  HeartIconFillRegular,
  HeartIconRegular,
  HeartHalfIconDuoRegular,
  HeartHalfIconFillRegular,
  HeartHalfIconRegular,
  HomeIconDuoRegular,
  HomeIconFillRegular,
  HomeIconRegular,
  HourglassIconDuoRegular,
  HourglassIconFillRegular,
  HourglassIconRegular,
} from "../../../icons/static/jelly/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HandVariants = {
  "duo-regular": HandIconDuoRegular,
  "fill-regular": HandIconFillRegular,
  "regular": HandIconRegular,
};

export const HandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandVariants[variant as keyof typeof HandVariants]
      ?? HandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandIcon instead. */
export { HandIcon as Hand };

const HeadphonesVariants = {
  "duo-regular": HeadphonesIconDuoRegular,
  "fill-regular": HeadphonesIconFillRegular,
  "regular": HeadphonesIconRegular,
};

export const HeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadphonesVariants[variant as keyof typeof HeadphonesVariants]
      ?? HeadphonesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadphonesIcon instead. */
export { HeadphonesIcon as Headphones };

const HeartVariants = {
  "duo-regular": HeartIconDuoRegular,
  "fill-regular": HeartIconFillRegular,
  "regular": HeartIconRegular,
};

export const HeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartVariants[variant as keyof typeof HeartVariants]
      ?? HeartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartIcon instead. */
export { HeartIcon as Heart };

const HeartHalfVariants = {
  "duo-regular": HeartHalfIconDuoRegular,
  "fill-regular": HeartHalfIconFillRegular,
  "regular": HeartHalfIconRegular,
};

export const HeartHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartHalfVariants[variant as keyof typeof HeartHalfVariants]
      ?? HeartHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartHalfIcon instead. */
export { HeartHalfIcon as HeartHalf };

const HomeVariants = {
  "duo-regular": HomeIconDuoRegular,
  "fill-regular": HomeIconFillRegular,
  "regular": HomeIconRegular,
};

export const HomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeVariants[variant as keyof typeof HomeVariants]
      ?? HomeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeIcon instead. */
export { HomeIcon as Home };

const HourglassVariants = {
  "duo-regular": HourglassIconDuoRegular,
  "fill-regular": HourglassIconFillRegular,
  "regular": HourglassIconRegular,
};

export const HourglassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HourglassVariants[variant as keyof typeof HourglassVariants]
      ?? HourglassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HourglassIcon instead. */
export { HourglassIcon as Hourglass };
