import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GarageCarIconLight as GarageCarIconLightClassic, GarageCarIconRegular as GarageCarIconRegularClassic, GarageCarIconSolid as GarageCarIconSolidClassic, GarageCarIconThin as GarageCarIconThinClassic } from "../static/classic/g.js";
import { GarageCarIconDefault as GarageCarIconDefaultDuotone, GarageCarIconLight as GarageCarIconLightDuotone, GarageCarIconRegular as GarageCarIconRegularDuotone, GarageCarIconThin as GarageCarIconThinDuotone } from "../static/duotone/g.js";
import { GarageCarIconLight as GarageCarIconLightSharp, GarageCarIconRegular as GarageCarIconRegularSharp, GarageCarIconSolid as GarageCarIconSolidSharp, GarageCarIconThin as GarageCarIconThinSharp } from "../static/sharp/g.js";
import { GarageCarIconLight as GarageCarIconLightSharpDuotone, GarageCarIconRegular as GarageCarIconRegularSharpDuotone, GarageCarIconSolid as GarageCarIconSolidSharpDuotone, GarageCarIconThin as GarageCarIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GarageCarIconLightClassic,
    "regular": GarageCarIconRegularClassic,
    "solid": GarageCarIconSolidClassic,
    "thin": GarageCarIconThinClassic,
  },
  "duotone": {
    "default": GarageCarIconDefaultDuotone,
    "light": GarageCarIconLightDuotone,
    "regular": GarageCarIconRegularDuotone,
    "thin": GarageCarIconThinDuotone,
  },
  "sharp": {
    "light": GarageCarIconLightSharp,
    "regular": GarageCarIconRegularSharp,
    "solid": GarageCarIconSolidSharp,
    "thin": GarageCarIconThinSharp,
  },
  "sharp-duotone": {
    "light": GarageCarIconLightSharpDuotone,
    "regular": GarageCarIconRegularSharpDuotone,
    "solid": GarageCarIconSolidSharpDuotone,
    "thin": GarageCarIconThinSharpDuotone,
  },
};

export const GarageCarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
