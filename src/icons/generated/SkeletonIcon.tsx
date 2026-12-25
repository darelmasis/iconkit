import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SkeletonIconLight as SkeletonIconLightClassic, SkeletonIconRegular as SkeletonIconRegularClassic, SkeletonIconSolid as SkeletonIconSolidClassic, SkeletonIconThin as SkeletonIconThinClassic } from "../static/classic/s.js";
import { SkeletonIconDefault as SkeletonIconDefaultDuotone, SkeletonIconLight as SkeletonIconLightDuotone, SkeletonIconRegular as SkeletonIconRegularDuotone, SkeletonIconThin as SkeletonIconThinDuotone } from "../static/duotone/s.js";
import { SkeletonIconLight as SkeletonIconLightSharp, SkeletonIconRegular as SkeletonIconRegularSharp, SkeletonIconSolid as SkeletonIconSolidSharp, SkeletonIconThin as SkeletonIconThinSharp } from "../static/sharp/s.js";
import { SkeletonIconLight as SkeletonIconLightSharpDuotone, SkeletonIconRegular as SkeletonIconRegularSharpDuotone, SkeletonIconSolid as SkeletonIconSolidSharpDuotone, SkeletonIconThin as SkeletonIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SkeletonIconLightClassic,
    "regular": SkeletonIconRegularClassic,
    "solid": SkeletonIconSolidClassic,
    "thin": SkeletonIconThinClassic,
  },
  "duotone": {
    "default": SkeletonIconDefaultDuotone,
    "light": SkeletonIconLightDuotone,
    "regular": SkeletonIconRegularDuotone,
    "thin": SkeletonIconThinDuotone,
  },
  "sharp": {
    "light": SkeletonIconLightSharp,
    "regular": SkeletonIconRegularSharp,
    "solid": SkeletonIconSolidSharp,
    "thin": SkeletonIconThinSharp,
  },
  "sharp-duotone": {
    "light": SkeletonIconLightSharpDuotone,
    "regular": SkeletonIconRegularSharpDuotone,
    "solid": SkeletonIconSolidSharpDuotone,
    "thin": SkeletonIconThinSharpDuotone,
  },
};

export const SkeletonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
