import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GarageIconLight as GarageIconLightClassic, GarageIconRegular as GarageIconRegularClassic, GarageIconSolid as GarageIconSolidClassic, GarageIconThin as GarageIconThinClassic } from "../static/classic/g.js";
import { GarageIconDefault as GarageIconDefaultDuotone, GarageIconLight as GarageIconLightDuotone, GarageIconRegular as GarageIconRegularDuotone, GarageIconThin as GarageIconThinDuotone } from "../static/duotone/g.js";
import { GarageIconLight as GarageIconLightSharp, GarageIconRegular as GarageIconRegularSharp, GarageIconSolid as GarageIconSolidSharp, GarageIconThin as GarageIconThinSharp } from "../static/sharp/g.js";
import { GarageIconLight as GarageIconLightSharpDuotone, GarageIconRegular as GarageIconRegularSharpDuotone, GarageIconSolid as GarageIconSolidSharpDuotone, GarageIconThin as GarageIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GarageIconLightClassic,
    "regular": GarageIconRegularClassic,
    "solid": GarageIconSolidClassic,
    "thin": GarageIconThinClassic,
  },
  "duotone": {
    "default": GarageIconDefaultDuotone,
    "light": GarageIconLightDuotone,
    "regular": GarageIconRegularDuotone,
    "thin": GarageIconThinDuotone,
  },
  "sharp": {
    "light": GarageIconLightSharp,
    "regular": GarageIconRegularSharp,
    "solid": GarageIconSolidSharp,
    "thin": GarageIconThinSharp,
  },
  "sharp-duotone": {
    "light": GarageIconLightSharpDuotone,
    "regular": GarageIconRegularSharpDuotone,
    "solid": GarageIconSolidSharpDuotone,
    "thin": GarageIconThinSharpDuotone,
  },
};

export const GarageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
