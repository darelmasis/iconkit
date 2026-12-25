import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WheelchairIconThin,
  WifiIconThin,
  WrenchIconThin,
} from "../../../icons/static/graphite/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WheelchairVariants = {
  "thin": WheelchairIconThin,
};

export const WheelchairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairVariants[variant as keyof typeof WheelchairVariants]
      ?? WheelchairVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairIcon instead. */
export { WheelchairIcon as Wheelchair };

const WifiVariants = {
  "thin": WifiIconThin,
};

export const WifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiVariants[variant as keyof typeof WifiVariants]
      ?? WifiVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiIcon instead. */
export { WifiIcon as Wifi };

const WrenchVariants = {
  "thin": WrenchIconThin,
};

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WrenchVariants[variant as keyof typeof WrenchVariants]
      ?? WrenchVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WrenchIcon instead. */
export { WrenchIcon as Wrench };
