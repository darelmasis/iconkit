import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassWaterIconLight as GlassWaterIconLightClassic, GlassWaterIconRegular as GlassWaterIconRegularClassic, GlassWaterIconSolid as GlassWaterIconSolidClassic, GlassWaterIconThin as GlassWaterIconThinClassic } from "../static/classic/g.js";
import { GlassWaterIconDefault as GlassWaterIconDefaultDuotone, GlassWaterIconLight as GlassWaterIconLightDuotone, GlassWaterIconRegular as GlassWaterIconRegularDuotone, GlassWaterIconThin as GlassWaterIconThinDuotone } from "../static/duotone/g.js";
import { GlassWaterIconLight as GlassWaterIconLightSharp, GlassWaterIconRegular as GlassWaterIconRegularSharp, GlassWaterIconSolid as GlassWaterIconSolidSharp, GlassWaterIconThin as GlassWaterIconThinSharp } from "../static/sharp/g.js";
import { GlassWaterIconLight as GlassWaterIconLightSharpDuotone, GlassWaterIconRegular as GlassWaterIconRegularSharpDuotone, GlassWaterIconSolid as GlassWaterIconSolidSharpDuotone, GlassWaterIconThin as GlassWaterIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassWaterIconLightClassic,
    "regular": GlassWaterIconRegularClassic,
    "solid": GlassWaterIconSolidClassic,
    "thin": GlassWaterIconThinClassic,
  },
  "duotone": {
    "default": GlassWaterIconDefaultDuotone,
    "light": GlassWaterIconLightDuotone,
    "regular": GlassWaterIconRegularDuotone,
    "thin": GlassWaterIconThinDuotone,
  },
  "sharp": {
    "light": GlassWaterIconLightSharp,
    "regular": GlassWaterIconRegularSharp,
    "solid": GlassWaterIconSolidSharp,
    "thin": GlassWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassWaterIconLightSharpDuotone,
    "regular": GlassWaterIconRegularSharpDuotone,
    "solid": GlassWaterIconSolidSharpDuotone,
    "thin": GlassWaterIconThinSharpDuotone,
  },
};

export const GlassWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
