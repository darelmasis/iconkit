import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  WheelchairAltIconDuoRegular,
  WheelchairAltIconFillRegular,
  WheelchairAltIconRegular,
  WifiIconDuoRegular,
  WifiIconFillRegular,
  WifiIconRegular,
  Wifi1IconDuoRegular,
  Wifi1IconFillRegular,
  Wifi1IconRegular,
  Wifi2IconDuoRegular,
  Wifi2IconFillRegular,
  Wifi2IconRegular,
  WifiSlashIconDuoRegular,
  WifiSlashIconFillRegular,
  WifiSlashIconRegular,
  WrenchIconDuoRegular,
  WrenchIconFillRegular,
  WrenchIconRegular,
} from "../../../icons/static/jelly/w.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const WheelchairAltVariants = {
  "duo-regular": WheelchairAltIconDuoRegular,
  "fill-regular": WheelchairAltIconFillRegular,
  "regular": WheelchairAltIconRegular,
};

export const WheelchairAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WheelchairAltVariants[variant as keyof typeof WheelchairAltVariants]
      ?? WheelchairAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WheelchairAltIcon instead. */
export { WheelchairAltIcon as WheelchairAlt };

const WifiVariants = {
  "duo-regular": WifiIconDuoRegular,
  "fill-regular": WifiIconFillRegular,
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

const Wifi1Variants = {
  "duo-regular": Wifi1IconDuoRegular,
  "fill-regular": Wifi1IconFillRegular,
  "regular": Wifi1IconRegular,
};

export const Wifi1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Wifi1Variants[variant as keyof typeof Wifi1Variants]
      ?? Wifi1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Wifi1Icon instead. */
export { Wifi1Icon as Wifi1 };

const Wifi2Variants = {
  "duo-regular": Wifi2IconDuoRegular,
  "fill-regular": Wifi2IconFillRegular,
  "regular": Wifi2IconRegular,
};

export const Wifi2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Wifi2Variants[variant as keyof typeof Wifi2Variants]
      ?? Wifi2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Wifi2Icon instead. */
export { Wifi2Icon as Wifi2 };

const WifiSlashVariants = {
  "duo-regular": WifiSlashIconDuoRegular,
  "fill-regular": WifiSlashIconFillRegular,
  "regular": WifiSlashIconRegular,
};

export const WifiSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = WifiSlashVariants[variant as keyof typeof WifiSlashVariants]
      ?? WifiSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use WifiSlashIcon instead. */
export { WifiSlashIcon as WifiSlash };

const WrenchVariants = {
  "duo-regular": WrenchIconDuoRegular,
  "fill-regular": WrenchIconFillRegular,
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
