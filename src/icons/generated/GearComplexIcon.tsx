import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GearComplexIconLight as GearComplexIconLightClassic, GearComplexIconRegular as GearComplexIconRegularClassic, GearComplexIconSolid as GearComplexIconSolidClassic, GearComplexIconThin as GearComplexIconThinClassic } from "../static/classic/g.js";
import { GearComplexIconDefault as GearComplexIconDefaultDuotone, GearComplexIconLight as GearComplexIconLightDuotone, GearComplexIconRegular as GearComplexIconRegularDuotone, GearComplexIconThin as GearComplexIconThinDuotone } from "../static/duotone/g.js";
import { GearComplexIconLight as GearComplexIconLightSharp, GearComplexIconRegular as GearComplexIconRegularSharp, GearComplexIconSolid as GearComplexIconSolidSharp, GearComplexIconThin as GearComplexIconThinSharp } from "../static/sharp/g.js";
import { GearComplexIconLight as GearComplexIconLightSharpDuotone, GearComplexIconRegular as GearComplexIconRegularSharpDuotone, GearComplexIconSolid as GearComplexIconSolidSharpDuotone, GearComplexIconThin as GearComplexIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GearComplexIconLightClassic,
    "regular": GearComplexIconRegularClassic,
    "solid": GearComplexIconSolidClassic,
    "thin": GearComplexIconThinClassic,
  },
  "duotone": {
    "default": GearComplexIconDefaultDuotone,
    "light": GearComplexIconLightDuotone,
    "regular": GearComplexIconRegularDuotone,
    "thin": GearComplexIconThinDuotone,
  },
  "sharp": {
    "light": GearComplexIconLightSharp,
    "regular": GearComplexIconRegularSharp,
    "solid": GearComplexIconSolidSharp,
    "thin": GearComplexIconThinSharp,
  },
  "sharp-duotone": {
    "light": GearComplexIconLightSharpDuotone,
    "regular": GearComplexIconRegularSharpDuotone,
    "solid": GearComplexIconSolidSharpDuotone,
    "thin": GearComplexIconThinSharpDuotone,
  },
};

export const GearComplexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
