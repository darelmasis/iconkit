import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiamondHalfIconLight as DiamondHalfIconLightClassic, DiamondHalfIconRegular as DiamondHalfIconRegularClassic, DiamondHalfIconSolid as DiamondHalfIconSolidClassic, DiamondHalfIconThin as DiamondHalfIconThinClassic } from "../static/classic/d.js";
import { DiamondHalfIconDefault as DiamondHalfIconDefaultDuotone, DiamondHalfIconLight as DiamondHalfIconLightDuotone, DiamondHalfIconRegular as DiamondHalfIconRegularDuotone, DiamondHalfIconThin as DiamondHalfIconThinDuotone } from "../static/duotone/d.js";
import { DiamondHalfIconLight as DiamondHalfIconLightSharp, DiamondHalfIconRegular as DiamondHalfIconRegularSharp, DiamondHalfIconSolid as DiamondHalfIconSolidSharp, DiamondHalfIconThin as DiamondHalfIconThinSharp } from "../static/sharp/d.js";
import { DiamondHalfIconLight as DiamondHalfIconLightSharpDuotone, DiamondHalfIconRegular as DiamondHalfIconRegularSharpDuotone, DiamondHalfIconSolid as DiamondHalfIconSolidSharpDuotone, DiamondHalfIconThin as DiamondHalfIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiamondHalfIconLightClassic,
    "regular": DiamondHalfIconRegularClassic,
    "solid": DiamondHalfIconSolidClassic,
    "thin": DiamondHalfIconThinClassic,
  },
  "duotone": {
    "default": DiamondHalfIconDefaultDuotone,
    "light": DiamondHalfIconLightDuotone,
    "regular": DiamondHalfIconRegularDuotone,
    "thin": DiamondHalfIconThinDuotone,
  },
  "sharp": {
    "light": DiamondHalfIconLightSharp,
    "regular": DiamondHalfIconRegularSharp,
    "solid": DiamondHalfIconSolidSharp,
    "thin": DiamondHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiamondHalfIconLightSharpDuotone,
    "regular": DiamondHalfIconRegularSharpDuotone,
    "solid": DiamondHalfIconSolidSharpDuotone,
    "thin": DiamondHalfIconThinSharpDuotone,
  },
};

export const DiamondHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
