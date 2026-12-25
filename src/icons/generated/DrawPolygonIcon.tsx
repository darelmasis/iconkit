import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DrawPolygonIconLight as DrawPolygonIconLightClassic, DrawPolygonIconRegular as DrawPolygonIconRegularClassic, DrawPolygonIconSolid as DrawPolygonIconSolidClassic, DrawPolygonIconThin as DrawPolygonIconThinClassic } from "../static/classic/d.js";
import { DrawPolygonIconDefault as DrawPolygonIconDefaultDuotone, DrawPolygonIconLight as DrawPolygonIconLightDuotone, DrawPolygonIconRegular as DrawPolygonIconRegularDuotone, DrawPolygonIconThin as DrawPolygonIconThinDuotone } from "../static/duotone/d.js";
import { DrawPolygonIconLight as DrawPolygonIconLightSharp, DrawPolygonIconRegular as DrawPolygonIconRegularSharp, DrawPolygonIconSolid as DrawPolygonIconSolidSharp, DrawPolygonIconThin as DrawPolygonIconThinSharp } from "../static/sharp/d.js";
import { DrawPolygonIconLight as DrawPolygonIconLightSharpDuotone, DrawPolygonIconRegular as DrawPolygonIconRegularSharpDuotone, DrawPolygonIconSolid as DrawPolygonIconSolidSharpDuotone, DrawPolygonIconThin as DrawPolygonIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DrawPolygonIconLightClassic,
    "regular": DrawPolygonIconRegularClassic,
    "solid": DrawPolygonIconSolidClassic,
    "thin": DrawPolygonIconThinClassic,
  },
  "duotone": {
    "default": DrawPolygonIconDefaultDuotone,
    "light": DrawPolygonIconLightDuotone,
    "regular": DrawPolygonIconRegularDuotone,
    "thin": DrawPolygonIconThinDuotone,
  },
  "sharp": {
    "light": DrawPolygonIconLightSharp,
    "regular": DrawPolygonIconRegularSharp,
    "solid": DrawPolygonIconSolidSharp,
    "thin": DrawPolygonIconThinSharp,
  },
  "sharp-duotone": {
    "light": DrawPolygonIconLightSharpDuotone,
    "regular": DrawPolygonIconRegularSharpDuotone,
    "solid": DrawPolygonIconSolidSharpDuotone,
    "thin": DrawPolygonIconThinSharpDuotone,
  },
};

export const DrawPolygonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
