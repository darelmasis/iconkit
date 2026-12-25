import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  RectangleIconDuoRegular,
  RectangleIconFillRegular,
  RectangleIconRegular,
  RectanglePortraitIconDuoRegular,
  RectanglePortraitIconFillRegular,
  RectanglePortraitIconRegular,
  RectangleTallIconDuoRegular,
  RectangleTallIconFillRegular,
  RectangleTallIconRegular,
  RectangleWideIconDuoRegular,
  RectangleWideIconFillRegular,
  RectangleWideIconRegular,
} from "../../../icons/static/jelly/r.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const RectangleVariants = {
  "duo-regular": RectangleIconDuoRegular,
  "fill-regular": RectangleIconFillRegular,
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
  "fill-regular": RectanglePortraitIconFillRegular,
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
  "fill-regular": RectangleTallIconFillRegular,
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
  "fill-regular": RectangleWideIconFillRegular,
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
