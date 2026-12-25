import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RectangleIconRegular,
  RectanglePortraitIconRegular,
  RectangleTallIconRegular,
  RectangleWideIconRegular,
  RocketIconRegular,
} from "../../../icons/static/pixel/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RectangleVariants = {
  "regular": RectangleIconRegular,
};

export const RectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleVariants[variant as keyof typeof RectangleVariants]
      ?? RectangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleIcon instead. */
export { RectangleIcon as Rectangle };

const RectanglePortraitVariants = {
  "regular": RectanglePortraitIconRegular,
};

export const RectanglePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectanglePortraitVariants[variant as keyof typeof RectanglePortraitVariants]
      ?? RectanglePortraitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectanglePortraitIcon instead. */
export { RectanglePortraitIcon as RectanglePortrait };

const RectangleTallVariants = {
  "regular": RectangleTallIconRegular,
};

export const RectangleTallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleTallVariants[variant as keyof typeof RectangleTallVariants]
      ?? RectangleTallVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleTallIcon instead. */
export { RectangleTallIcon as RectangleTall };

const RectangleWideVariants = {
  "regular": RectangleWideIconRegular,
};

export const RectangleWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleWideVariants[variant as keyof typeof RectangleWideVariants]
      ?? RectangleWideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleWideIcon instead. */
export { RectangleWideIcon as RectangleWide };

const RocketVariants = {
  "regular": RocketIconRegular,
};

export const RocketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RocketVariants[variant as keyof typeof RocketVariants]
      ?? RocketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RocketIcon instead. */
export { RocketIcon as Rocket };
