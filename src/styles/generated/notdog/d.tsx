import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DIconDuoSolid,
  DIconSolid,
  DashboardIconDuoSolid,
  DashboardIconSolid,
  DatabaseIconDuoSolid,
  DatabaseIconSolid,
  DesktopIconDuoSolid,
  DesktopIconSolid,
  DropletIconDuoSolid,
  DropletIconSolid,
} from "../../../icons/static/notdog/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DVariants = {
  "duo-solid": DIconDuoSolid,
  "solid": DIconSolid,
};

export const DIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DVariants[variant as keyof typeof DVariants]
      ?? DVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DIcon instead. */
export { DIcon as D };

const DashboardVariants = {
  "duo-solid": DashboardIconDuoSolid,
  "solid": DashboardIconSolid,
};

export const DashboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DashboardVariants[variant as keyof typeof DashboardVariants]
      ?? DashboardVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DashboardIcon instead. */
export { DashboardIcon as Dashboard };

const DatabaseVariants = {
  "duo-solid": DatabaseIconDuoSolid,
  "solid": DatabaseIconSolid,
};

export const DatabaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DatabaseVariants[variant as keyof typeof DatabaseVariants]
      ?? DatabaseVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DatabaseIcon instead. */
export { DatabaseIcon as Database };

const DesktopVariants = {
  "duo-solid": DesktopIconDuoSolid,
  "solid": DesktopIconSolid,
};

export const DesktopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopVariants[variant as keyof typeof DesktopVariants]
      ?? DesktopVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopIcon instead. */
export { DesktopIcon as Desktop };

const DropletVariants = {
  "duo-solid": DropletIconDuoSolid,
  "solid": DropletIconSolid,
};

export const DropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletVariants[variant as keyof typeof DropletVariants]
      ?? DropletVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletIcon instead. */
export { DropletIcon as Droplet };
