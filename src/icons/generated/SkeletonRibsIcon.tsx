import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SkeletonRibsIconLight as SkeletonRibsIconLightClassic, SkeletonRibsIconRegular as SkeletonRibsIconRegularClassic, SkeletonRibsIconSolid as SkeletonRibsIconSolidClassic, SkeletonRibsIconThin as SkeletonRibsIconThinClassic } from "../static/classic/s.js";
import { SkeletonRibsIconDefault as SkeletonRibsIconDefaultDuotone, SkeletonRibsIconLight as SkeletonRibsIconLightDuotone, SkeletonRibsIconRegular as SkeletonRibsIconRegularDuotone, SkeletonRibsIconThin as SkeletonRibsIconThinDuotone } from "../static/duotone/s.js";
import { SkeletonRibsIconLight as SkeletonRibsIconLightSharp, SkeletonRibsIconRegular as SkeletonRibsIconRegularSharp, SkeletonRibsIconSolid as SkeletonRibsIconSolidSharp, SkeletonRibsIconThin as SkeletonRibsIconThinSharp } from "../static/sharp/s.js";
import { SkeletonRibsIconLight as SkeletonRibsIconLightSharpDuotone, SkeletonRibsIconRegular as SkeletonRibsIconRegularSharpDuotone, SkeletonRibsIconSolid as SkeletonRibsIconSolidSharpDuotone, SkeletonRibsIconThin as SkeletonRibsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SkeletonRibsIconLightClassic,
    "regular": SkeletonRibsIconRegularClassic,
    "solid": SkeletonRibsIconSolidClassic,
    "thin": SkeletonRibsIconThinClassic,
  },
  "duotone": {
    "default": SkeletonRibsIconDefaultDuotone,
    "light": SkeletonRibsIconLightDuotone,
    "regular": SkeletonRibsIconRegularDuotone,
    "thin": SkeletonRibsIconThinDuotone,
  },
  "sharp": {
    "light": SkeletonRibsIconLightSharp,
    "regular": SkeletonRibsIconRegularSharp,
    "solid": SkeletonRibsIconSolidSharp,
    "thin": SkeletonRibsIconThinSharp,
  },
  "sharp-duotone": {
    "light": SkeletonRibsIconLightSharpDuotone,
    "regular": SkeletonRibsIconRegularSharpDuotone,
    "solid": SkeletonRibsIconSolidSharpDuotone,
    "thin": SkeletonRibsIconThinSharpDuotone,
  },
};

export const SkeletonRibsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
