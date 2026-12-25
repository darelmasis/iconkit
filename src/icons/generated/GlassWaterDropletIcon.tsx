import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassWaterDropletIconLight as GlassWaterDropletIconLightClassic, GlassWaterDropletIconRegular as GlassWaterDropletIconRegularClassic, GlassWaterDropletIconSolid as GlassWaterDropletIconSolidClassic, GlassWaterDropletIconThin as GlassWaterDropletIconThinClassic } from "../static/classic/g.js";
import { GlassWaterDropletIconDefault as GlassWaterDropletIconDefaultDuotone, GlassWaterDropletIconLight as GlassWaterDropletIconLightDuotone, GlassWaterDropletIconRegular as GlassWaterDropletIconRegularDuotone, GlassWaterDropletIconThin as GlassWaterDropletIconThinDuotone } from "../static/duotone/g.js";
import { GlassWaterDropletIconLight as GlassWaterDropletIconLightSharp, GlassWaterDropletIconRegular as GlassWaterDropletIconRegularSharp, GlassWaterDropletIconSolid as GlassWaterDropletIconSolidSharp, GlassWaterDropletIconThin as GlassWaterDropletIconThinSharp } from "../static/sharp/g.js";
import { GlassWaterDropletIconLight as GlassWaterDropletIconLightSharpDuotone, GlassWaterDropletIconRegular as GlassWaterDropletIconRegularSharpDuotone, GlassWaterDropletIconSolid as GlassWaterDropletIconSolidSharpDuotone, GlassWaterDropletIconThin as GlassWaterDropletIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassWaterDropletIconLightClassic,
    "regular": GlassWaterDropletIconRegularClassic,
    "solid": GlassWaterDropletIconSolidClassic,
    "thin": GlassWaterDropletIconThinClassic,
  },
  "duotone": {
    "default": GlassWaterDropletIconDefaultDuotone,
    "light": GlassWaterDropletIconLightDuotone,
    "regular": GlassWaterDropletIconRegularDuotone,
    "thin": GlassWaterDropletIconThinDuotone,
  },
  "sharp": {
    "light": GlassWaterDropletIconLightSharp,
    "regular": GlassWaterDropletIconRegularSharp,
    "solid": GlassWaterDropletIconSolidSharp,
    "thin": GlassWaterDropletIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassWaterDropletIconLightSharpDuotone,
    "regular": GlassWaterDropletIconRegularSharpDuotone,
    "solid": GlassWaterDropletIconSolidSharpDuotone,
    "thin": GlassWaterDropletIconThinSharpDuotone,
  },
};

export const GlassWaterDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
