import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RectangleIconDuoRegular,
  RectangleIconPressDuoRegular,
  RectangleIconPressRegular,
  RectangleIconRegular,
  RectanglePortraitIconDuoRegular,
  RectanglePortraitIconPressDuoRegular,
  RectanglePortraitIconPressRegular,
  RectanglePortraitIconRegular,
  RectangleTallIconDuoRegular,
  RectangleTallIconPressDuoRegular,
  RectangleTallIconPressRegular,
  RectangleTallIconRegular,
  RectangleWideIconDuoRegular,
  RectangleWideIconPressDuoRegular,
  RectangleWideIconPressRegular,
  RectangleWideIconRegular,
} from "../../../icons/static/slab/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RectangleVariants = {
  "duo-regular": RectangleIconDuoRegular,
  "press-duo-regular": RectangleIconPressDuoRegular,
  "press-regular": RectangleIconPressRegular,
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
  "duo-regular": RectanglePortraitIconDuoRegular,
  "press-duo-regular": RectanglePortraitIconPressDuoRegular,
  "press-regular": RectanglePortraitIconPressRegular,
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
  "duo-regular": RectangleTallIconDuoRegular,
  "press-duo-regular": RectangleTallIconPressDuoRegular,
  "press-regular": RectangleTallIconPressRegular,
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
  "duo-regular": RectangleWideIconDuoRegular,
  "press-duo-regular": RectangleWideIconPressDuoRegular,
  "press-regular": RectangleWideIconPressRegular,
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
