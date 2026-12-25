import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RectangleIconSolid,
  RectanglePortraitIconSolid,
  RectangleTallIconSolid,
  RectangleWideIconSolid,
} from "../../../icons/static/mosaic/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RectangleVariants = {
  "solid": RectangleIconSolid,
};

export const RectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleVariants[variant as keyof typeof RectangleVariants]
      ?? RectangleVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleIcon instead. */
export { RectangleIcon as Rectangle };

const RectanglePortraitVariants = {
  "solid": RectanglePortraitIconSolid,
};

export const RectanglePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectanglePortraitVariants[variant as keyof typeof RectanglePortraitVariants]
      ?? RectanglePortraitVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectanglePortraitIcon instead. */
export { RectanglePortraitIcon as RectanglePortrait };

const RectangleTallVariants = {
  "solid": RectangleTallIconSolid,
};

export const RectangleTallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleTallVariants[variant as keyof typeof RectangleTallVariants]
      ?? RectangleTallVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleTallIcon instead. */
export { RectangleTallIcon as RectangleTall };

const RectangleWideVariants = {
  "solid": RectangleWideIconSolid,
};

export const RectangleWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleWideVariants[variant as keyof typeof RectangleWideVariants]
      ?? RectangleWideVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleWideIcon instead. */
export { RectangleWideIcon as RectangleWide };
