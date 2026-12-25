import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassEmptyIconLight as GlassEmptyIconLightClassic, GlassEmptyIconRegular as GlassEmptyIconRegularClassic, GlassEmptyIconSolid as GlassEmptyIconSolidClassic, GlassEmptyIconThin as GlassEmptyIconThinClassic } from "../static/classic/g.js";
import { GlassEmptyIconLight as GlassEmptyIconLightDuotone, GlassEmptyIconRegular as GlassEmptyIconRegularDuotone, GlassEmptyIconThin as GlassEmptyIconThinDuotone } from "../static/duotone/g.js";
import { GlassEmptyIconLight as GlassEmptyIconLightSharp, GlassEmptyIconRegular as GlassEmptyIconRegularSharp, GlassEmptyIconSolid as GlassEmptyIconSolidSharp, GlassEmptyIconThin as GlassEmptyIconThinSharp } from "../static/sharp/g.js";
import { GlassEmptyIconLight as GlassEmptyIconLightSharpDuotone, GlassEmptyIconRegular as GlassEmptyIconRegularSharpDuotone, GlassEmptyIconThin as GlassEmptyIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassEmptyIconLightClassic,
    "regular": GlassEmptyIconRegularClassic,
    "solid": GlassEmptyIconSolidClassic,
    "thin": GlassEmptyIconThinClassic,
  },
  "duotone": {
    "light": GlassEmptyIconLightDuotone,
    "regular": GlassEmptyIconRegularDuotone,
    "thin": GlassEmptyIconThinDuotone,
  },
  "sharp": {
    "light": GlassEmptyIconLightSharp,
    "regular": GlassEmptyIconRegularSharp,
    "solid": GlassEmptyIconSolidSharp,
    "thin": GlassEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassEmptyIconLightSharpDuotone,
    "regular": GlassEmptyIconRegularSharpDuotone,
    "thin": GlassEmptyIconThinSharpDuotone,
  },
};

export const GlassEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
