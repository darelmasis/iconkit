import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  YIconLight,
  YIconRegular,
  YIconThin,
  YinYangIconDefault,
  YinYangIconLight,
  YinYangIconRegular,
  YinYangIconThin,
} from "../../../icons/static/duotone/y.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const YVariants = {
  "light": YIconLight,
  "regular": YIconRegular,
  "thin": YIconThin,
};

export const YIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YVariants[variant as keyof typeof YVariants]
      ?? YVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YIcon instead. */
export { YIcon as Y };

const YinYangVariants = {
  "default": YinYangIconDefault,
  "light": YinYangIconLight,
  "regular": YinYangIconRegular,
  "thin": YinYangIconThin,
};

export const YinYangIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = YinYangVariants[variant as keyof typeof YinYangVariants]
      ?? YinYangVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use YinYangIcon instead. */
export { YinYangIcon as YinYang };
