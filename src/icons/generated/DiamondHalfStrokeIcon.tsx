import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiamondHalfStrokeIconLight as DiamondHalfStrokeIconLightClassic, DiamondHalfStrokeIconRegular as DiamondHalfStrokeIconRegularClassic, DiamondHalfStrokeIconSolid as DiamondHalfStrokeIconSolidClassic, DiamondHalfStrokeIconThin as DiamondHalfStrokeIconThinClassic } from "../static/classic/d.js";
import { DiamondHalfStrokeIconDefault as DiamondHalfStrokeIconDefaultDuotone, DiamondHalfStrokeIconLight as DiamondHalfStrokeIconLightDuotone, DiamondHalfStrokeIconRegular as DiamondHalfStrokeIconRegularDuotone, DiamondHalfStrokeIconThin as DiamondHalfStrokeIconThinDuotone } from "../static/duotone/d.js";
import { DiamondHalfStrokeIconLight as DiamondHalfStrokeIconLightSharp, DiamondHalfStrokeIconRegular as DiamondHalfStrokeIconRegularSharp, DiamondHalfStrokeIconSolid as DiamondHalfStrokeIconSolidSharp, DiamondHalfStrokeIconThin as DiamondHalfStrokeIconThinSharp } from "../static/sharp/d.js";
import { DiamondHalfStrokeIconLight as DiamondHalfStrokeIconLightSharpDuotone, DiamondHalfStrokeIconRegular as DiamondHalfStrokeIconRegularSharpDuotone, DiamondHalfStrokeIconSolid as DiamondHalfStrokeIconSolidSharpDuotone, DiamondHalfStrokeIconThin as DiamondHalfStrokeIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiamondHalfStrokeIconLightClassic,
    "regular": DiamondHalfStrokeIconRegularClassic,
    "solid": DiamondHalfStrokeIconSolidClassic,
    "thin": DiamondHalfStrokeIconThinClassic,
  },
  "duotone": {
    "default": DiamondHalfStrokeIconDefaultDuotone,
    "light": DiamondHalfStrokeIconLightDuotone,
    "regular": DiamondHalfStrokeIconRegularDuotone,
    "thin": DiamondHalfStrokeIconThinDuotone,
  },
  "sharp": {
    "light": DiamondHalfStrokeIconLightSharp,
    "regular": DiamondHalfStrokeIconRegularSharp,
    "solid": DiamondHalfStrokeIconSolidSharp,
    "thin": DiamondHalfStrokeIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiamondHalfStrokeIconLightSharpDuotone,
    "regular": DiamondHalfStrokeIconRegularSharpDuotone,
    "solid": DiamondHalfStrokeIconSolidSharpDuotone,
    "thin": DiamondHalfStrokeIconThinSharpDuotone,
  },
};

export const DiamondHalfStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
