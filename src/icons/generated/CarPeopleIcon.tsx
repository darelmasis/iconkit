import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarPeopleIconLight as CarPeopleIconLightClassic, CarPeopleIconRegular as CarPeopleIconRegularClassic, CarPeopleIconSolid as CarPeopleIconSolidClassic, CarPeopleIconThin as CarPeopleIconThinClassic } from "../static/classic/c.js";
import { CarPeopleIconDefault as CarPeopleIconDefaultDuotone, CarPeopleIconLight as CarPeopleIconLightDuotone, CarPeopleIconRegular as CarPeopleIconRegularDuotone, CarPeopleIconThin as CarPeopleIconThinDuotone } from "../static/duotone/c.js";
import { CarPeopleIconLight as CarPeopleIconLightSharp, CarPeopleIconRegular as CarPeopleIconRegularSharp, CarPeopleIconSolid as CarPeopleIconSolidSharp, CarPeopleIconThin as CarPeopleIconThinSharp } from "../static/sharp/c.js";
import { CarPeopleIconLight as CarPeopleIconLightSharpDuotone, CarPeopleIconRegular as CarPeopleIconRegularSharpDuotone, CarPeopleIconSolid as CarPeopleIconSolidSharpDuotone, CarPeopleIconThin as CarPeopleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarPeopleIconLightClassic,
    "regular": CarPeopleIconRegularClassic,
    "solid": CarPeopleIconSolidClassic,
    "thin": CarPeopleIconThinClassic,
  },
  "duotone": {
    "default": CarPeopleIconDefaultDuotone,
    "light": CarPeopleIconLightDuotone,
    "regular": CarPeopleIconRegularDuotone,
    "thin": CarPeopleIconThinDuotone,
  },
  "sharp": {
    "light": CarPeopleIconLightSharp,
    "regular": CarPeopleIconRegularSharp,
    "solid": CarPeopleIconSolidSharp,
    "thin": CarPeopleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarPeopleIconLightSharpDuotone,
    "regular": CarPeopleIconRegularSharpDuotone,
    "solid": CarPeopleIconSolidSharpDuotone,
    "thin": CarPeopleIconThinSharpDuotone,
  },
};

export const CarPeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
