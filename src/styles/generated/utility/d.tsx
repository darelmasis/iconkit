import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DashboardIconDuoSemibold,
  DashboardIconFillSemibold,
  DashboardIconSemibold,
  DatabaseIconDuoSemibold,
  DatabaseIconFillSemibold,
  DatabaseIconSemibold,
  DiamondIconDuoSemibold,
  DiamondIconFillSemibold,
  DiamondIconSemibold,
  DisplayIconDuoSemibold,
  DisplayIconFillSemibold,
  DisplayIconSemibold,
  DollarIconDuoSemibold,
  DollarIconFillSemibold,
  DollarIconSemibold,
  DriversLicenseIconDuoSemibold,
  DriversLicenseIconFillSemibold,
  DriversLicenseIconSemibold,
  DropletIconDuoSemibold,
  DropletIconFillSemibold,
  DropletIconSemibold,
} from "../../../icons/static/utility/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DashboardVariants = {
  "duo-semibold": DashboardIconDuoSemibold,
  "fill-semibold": DashboardIconFillSemibold,
  "semibold": DashboardIconSemibold,
};

export const DashboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DashboardVariants[variant as keyof typeof DashboardVariants]
      ?? DashboardVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DashboardIcon instead. */
export { DashboardIcon as Dashboard };

const DatabaseVariants = {
  "duo-semibold": DatabaseIconDuoSemibold,
  "fill-semibold": DatabaseIconFillSemibold,
  "semibold": DatabaseIconSemibold,
};

export const DatabaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DatabaseVariants[variant as keyof typeof DatabaseVariants]
      ?? DatabaseVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DatabaseIcon instead. */
export { DatabaseIcon as Database };

const DiamondVariants = {
  "duo-semibold": DiamondIconDuoSemibold,
  "fill-semibold": DiamondIconFillSemibold,
  "semibold": DiamondIconSemibold,
};

export const DiamondIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiamondVariants[variant as keyof typeof DiamondVariants]
      ?? DiamondVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiamondIcon instead. */
export { DiamondIcon as Diamond };

const DisplayVariants = {
  "duo-semibold": DisplayIconDuoSemibold,
  "fill-semibold": DisplayIconFillSemibold,
  "semibold": DisplayIconSemibold,
};

export const DisplayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DisplayVariants[variant as keyof typeof DisplayVariants]
      ?? DisplayVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DisplayIcon instead. */
export { DisplayIcon as Display };

const DollarVariants = {
  "duo-semibold": DollarIconDuoSemibold,
  "fill-semibold": DollarIconFillSemibold,
  "semibold": DollarIconSemibold,
};

export const DollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DollarVariants[variant as keyof typeof DollarVariants]
      ?? DollarVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DollarIcon instead. */
export { DollarIcon as Dollar };

const DriversLicenseVariants = {
  "duo-semibold": DriversLicenseIconDuoSemibold,
  "fill-semibold": DriversLicenseIconFillSemibold,
  "semibold": DriversLicenseIconSemibold,
};

export const DriversLicenseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DriversLicenseVariants[variant as keyof typeof DriversLicenseVariants]
      ?? DriversLicenseVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DriversLicenseIcon instead. */
export { DriversLicenseIcon as DriversLicense };

const DropletVariants = {
  "duo-semibold": DropletIconDuoSemibold,
  "fill-semibold": DropletIconFillSemibold,
  "semibold": DropletIconSemibold,
};

export const DropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletVariants[variant as keyof typeof DropletVariants]
      ?? DropletVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletIcon instead. */
export { DropletIcon as Droplet };
