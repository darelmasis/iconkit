import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DashboardIconSemibold,
  DatabaseIconSemibold,
  DiamondIconSemibold,
  DisplayIconSemibold,
  DollarIconSemibold,
  DriversLicenseIconSemibold,
  DropletIconSemibold,
} from "../../../icons/static/whiteboard/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DashboardVariants = {
  "semibold": DashboardIconSemibold,
};

export const DashboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DashboardVariants[variant as keyof typeof DashboardVariants]
      ?? DashboardVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DashboardIcon instead. */
export { DashboardIcon as Dashboard };

const DatabaseVariants = {
  "semibold": DatabaseIconSemibold,
};

export const DatabaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DatabaseVariants[variant as keyof typeof DatabaseVariants]
      ?? DatabaseVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DatabaseIcon instead. */
export { DatabaseIcon as Database };

const DiamondVariants = {
  "semibold": DiamondIconSemibold,
};

export const DiamondIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DiamondVariants[variant as keyof typeof DiamondVariants]
      ?? DiamondVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DiamondIcon instead. */
export { DiamondIcon as Diamond };

const DisplayVariants = {
  "semibold": DisplayIconSemibold,
};

export const DisplayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DisplayVariants[variant as keyof typeof DisplayVariants]
      ?? DisplayVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DisplayIcon instead. */
export { DisplayIcon as Display };

const DollarVariants = {
  "semibold": DollarIconSemibold,
};

export const DollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DollarVariants[variant as keyof typeof DollarVariants]
      ?? DollarVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DollarIcon instead. */
export { DollarIcon as Dollar };

const DriversLicenseVariants = {
  "semibold": DriversLicenseIconSemibold,
};

export const DriversLicenseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DriversLicenseVariants[variant as keyof typeof DriversLicenseVariants]
      ?? DriversLicenseVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DriversLicenseIcon instead. */
export { DriversLicenseIcon as DriversLicense };

const DropletVariants = {
  "semibold": DropletIconSemibold,
};

export const DropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletVariants[variant as keyof typeof DropletVariants]
      ?? DropletVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletIcon instead. */
export { DropletIcon as Droplet };
