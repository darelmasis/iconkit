import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HandIconDuoRegular,
  HandIconPressDuoRegular,
  HandIconPressRegular,
  HandIconRegular,
  HeadphonesIconDuoRegular,
  HeadphonesIconPressDuoRegular,
  HeadphonesIconPressRegular,
  HeadphonesIconRegular,
  HeartIconDuoRegular,
  HeartIconPressDuoRegular,
  HeartIconPressRegular,
  HeartIconRegular,
  HomeIconDuoRegular,
  HomeIconPressDuoRegular,
  HomeIconPressRegular,
  HomeIconRegular,
  HourglassIconDuoRegular,
  HourglassIconPressDuoRegular,
  HourglassIconPressRegular,
  HourglassIconRegular,
} from "../../../icons/static/slab/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HandVariants = {
  "duo-regular": HandIconDuoRegular,
  "press-duo-regular": HandIconPressDuoRegular,
  "press-regular": HandIconPressRegular,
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
  "press-duo-regular": HeadphonesIconPressDuoRegular,
  "press-regular": HeadphonesIconPressRegular,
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
  "press-duo-regular": HeartIconPressDuoRegular,
  "press-regular": HeartIconPressRegular,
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

const HomeVariants = {
  "duo-regular": HomeIconDuoRegular,
  "press-duo-regular": HomeIconPressDuoRegular,
  "press-regular": HomeIconPressRegular,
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
  "press-duo-regular": HourglassIconPressDuoRegular,
  "press-regular": HourglassIconPressRegular,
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
