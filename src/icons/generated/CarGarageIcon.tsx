import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarGarageIconLight as CarGarageIconLightClassic, CarGarageIconRegular as CarGarageIconRegularClassic, CarGarageIconSolid as CarGarageIconSolidClassic, CarGarageIconThin as CarGarageIconThinClassic } from "../static/classic/c.js";
import { CarGarageIconDefault as CarGarageIconDefaultDuotone, CarGarageIconLight as CarGarageIconLightDuotone, CarGarageIconRegular as CarGarageIconRegularDuotone, CarGarageIconThin as CarGarageIconThinDuotone } from "../static/duotone/c.js";
import { CarGarageIconLight as CarGarageIconLightSharp, CarGarageIconRegular as CarGarageIconRegularSharp, CarGarageIconSolid as CarGarageIconSolidSharp, CarGarageIconThin as CarGarageIconThinSharp } from "../static/sharp/c.js";
import { CarGarageIconLight as CarGarageIconLightSharpDuotone, CarGarageIconRegular as CarGarageIconRegularSharpDuotone, CarGarageIconSolid as CarGarageIconSolidSharpDuotone, CarGarageIconThin as CarGarageIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarGarageIconLightClassic,
    "regular": CarGarageIconRegularClassic,
    "solid": CarGarageIconSolidClassic,
    "thin": CarGarageIconThinClassic,
  },
  "duotone": {
    "default": CarGarageIconDefaultDuotone,
    "light": CarGarageIconLightDuotone,
    "regular": CarGarageIconRegularDuotone,
    "thin": CarGarageIconThinDuotone,
  },
  "sharp": {
    "light": CarGarageIconLightSharp,
    "regular": CarGarageIconRegularSharp,
    "solid": CarGarageIconSolidSharp,
    "thin": CarGarageIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarGarageIconLightSharpDuotone,
    "regular": CarGarageIconRegularSharpDuotone,
    "solid": CarGarageIconSolidSharpDuotone,
    "thin": CarGarageIconThinSharpDuotone,
  },
};

export const CarGarageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
