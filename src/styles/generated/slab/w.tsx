import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WheelchairIconDuoRegular,
  WheelchairIconPressDuoRegular,
  WheelchairIconPressRegular,
  WheelchairIconRegular,
  WifiIconDuoRegular,
  WifiIconPressDuoRegular,
  WifiIconPressRegular,
  WifiIconRegular,
  WrenchIconDuoRegular,
  WrenchIconPressDuoRegular,
  WrenchIconPressRegular,
  WrenchIconRegular,
} from "../../../icons/static/slab/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WheelchairVariants = {
  "duo-regular": WheelchairIconDuoRegular,
  "press-duo-regular": WheelchairIconPressDuoRegular,
  "press-regular": WheelchairIconPressRegular,
  "regular": WheelchairIconRegular,
};

export const WheelchairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairVariants[variant as keyof typeof WheelchairVariants]
      ?? WheelchairVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairIcon instead. */
export { WheelchairIcon as Wheelchair };

const WifiVariants = {
  "duo-regular": WifiIconDuoRegular,
  "press-duo-regular": WifiIconPressDuoRegular,
  "press-regular": WifiIconPressRegular,
  "regular": WifiIconRegular,
};

export const WifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiVariants[variant as keyof typeof WifiVariants]
      ?? WifiVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiIcon instead. */
export { WifiIcon as Wifi };

const WrenchVariants = {
  "duo-regular": WrenchIconDuoRegular,
  "press-duo-regular": WrenchIconPressDuoRegular,
  "press-regular": WrenchIconPressRegular,
  "regular": WrenchIconRegular,
};

export const WrenchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WrenchVariants[variant as keyof typeof WrenchVariants]
      ?? WrenchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WrenchIcon instead. */
export { WrenchIcon as Wrench };
