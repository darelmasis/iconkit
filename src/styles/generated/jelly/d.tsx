import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DashboardIconDuoRegular,
  DashboardIconFillRegular,
  DashboardIconRegular,
  DatabaseIconDuoRegular,
  DatabaseIconFillRegular,
  DatabaseIconRegular,
  DesktopIconDuoRegular,
  DesktopIconFillRegular,
  DesktopIconRegular,
  DoorClosedIconDuoRegular,
  DoorClosedIconFillRegular,
  DoorClosedIconRegular,
  DropletIconDuoRegular,
  DropletIconFillRegular,
  DropletIconRegular,
} from "../../../icons/static/jelly/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DashboardVariants = {
  "duo-regular": DashboardIconDuoRegular,
  "fill-regular": DashboardIconFillRegular,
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
  "fill-regular": DatabaseIconFillRegular,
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
  "fill-regular": DesktopIconFillRegular,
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

const DoorClosedVariants = {
  "duo-regular": DoorClosedIconDuoRegular,
  "fill-regular": DoorClosedIconFillRegular,
  "regular": DoorClosedIconRegular,
};

export const DoorClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DoorClosedVariants[variant as keyof typeof DoorClosedVariants]
      ?? DoorClosedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DoorClosedIcon instead. */
export { DoorClosedIcon as DoorClosed };

const DropletVariants = {
  "duo-regular": DropletIconDuoRegular,
  "fill-regular": DropletIconFillRegular,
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
