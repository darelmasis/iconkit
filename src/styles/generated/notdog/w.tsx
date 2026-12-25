import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WheelchairIconDuoSolid,
  WheelchairIconSolid,
  WifiIconDuoSolid,
  WifiIconSolid,
  WifiSlashIconDuoSolid,
  WifiSlashIconSolid,
  WrenchIconDuoSolid,
  WrenchIconSolid,
} from "../../../icons/static/notdog/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WheelchairVariants = {
  "duo-solid": WheelchairIconDuoSolid,
  "solid": WheelchairIconSolid,
};

export const WheelchairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairVariants[variant as keyof typeof WheelchairVariants]
      ?? WheelchairVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairIcon instead. */
export { WheelchairIcon as Wheelchair };

const WifiVariants = {
  "duo-solid": WifiIconDuoSolid,
  "solid": WifiIconSolid,
};

export const WifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiVariants[variant as keyof typeof WifiVariants]
      ?? WifiVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiIcon instead. */
export { WifiIcon as Wifi };

const WifiSlashVariants = {
  "duo-solid": WifiSlashIconDuoSolid,
  "solid": WifiSlashIconSolid,
};

export const WifiSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiSlashVariants[variant as keyof typeof WifiSlashVariants]
      ?? WifiSlashVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiSlashIcon instead. */
export { WifiSlashIcon as WifiSlash };

const WrenchVariants = {
  "duo-solid": WrenchIconDuoSolid,
  "solid": WrenchIconSolid,
};

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WrenchVariants[variant as keyof typeof WrenchVariants]
      ?? WrenchVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WrenchIcon instead. */
export { WrenchIcon as Wrench };
