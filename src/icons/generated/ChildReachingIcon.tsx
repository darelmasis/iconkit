import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChildReachingIconLight as ChildReachingIconLightClassic, ChildReachingIconRegular as ChildReachingIconRegularClassic, ChildReachingIconSolid as ChildReachingIconSolidClassic, ChildReachingIconThin as ChildReachingIconThinClassic } from "../static/classic/c.js";
import { ChildReachingIconDefault as ChildReachingIconDefaultDuotone, ChildReachingIconLight as ChildReachingIconLightDuotone, ChildReachingIconRegular as ChildReachingIconRegularDuotone, ChildReachingIconThin as ChildReachingIconThinDuotone } from "../static/duotone/c.js";
import { ChildReachingIconLight as ChildReachingIconLightSharp, ChildReachingIconRegular as ChildReachingIconRegularSharp, ChildReachingIconSolid as ChildReachingIconSolidSharp, ChildReachingIconThin as ChildReachingIconThinSharp } from "../static/sharp/c.js";
import { ChildReachingIconLight as ChildReachingIconLightSharpDuotone, ChildReachingIconRegular as ChildReachingIconRegularSharpDuotone, ChildReachingIconSolid as ChildReachingIconSolidSharpDuotone, ChildReachingIconThin as ChildReachingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChildReachingIconLightClassic,
    "regular": ChildReachingIconRegularClassic,
    "solid": ChildReachingIconSolidClassic,
    "thin": ChildReachingIconThinClassic,
  },
  "duotone": {
    "default": ChildReachingIconDefaultDuotone,
    "light": ChildReachingIconLightDuotone,
    "regular": ChildReachingIconRegularDuotone,
    "thin": ChildReachingIconThinDuotone,
  },
  "sharp": {
    "light": ChildReachingIconLightSharp,
    "regular": ChildReachingIconRegularSharp,
    "solid": ChildReachingIconSolidSharp,
    "thin": ChildReachingIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChildReachingIconLightSharpDuotone,
    "regular": ChildReachingIconRegularSharpDuotone,
    "solid": ChildReachingIconSolidSharpDuotone,
    "thin": ChildReachingIconThinSharpDuotone,
  },
};

export const ChildReachingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
