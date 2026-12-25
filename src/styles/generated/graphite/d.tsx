import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DashboardIconThin,
  DatabaseIconThin,
  DesktopIconThin,
  DropletIconThin,
} from "../../../icons/static/graphite/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DashboardVariants = {
  "thin": DashboardIconThin,
};

export const DashboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DashboardVariants[variant as keyof typeof DashboardVariants]
      ?? DashboardVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DashboardIcon instead. */
export { DashboardIcon as Dashboard };

const DatabaseVariants = {
  "thin": DatabaseIconThin,
};

export const DatabaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DatabaseVariants[variant as keyof typeof DatabaseVariants]
      ?? DatabaseVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DatabaseIcon instead. */
export { DatabaseIcon as Database };

const DesktopVariants = {
  "thin": DesktopIconThin,
};

export const DesktopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopVariants[variant as keyof typeof DesktopVariants]
      ?? DesktopVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopIcon instead. */
export { DesktopIcon as Desktop };

const DropletVariants = {
  "thin": DropletIconThin,
};

export const DropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletVariants[variant as keyof typeof DropletVariants]
      ?? DropletVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletIcon instead. */
export { DropletIcon as Droplet };
