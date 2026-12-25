import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  DashboardIconSolid,
  DatabaseIconSolid,
  DesktopIconSolid,
  DinosaurIconSolid,
  DonutIconSolid,
  DropletIconSolid,
} from "../../../icons/static/vellum/d.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const DashboardVariants = {
  "solid": DashboardIconSolid,
};

export const DashboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DashboardVariants[variant as keyof typeof DashboardVariants]
      ?? DashboardVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DashboardIcon instead. */
export { DashboardIcon as Dashboard };

const DatabaseVariants = {
  "solid": DatabaseIconSolid,
};

export const DatabaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DatabaseVariants[variant as keyof typeof DatabaseVariants]
      ?? DatabaseVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DatabaseIcon instead. */
export { DatabaseIcon as Database };

const DesktopVariants = {
  "solid": DesktopIconSolid,
};

export const DesktopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DesktopVariants[variant as keyof typeof DesktopVariants]
      ?? DesktopVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DesktopIcon instead. */
export { DesktopIcon as Desktop };

const DinosaurVariants = {
  "solid": DinosaurIconSolid,
};

export const DinosaurIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DinosaurVariants[variant as keyof typeof DinosaurVariants]
      ?? DinosaurVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DinosaurIcon instead. */
export { DinosaurIcon as Dinosaur };

const DonutVariants = {
  "solid": DonutIconSolid,
};

export const DonutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DonutVariants[variant as keyof typeof DonutVariants]
      ?? DonutVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DonutIcon instead. */
export { DonutIcon as Donut };

const DropletVariants = {
  "solid": DropletIconSolid,
};

export const DropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = DropletVariants[variant as keyof typeof DropletVariants]
      ?? DropletVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use DropletIcon instead. */
export { DropletIcon as Droplet };
