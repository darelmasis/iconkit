import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GearComplexCodeIconLight as GearComplexCodeIconLightClassic, GearComplexCodeIconRegular as GearComplexCodeIconRegularClassic, GearComplexCodeIconSolid as GearComplexCodeIconSolidClassic, GearComplexCodeIconThin as GearComplexCodeIconThinClassic } from "../static/classic/g.js";
import { GearComplexCodeIconDefault as GearComplexCodeIconDefaultDuotone, GearComplexCodeIconLight as GearComplexCodeIconLightDuotone, GearComplexCodeIconRegular as GearComplexCodeIconRegularDuotone, GearComplexCodeIconThin as GearComplexCodeIconThinDuotone } from "../static/duotone/g.js";
import { GearComplexCodeIconLight as GearComplexCodeIconLightSharp, GearComplexCodeIconRegular as GearComplexCodeIconRegularSharp, GearComplexCodeIconSolid as GearComplexCodeIconSolidSharp, GearComplexCodeIconThin as GearComplexCodeIconThinSharp } from "../static/sharp/g.js";
import { GearComplexCodeIconLight as GearComplexCodeIconLightSharpDuotone, GearComplexCodeIconRegular as GearComplexCodeIconRegularSharpDuotone, GearComplexCodeIconSolid as GearComplexCodeIconSolidSharpDuotone, GearComplexCodeIconThin as GearComplexCodeIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GearComplexCodeIconLightClassic,
    "regular": GearComplexCodeIconRegularClassic,
    "solid": GearComplexCodeIconSolidClassic,
    "thin": GearComplexCodeIconThinClassic,
  },
  "duotone": {
    "default": GearComplexCodeIconDefaultDuotone,
    "light": GearComplexCodeIconLightDuotone,
    "regular": GearComplexCodeIconRegularDuotone,
    "thin": GearComplexCodeIconThinDuotone,
  },
  "sharp": {
    "light": GearComplexCodeIconLightSharp,
    "regular": GearComplexCodeIconRegularSharp,
    "solid": GearComplexCodeIconSolidSharp,
    "thin": GearComplexCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": GearComplexCodeIconLightSharpDuotone,
    "regular": GearComplexCodeIconRegularSharpDuotone,
    "solid": GearComplexCodeIconSolidSharpDuotone,
    "thin": GearComplexCodeIconThinSharpDuotone,
  },
};

export const GearComplexCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
