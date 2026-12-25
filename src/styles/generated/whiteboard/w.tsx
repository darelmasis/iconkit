import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WaterIconSemibold,
  WheelchairIconSemibold,
  WheelchairAltIconSemibold,
  WifiIconSemibold,
  WifiSlashIconSemibold,
  WindIconSemibold,
  WrenchIconSemibold,
} from "../../../icons/static/whiteboard/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WaterVariants = {
  "semibold": WaterIconSemibold,
};

export const WaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaterVariants[variant as keyof typeof WaterVariants]
      ?? WaterVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaterIcon instead. */
export { WaterIcon as Water };

const WheelchairVariants = {
  "semibold": WheelchairIconSemibold,
};

export const WheelchairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairVariants[variant as keyof typeof WheelchairVariants]
      ?? WheelchairVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairIcon instead. */
export { WheelchairIcon as Wheelchair };

const WheelchairAltVariants = {
  "semibold": WheelchairAltIconSemibold,
};

export const WheelchairAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairAltVariants[variant as keyof typeof WheelchairAltVariants]
      ?? WheelchairAltVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairAltIcon instead. */
export { WheelchairAltIcon as WheelchairAlt };

const WifiVariants = {
  "semibold": WifiIconSemibold,
};

export const WifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiVariants[variant as keyof typeof WifiVariants]
      ?? WifiVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiIcon instead. */
export { WifiIcon as Wifi };

const WifiSlashVariants = {
  "semibold": WifiSlashIconSemibold,
};

export const WifiSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiSlashVariants[variant as keyof typeof WifiSlashVariants]
      ?? WifiSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiSlashIcon instead. */
export { WifiSlashIcon as WifiSlash };

const WindVariants = {
  "semibold": WindIconSemibold,
};

export const WindIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindVariants[variant as keyof typeof WindVariants]
      ?? WindVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindIcon instead. */
export { WindIcon as Wind };

const WrenchVariants = {
  "semibold": WrenchIconSemibold,
};

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WrenchVariants[variant as keyof typeof WrenchVariants]
      ?? WrenchVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WrenchIcon instead. */
export { WrenchIcon as Wrench };
