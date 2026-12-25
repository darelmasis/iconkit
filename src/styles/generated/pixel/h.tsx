import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  HandIconRegular,
  HandPointDownIconRegular,
  HandPointLeftIconRegular,
  HandPointRightIconRegular,
  HandPointUpIconRegular,
  HeadphonesIconRegular,
  HeartIconRegular,
  HeartHalfIconRegular,
  HomeIconRegular,
  HourglassIconRegular,
} from "../../../icons/static/pixel/h.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const HandVariants = {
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

const HandPointDownVariants = {
  "regular": HandPointDownIconRegular,
};

export const HandPointDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointDownVariants[variant as keyof typeof HandPointDownVariants]
      ?? HandPointDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointDownIcon instead. */
export { HandPointDownIcon as HandPointDown };

const HandPointLeftVariants = {
  "regular": HandPointLeftIconRegular,
};

export const HandPointLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointLeftVariants[variant as keyof typeof HandPointLeftVariants]
      ?? HandPointLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointLeftIcon instead. */
export { HandPointLeftIcon as HandPointLeft };

const HandPointRightVariants = {
  "regular": HandPointRightIconRegular,
};

export const HandPointRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointRightVariants[variant as keyof typeof HandPointRightVariants]
      ?? HandPointRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointRightIcon instead. */
export { HandPointRightIcon as HandPointRight };

const HandPointUpVariants = {
  "regular": HandPointUpIconRegular,
};

export const HandPointUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = HandPointUpVariants[variant as keyof typeof HandPointUpVariants]
      ?? HandPointUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use HandPointUpIcon instead. */
export { HandPointUpIcon as HandPointUp };

const HeadphonesVariants = {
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
