import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GearComplexApiIconLight as GearComplexApiIconLightClassic, GearComplexApiIconRegular as GearComplexApiIconRegularClassic, GearComplexApiIconSolid as GearComplexApiIconSolidClassic, GearComplexApiIconThin as GearComplexApiIconThinClassic } from "../static/classic/g.js";
import { GearComplexApiIconDefault as GearComplexApiIconDefaultDuotone, GearComplexApiIconLight as GearComplexApiIconLightDuotone, GearComplexApiIconRegular as GearComplexApiIconRegularDuotone, GearComplexApiIconThin as GearComplexApiIconThinDuotone } from "../static/duotone/g.js";
import { GearComplexApiIconLight as GearComplexApiIconLightSharp, GearComplexApiIconRegular as GearComplexApiIconRegularSharp, GearComplexApiIconSolid as GearComplexApiIconSolidSharp, GearComplexApiIconThin as GearComplexApiIconThinSharp } from "../static/sharp/g.js";
import { GearComplexApiIconLight as GearComplexApiIconLightSharpDuotone, GearComplexApiIconRegular as GearComplexApiIconRegularSharpDuotone, GearComplexApiIconSolid as GearComplexApiIconSolidSharpDuotone, GearComplexApiIconThin as GearComplexApiIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GearComplexApiIconLightClassic,
    "regular": GearComplexApiIconRegularClassic,
    "solid": GearComplexApiIconSolidClassic,
    "thin": GearComplexApiIconThinClassic,
  },
  "duotone": {
    "default": GearComplexApiIconDefaultDuotone,
    "light": GearComplexApiIconLightDuotone,
    "regular": GearComplexApiIconRegularDuotone,
    "thin": GearComplexApiIconThinDuotone,
  },
  "sharp": {
    "light": GearComplexApiIconLightSharp,
    "regular": GearComplexApiIconRegularSharp,
    "solid": GearComplexApiIconSolidSharp,
    "thin": GearComplexApiIconThinSharp,
  },
  "sharp-duotone": {
    "light": GearComplexApiIconLightSharpDuotone,
    "regular": GearComplexApiIconRegularSharpDuotone,
    "solid": GearComplexApiIconSolidSharpDuotone,
    "thin": GearComplexApiIconThinSharpDuotone,
  },
};

export const GearComplexApiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
