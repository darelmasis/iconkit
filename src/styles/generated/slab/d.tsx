import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DashboardIconDuoRegular,
  DashboardIconPressDuoRegular,
  DashboardIconPressRegular,
  DashboardIconRegular,
  DatabaseIconDuoRegular,
  DatabaseIconPressDuoRegular,
  DatabaseIconPressRegular,
  DatabaseIconRegular,
  DesktopIconDuoRegular,
  DesktopIconPressDuoRegular,
  DesktopIconPressRegular,
  DesktopIconRegular,
  DropletIconDuoRegular,
  DropletIconPressDuoRegular,
  DropletIconPressRegular,
  DropletIconRegular,
} from "../../../icons/static/slab/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DashboardVariants = {
  "duo-regular": DashboardIconDuoRegular,
  "press-duo-regular": DashboardIconPressDuoRegular,
  "press-regular": DashboardIconPressRegular,
  "regular": DashboardIconRegular,
};

export const DashboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DashboardVariants[variant as keyof typeof DashboardVariants]
      ?? DashboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DashboardIcon instead. */
export { DashboardIcon as Dashboard };

const DatabaseVariants = {
  "duo-regular": DatabaseIconDuoRegular,
  "press-duo-regular": DatabaseIconPressDuoRegular,
  "press-regular": DatabaseIconPressRegular,
  "regular": DatabaseIconRegular,
};

export const DatabaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DatabaseVariants[variant as keyof typeof DatabaseVariants]
      ?? DatabaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DatabaseIcon instead. */
export { DatabaseIcon as Database };

const DesktopVariants = {
  "duo-regular": DesktopIconDuoRegular,
  "press-duo-regular": DesktopIconPressDuoRegular,
  "press-regular": DesktopIconPressRegular,
  "regular": DesktopIconRegular,
};

export const DesktopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopVariants[variant as keyof typeof DesktopVariants]
      ?? DesktopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopIcon instead. */
export { DesktopIcon as Desktop };

const DropletVariants = {
  "duo-regular": DropletIconDuoRegular,
  "press-duo-regular": DropletIconPressDuoRegular,
  "press-regular": DropletIconPressRegular,
  "regular": DropletIconRegular,
};

export const DropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletVariants[variant as keyof typeof DropletVariants]
      ?? DropletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletIcon instead. */
export { DropletIcon as Droplet };
