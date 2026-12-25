import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HandIconSolid,
  HatCowboyIconSolid,
  HeadphonesIconSolid,
  HeartIconSolid,
  HomeIconSolid,
  HourglassIconSolid,
} from "../../../icons/static/vellum/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HandVariants = {
  "solid": HandIconSolid,
};

export const HandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandVariants[variant as keyof typeof HandVariants]
      ?? HandVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandIcon instead. */
export { HandIcon as Hand };

const HatCowboyVariants = {
  "solid": HatCowboyIconSolid,
};

export const HatCowboyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HatCowboyVariants[variant as keyof typeof HatCowboyVariants]
      ?? HatCowboyVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HatCowboyIcon instead. */
export { HatCowboyIcon as HatCowboy };

const HeadphonesVariants = {
  "solid": HeadphonesIconSolid,
};

export const HeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeadphonesVariants[variant as keyof typeof HeadphonesVariants]
      ?? HeadphonesVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeadphonesIcon instead. */
export { HeadphonesIcon as Headphones };

const HeartVariants = {
  "solid": HeartIconSolid,
};

export const HeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HeartVariants[variant as keyof typeof HeartVariants]
      ?? HeartVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HeartIcon instead. */
export { HeartIcon as Heart };

const HomeVariants = {
  "solid": HomeIconSolid,
};

export const HomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HomeVariants[variant as keyof typeof HomeVariants]
      ?? HomeVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HomeIcon instead. */
export { HomeIcon as Home };

const HourglassVariants = {
  "solid": HourglassIconSolid,
};

export const HourglassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HourglassVariants[variant as keyof typeof HourglassVariants]
      ?? HourglassVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HourglassIcon instead. */
export { HourglassIcon as Hourglass };
