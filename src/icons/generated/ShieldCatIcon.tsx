import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldCatIconLight as ShieldCatIconLightClassic, ShieldCatIconRegular as ShieldCatIconRegularClassic, ShieldCatIconSolid as ShieldCatIconSolidClassic, ShieldCatIconThin as ShieldCatIconThinClassic } from "../static/classic/s.js";
import { ShieldCatIconDefault as ShieldCatIconDefaultDuotone, ShieldCatIconLight as ShieldCatIconLightDuotone, ShieldCatIconRegular as ShieldCatIconRegularDuotone, ShieldCatIconThin as ShieldCatIconThinDuotone } from "../static/duotone/s.js";
import { ShieldCatIconLight as ShieldCatIconLightSharp, ShieldCatIconRegular as ShieldCatIconRegularSharp, ShieldCatIconSolid as ShieldCatIconSolidSharp, ShieldCatIconThin as ShieldCatIconThinSharp } from "../static/sharp/s.js";
import { ShieldCatIconLight as ShieldCatIconLightSharpDuotone, ShieldCatIconRegular as ShieldCatIconRegularSharpDuotone, ShieldCatIconSolid as ShieldCatIconSolidSharpDuotone, ShieldCatIconThin as ShieldCatIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldCatIconLightClassic,
    "regular": ShieldCatIconRegularClassic,
    "solid": ShieldCatIconSolidClassic,
    "thin": ShieldCatIconThinClassic,
  },
  "duotone": {
    "default": ShieldCatIconDefaultDuotone,
    "light": ShieldCatIconLightDuotone,
    "regular": ShieldCatIconRegularDuotone,
    "thin": ShieldCatIconThinDuotone,
  },
  "sharp": {
    "light": ShieldCatIconLightSharp,
    "regular": ShieldCatIconRegularSharp,
    "solid": ShieldCatIconSolidSharp,
    "thin": ShieldCatIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldCatIconLightSharpDuotone,
    "regular": ShieldCatIconRegularSharpDuotone,
    "solid": ShieldCatIconSolidSharpDuotone,
    "thin": ShieldCatIconThinSharpDuotone,
  },
};

export const ShieldCatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
