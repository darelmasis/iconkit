import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GarageEmptyIconLight as GarageEmptyIconLightClassic, GarageEmptyIconRegular as GarageEmptyIconRegularClassic, GarageEmptyIconSolid as GarageEmptyIconSolidClassic, GarageEmptyIconThin as GarageEmptyIconThinClassic } from "../static/classic/g.js";
import { GarageEmptyIconDefault as GarageEmptyIconDefaultDuotone, GarageEmptyIconLight as GarageEmptyIconLightDuotone, GarageEmptyIconRegular as GarageEmptyIconRegularDuotone, GarageEmptyIconThin as GarageEmptyIconThinDuotone } from "../static/duotone/g.js";
import { GarageEmptyIconLight as GarageEmptyIconLightSharp, GarageEmptyIconRegular as GarageEmptyIconRegularSharp, GarageEmptyIconSolid as GarageEmptyIconSolidSharp, GarageEmptyIconThin as GarageEmptyIconThinSharp } from "../static/sharp/g.js";
import { GarageEmptyIconLight as GarageEmptyIconLightSharpDuotone, GarageEmptyIconRegular as GarageEmptyIconRegularSharpDuotone, GarageEmptyIconSolid as GarageEmptyIconSolidSharpDuotone, GarageEmptyIconThin as GarageEmptyIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GarageEmptyIconLightClassic,
    "regular": GarageEmptyIconRegularClassic,
    "solid": GarageEmptyIconSolidClassic,
    "thin": GarageEmptyIconThinClassic,
  },
  "duotone": {
    "default": GarageEmptyIconDefaultDuotone,
    "light": GarageEmptyIconLightDuotone,
    "regular": GarageEmptyIconRegularDuotone,
    "thin": GarageEmptyIconThinDuotone,
  },
  "sharp": {
    "light": GarageEmptyIconLightSharp,
    "regular": GarageEmptyIconRegularSharp,
    "solid": GarageEmptyIconSolidSharp,
    "thin": GarageEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": GarageEmptyIconLightSharpDuotone,
    "regular": GarageEmptyIconRegularSharpDuotone,
    "solid": GarageEmptyIconSolidSharpDuotone,
    "thin": GarageEmptyIconThinSharpDuotone,
  },
};

export const GarageEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
