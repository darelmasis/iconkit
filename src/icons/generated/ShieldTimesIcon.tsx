import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldTimesIconLight as ShieldTimesIconLightClassic, ShieldTimesIconRegular as ShieldTimesIconRegularClassic, ShieldTimesIconSolid as ShieldTimesIconSolidClassic, ShieldTimesIconThin as ShieldTimesIconThinClassic } from "../static/classic/s.js";
import { ShieldTimesIconDefault as ShieldTimesIconDefaultDuotone, ShieldTimesIconLight as ShieldTimesIconLightDuotone, ShieldTimesIconRegular as ShieldTimesIconRegularDuotone, ShieldTimesIconThin as ShieldTimesIconThinDuotone } from "../static/duotone/s.js";
import { ShieldTimesIconLight as ShieldTimesIconLightSharp, ShieldTimesIconRegular as ShieldTimesIconRegularSharp, ShieldTimesIconSolid as ShieldTimesIconSolidSharp, ShieldTimesIconThin as ShieldTimesIconThinSharp } from "../static/sharp/s.js";
import { ShieldTimesIconLight as ShieldTimesIconLightSharpDuotone, ShieldTimesIconRegular as ShieldTimesIconRegularSharpDuotone, ShieldTimesIconSolid as ShieldTimesIconSolidSharpDuotone, ShieldTimesIconThin as ShieldTimesIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldTimesIconLightClassic,
    "regular": ShieldTimesIconRegularClassic,
    "solid": ShieldTimesIconSolidClassic,
    "thin": ShieldTimesIconThinClassic,
  },
  "duotone": {
    "default": ShieldTimesIconDefaultDuotone,
    "light": ShieldTimesIconLightDuotone,
    "regular": ShieldTimesIconRegularDuotone,
    "thin": ShieldTimesIconThinDuotone,
  },
  "sharp": {
    "light": ShieldTimesIconLightSharp,
    "regular": ShieldTimesIconRegularSharp,
    "solid": ShieldTimesIconSolidSharp,
    "thin": ShieldTimesIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldTimesIconLightSharpDuotone,
    "regular": ShieldTimesIconRegularSharpDuotone,
    "solid": ShieldTimesIconSolidSharpDuotone,
    "thin": ShieldTimesIconThinSharpDuotone,
  },
};

export const ShieldTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
