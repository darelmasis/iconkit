import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassesAltIconLight as GlassesAltIconLightClassic, GlassesAltIconRegular as GlassesAltIconRegularClassic, GlassesAltIconSolid as GlassesAltIconSolidClassic, GlassesAltIconThin as GlassesAltIconThinClassic } from "../static/classic/g.js";
import { GlassesAltIconDefault as GlassesAltIconDefaultDuotone, GlassesAltIconLight as GlassesAltIconLightDuotone, GlassesAltIconRegular as GlassesAltIconRegularDuotone, GlassesAltIconThin as GlassesAltIconThinDuotone } from "../static/duotone/g.js";
import { GlassesAltIconLight as GlassesAltIconLightSharp, GlassesAltIconRegular as GlassesAltIconRegularSharp, GlassesAltIconSolid as GlassesAltIconSolidSharp, GlassesAltIconThin as GlassesAltIconThinSharp } from "../static/sharp/g.js";
import { GlassesAltIconLight as GlassesAltIconLightSharpDuotone, GlassesAltIconRegular as GlassesAltIconRegularSharpDuotone, GlassesAltIconSolid as GlassesAltIconSolidSharpDuotone, GlassesAltIconThin as GlassesAltIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassesAltIconLightClassic,
    "regular": GlassesAltIconRegularClassic,
    "solid": GlassesAltIconSolidClassic,
    "thin": GlassesAltIconThinClassic,
  },
  "duotone": {
    "default": GlassesAltIconDefaultDuotone,
    "light": GlassesAltIconLightDuotone,
    "regular": GlassesAltIconRegularDuotone,
    "thin": GlassesAltIconThinDuotone,
  },
  "sharp": {
    "light": GlassesAltIconLightSharp,
    "regular": GlassesAltIconRegularSharp,
    "solid": GlassesAltIconSolidSharp,
    "thin": GlassesAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassesAltIconLightSharpDuotone,
    "regular": GlassesAltIconRegularSharpDuotone,
    "solid": GlassesAltIconSolidSharpDuotone,
    "thin": GlassesAltIconThinSharpDuotone,
  },
};

export const GlassesAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
