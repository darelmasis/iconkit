import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WheelchairIconSolid,
  WifiIconSolid,
  WrenchIconSolid,
} from "../../../icons/static/mosaic/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WheelchairVariants = {
  "solid": WheelchairIconSolid,
};

export const WheelchairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairVariants[variant as keyof typeof WheelchairVariants]
      ?? WheelchairVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairIcon instead. */
export { WheelchairIcon as Wheelchair };

const WifiVariants = {
  "solid": WifiIconSolid,
};

export const WifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiVariants[variant as keyof typeof WifiVariants]
      ?? WifiVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiIcon instead. */
export { WifiIcon as Wifi };

const WrenchVariants = {
  "solid": WrenchIconSolid,
};

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WrenchVariants[variant as keyof typeof WrenchVariants]
      ?? WrenchVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WrenchIcon instead. */
export { WrenchIcon as Wrench };
