import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GarageOpenIconLight as GarageOpenIconLightClassic, GarageOpenIconRegular as GarageOpenIconRegularClassic, GarageOpenIconSolid as GarageOpenIconSolidClassic, GarageOpenIconThin as GarageOpenIconThinClassic } from "../static/classic/g.js";
import { GarageOpenIconDefault as GarageOpenIconDefaultDuotone, GarageOpenIconLight as GarageOpenIconLightDuotone, GarageOpenIconRegular as GarageOpenIconRegularDuotone, GarageOpenIconThin as GarageOpenIconThinDuotone } from "../static/duotone/g.js";
import { GarageOpenIconLight as GarageOpenIconLightSharp, GarageOpenIconRegular as GarageOpenIconRegularSharp, GarageOpenIconSolid as GarageOpenIconSolidSharp, GarageOpenIconThin as GarageOpenIconThinSharp } from "../static/sharp/g.js";
import { GarageOpenIconLight as GarageOpenIconLightSharpDuotone, GarageOpenIconRegular as GarageOpenIconRegularSharpDuotone, GarageOpenIconSolid as GarageOpenIconSolidSharpDuotone, GarageOpenIconThin as GarageOpenIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GarageOpenIconLightClassic,
    "regular": GarageOpenIconRegularClassic,
    "solid": GarageOpenIconSolidClassic,
    "thin": GarageOpenIconThinClassic,
  },
  "duotone": {
    "default": GarageOpenIconDefaultDuotone,
    "light": GarageOpenIconLightDuotone,
    "regular": GarageOpenIconRegularDuotone,
    "thin": GarageOpenIconThinDuotone,
  },
  "sharp": {
    "light": GarageOpenIconLightSharp,
    "regular": GarageOpenIconRegularSharp,
    "solid": GarageOpenIconSolidSharp,
    "thin": GarageOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": GarageOpenIconLightSharpDuotone,
    "regular": GarageOpenIconRegularSharpDuotone,
    "solid": GarageOpenIconSolidSharpDuotone,
    "thin": GarageOpenIconThinSharpDuotone,
  },
};

export const GarageOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
