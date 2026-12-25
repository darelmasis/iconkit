import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldCrossIconLight as ShieldCrossIconLightClassic, ShieldCrossIconRegular as ShieldCrossIconRegularClassic, ShieldCrossIconSolid as ShieldCrossIconSolidClassic, ShieldCrossIconThin as ShieldCrossIconThinClassic } from "../static/classic/s.js";
import { ShieldCrossIconDefault as ShieldCrossIconDefaultDuotone, ShieldCrossIconLight as ShieldCrossIconLightDuotone, ShieldCrossIconRegular as ShieldCrossIconRegularDuotone, ShieldCrossIconThin as ShieldCrossIconThinDuotone } from "../static/duotone/s.js";
import { ShieldCrossIconLight as ShieldCrossIconLightSharp, ShieldCrossIconRegular as ShieldCrossIconRegularSharp, ShieldCrossIconSolid as ShieldCrossIconSolidSharp, ShieldCrossIconThin as ShieldCrossIconThinSharp } from "../static/sharp/s.js";
import { ShieldCrossIconLight as ShieldCrossIconLightSharpDuotone, ShieldCrossIconRegular as ShieldCrossIconRegularSharpDuotone, ShieldCrossIconSolid as ShieldCrossIconSolidSharpDuotone, ShieldCrossIconThin as ShieldCrossIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldCrossIconLightClassic,
    "regular": ShieldCrossIconRegularClassic,
    "solid": ShieldCrossIconSolidClassic,
    "thin": ShieldCrossIconThinClassic,
  },
  "duotone": {
    "default": ShieldCrossIconDefaultDuotone,
    "light": ShieldCrossIconLightDuotone,
    "regular": ShieldCrossIconRegularDuotone,
    "thin": ShieldCrossIconThinDuotone,
  },
  "sharp": {
    "light": ShieldCrossIconLightSharp,
    "regular": ShieldCrossIconRegularSharp,
    "solid": ShieldCrossIconSolidSharp,
    "thin": ShieldCrossIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldCrossIconLightSharpDuotone,
    "regular": ShieldCrossIconRegularSharpDuotone,
    "solid": ShieldCrossIconSolidSharpDuotone,
    "thin": ShieldCrossIconThinSharpDuotone,
  },
};

export const ShieldCrossIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
