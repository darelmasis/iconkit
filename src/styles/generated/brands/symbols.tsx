import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  Icon11tyIconDefault,
  Icon42GroupIconDefault,
  Icon500pxIconDefault,
} from "../../../icons/static/brands/symbols.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const Icon11tyVariants = {
  "default": Icon11tyIconDefault,
};

export const Icon11tyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Icon11tyVariants[variant as keyof typeof Icon11tyVariants]
      ?? Icon11tyVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Icon11tyIcon instead. */
export { Icon11tyIcon as Icon11ty };

const Icon42GroupVariants = {
  "default": Icon42GroupIconDefault,
};

export const Icon42GroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Icon42GroupVariants[variant as keyof typeof Icon42GroupVariants]
      ?? Icon42GroupVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Icon42GroupIcon instead. */
export { Icon42GroupIcon as Icon42Group };

const Icon500pxVariants = {
  "default": Icon500pxIconDefault,
};

export const Icon500pxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Icon500pxVariants[variant as keyof typeof Icon500pxVariants]
      ?? Icon500pxVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Icon500pxIcon instead. */
export { Icon500pxIcon as Icon500px };
