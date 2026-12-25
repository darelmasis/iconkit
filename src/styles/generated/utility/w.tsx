import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WaterIconDuoSemibold,
  WaterIconFillSemibold,
  WaterIconSemibold,
  WheelchairIconDuoSemibold,
  WheelchairIconFillSemibold,
  WheelchairIconSemibold,
  WheelchairAltIconDuoSemibold,
  WheelchairAltIconFillSemibold,
  WheelchairAltIconSemibold,
  WifiIconDuoSemibold,
  WifiIconFillSemibold,
  WifiIconSemibold,
  WifiSlashIconDuoSemibold,
  WifiSlashIconFillSemibold,
  WifiSlashIconSemibold,
  WindIconDuoSemibold,
  WindIconFillSemibold,
  WindIconSemibold,
  WrenchIconDuoSemibold,
  WrenchIconFillSemibold,
  WrenchIconSemibold,
} from "../../../icons/static/utility/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WaterVariants = {
  "duo-semibold": WaterIconDuoSemibold,
  "fill-semibold": WaterIconFillSemibold,
  "semibold": WaterIconSemibold,
};

export const WaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WaterVariants[variant as keyof typeof WaterVariants]
      ?? WaterVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WaterIcon instead. */
export { WaterIcon as Water };

const WheelchairVariants = {
  "duo-semibold": WheelchairIconDuoSemibold,
  "fill-semibold": WheelchairIconFillSemibold,
  "semibold": WheelchairIconSemibold,
};

export const WheelchairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairVariants[variant as keyof typeof WheelchairVariants]
      ?? WheelchairVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairIcon instead. */
export { WheelchairIcon as Wheelchair };

const WheelchairAltVariants = {
  "duo-semibold": WheelchairAltIconDuoSemibold,
  "fill-semibold": WheelchairAltIconFillSemibold,
  "semibold": WheelchairAltIconSemibold,
};

export const WheelchairAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairAltVariants[variant as keyof typeof WheelchairAltVariants]
      ?? WheelchairAltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairAltIcon instead. */
export { WheelchairAltIcon as WheelchairAlt };

const WifiVariants = {
  "duo-semibold": WifiIconDuoSemibold,
  "fill-semibold": WifiIconFillSemibold,
  "semibold": WifiIconSemibold,
};

export const WifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiVariants[variant as keyof typeof WifiVariants]
      ?? WifiVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiIcon instead. */
export { WifiIcon as Wifi };

const WifiSlashVariants = {
  "duo-semibold": WifiSlashIconDuoSemibold,
  "fill-semibold": WifiSlashIconFillSemibold,
  "semibold": WifiSlashIconSemibold,
};

export const WifiSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiSlashVariants[variant as keyof typeof WifiSlashVariants]
      ?? WifiSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiSlashIcon instead. */
export { WifiSlashIcon as WifiSlash };

const WindVariants = {
  "duo-semibold": WindIconDuoSemibold,
  "fill-semibold": WindIconFillSemibold,
  "semibold": WindIconSemibold,
};

export const WindIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WindVariants[variant as keyof typeof WindVariants]
      ?? WindVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WindIcon instead. */
export { WindIcon as Wind };

const WrenchVariants = {
  "duo-semibold": WrenchIconDuoSemibold,
  "fill-semibold": WrenchIconFillSemibold,
  "semibold": WrenchIconSemibold,
};

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WrenchVariants[variant as keyof typeof WrenchVariants]
      ?? WrenchVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WrenchIcon instead. */
export { WrenchIcon as Wrench };
