import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlassHalfIconLight as GlassHalfIconLightClassic, GlassHalfIconRegular as GlassHalfIconRegularClassic, GlassHalfIconSolid as GlassHalfIconSolidClassic, GlassHalfIconThin as GlassHalfIconThinClassic } from "../static/classic/g.js";
import { GlassHalfIconDefault as GlassHalfIconDefaultDuotone, GlassHalfIconLight as GlassHalfIconLightDuotone, GlassHalfIconRegular as GlassHalfIconRegularDuotone, GlassHalfIconThin as GlassHalfIconThinDuotone } from "../static/duotone/g.js";
import { GlassHalfIconLight as GlassHalfIconLightSharp, GlassHalfIconRegular as GlassHalfIconRegularSharp, GlassHalfIconSolid as GlassHalfIconSolidSharp, GlassHalfIconThin as GlassHalfIconThinSharp } from "../static/sharp/g.js";
import { GlassHalfIconLight as GlassHalfIconLightSharpDuotone, GlassHalfIconRegular as GlassHalfIconRegularSharpDuotone, GlassHalfIconSolid as GlassHalfIconSolidSharpDuotone, GlassHalfIconThin as GlassHalfIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlassHalfIconLightClassic,
    "regular": GlassHalfIconRegularClassic,
    "solid": GlassHalfIconSolidClassic,
    "thin": GlassHalfIconThinClassic,
  },
  "duotone": {
    "default": GlassHalfIconDefaultDuotone,
    "light": GlassHalfIconLightDuotone,
    "regular": GlassHalfIconRegularDuotone,
    "thin": GlassHalfIconThinDuotone,
  },
  "sharp": {
    "light": GlassHalfIconLightSharp,
    "regular": GlassHalfIconRegularSharp,
    "solid": GlassHalfIconSolidSharp,
    "thin": GlassHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlassHalfIconLightSharpDuotone,
    "regular": GlassHalfIconRegularSharpDuotone,
    "solid": GlassHalfIconSolidSharpDuotone,
    "thin": GlassHalfIconThinSharpDuotone,
  },
};

export const GlassHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
