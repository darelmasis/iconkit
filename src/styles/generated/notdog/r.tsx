import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RectangleIconDuoSolid,
  RectangleIconSolid,
  RectanglePortraitIconDuoSolid,
  RectanglePortraitIconSolid,
  RectangleTallIconDuoSolid,
  RectangleTallIconSolid,
  RectangleWideIconDuoSolid,
  RectangleWideIconSolid,
} from "../../../icons/static/notdog/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RectangleVariants = {
  "duo-solid": RectangleIconDuoSolid,
  "solid": RectangleIconSolid,
};

export const RectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleVariants[variant as keyof typeof RectangleVariants]
      ?? RectangleVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleIcon instead. */
export { RectangleIcon as Rectangle };

const RectanglePortraitVariants = {
  "duo-solid": RectanglePortraitIconDuoSolid,
  "solid": RectanglePortraitIconSolid,
};

export const RectanglePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectanglePortraitVariants[variant as keyof typeof RectanglePortraitVariants]
      ?? RectanglePortraitVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectanglePortraitIcon instead. */
export { RectanglePortraitIcon as RectanglePortrait };

const RectangleTallVariants = {
  "duo-solid": RectangleTallIconDuoSolid,
  "solid": RectangleTallIconSolid,
};

export const RectangleTallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleTallVariants[variant as keyof typeof RectangleTallVariants]
      ?? RectangleTallVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleTallIcon instead. */
export { RectangleTallIcon as RectangleTall };

const RectangleWideVariants = {
  "duo-solid": RectangleWideIconDuoSolid,
  "solid": RectangleWideIconSolid,
};

export const RectangleWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = RectangleWideVariants[variant as keyof typeof RectangleWideVariants]
      ?? RectangleWideVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use RectangleWideIcon instead. */
export { RectangleWideIcon as RectangleWide };
