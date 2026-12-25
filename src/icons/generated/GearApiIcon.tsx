import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GearApiIconLight as GearApiIconLightClassic, GearApiIconRegular as GearApiIconRegularClassic, GearApiIconSolid as GearApiIconSolidClassic, GearApiIconThin as GearApiIconThinClassic } from "../static/classic/g.js";
import { GearApiIconDefault as GearApiIconDefaultDuotone, GearApiIconLight as GearApiIconLightDuotone, GearApiIconRegular as GearApiIconRegularDuotone, GearApiIconThin as GearApiIconThinDuotone } from "../static/duotone/g.js";
import { GearApiIconLight as GearApiIconLightSharp, GearApiIconRegular as GearApiIconRegularSharp, GearApiIconSolid as GearApiIconSolidSharp, GearApiIconThin as GearApiIconThinSharp } from "../static/sharp/g.js";
import { GearApiIconLight as GearApiIconLightSharpDuotone, GearApiIconRegular as GearApiIconRegularSharpDuotone, GearApiIconSolid as GearApiIconSolidSharpDuotone, GearApiIconThin as GearApiIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GearApiIconLightClassic,
    "regular": GearApiIconRegularClassic,
    "solid": GearApiIconSolidClassic,
    "thin": GearApiIconThinClassic,
  },
  "duotone": {
    "default": GearApiIconDefaultDuotone,
    "light": GearApiIconLightDuotone,
    "regular": GearApiIconRegularDuotone,
    "thin": GearApiIconThinDuotone,
  },
  "sharp": {
    "light": GearApiIconLightSharp,
    "regular": GearApiIconRegularSharp,
    "solid": GearApiIconSolidSharp,
    "thin": GearApiIconThinSharp,
  },
  "sharp-duotone": {
    "light": GearApiIconLightSharpDuotone,
    "regular": GearApiIconRegularSharpDuotone,
    "solid": GearApiIconSolidSharpDuotone,
    "thin": GearApiIconThinSharpDuotone,
  },
};

export const GearApiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
