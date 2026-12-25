import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunAltIconLight as SunAltIconLightClassic, SunAltIconRegular as SunAltIconRegularClassic, SunAltIconSolid as SunAltIconSolidClassic, SunAltIconThin as SunAltIconThinClassic } from "../static/classic/s.js";
import { SunAltIconDefault as SunAltIconDefaultDuotone, SunAltIconLight as SunAltIconLightDuotone, SunAltIconRegular as SunAltIconRegularDuotone, SunAltIconThin as SunAltIconThinDuotone } from "../static/duotone/s.js";
import { SunAltIconLight as SunAltIconLightSharp, SunAltIconRegular as SunAltIconRegularSharp, SunAltIconSolid as SunAltIconSolidSharp, SunAltIconThin as SunAltIconThinSharp } from "../static/sharp/s.js";
import { SunAltIconLight as SunAltIconLightSharpDuotone, SunAltIconRegular as SunAltIconRegularSharpDuotone, SunAltIconSolid as SunAltIconSolidSharpDuotone, SunAltIconThin as SunAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SunAltIconLightClassic,
    "regular": SunAltIconRegularClassic,
    "solid": SunAltIconSolidClassic,
    "thin": SunAltIconThinClassic,
  },
  "duotone": {
    "default": SunAltIconDefaultDuotone,
    "light": SunAltIconLightDuotone,
    "regular": SunAltIconRegularDuotone,
    "thin": SunAltIconThinDuotone,
  },
  "sharp": {
    "light": SunAltIconLightSharp,
    "regular": SunAltIconRegularSharp,
    "solid": SunAltIconSolidSharp,
    "thin": SunAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunAltIconLightSharpDuotone,
    "regular": SunAltIconRegularSharpDuotone,
    "solid": SunAltIconSolidSharpDuotone,
    "thin": SunAltIconThinSharpDuotone,
  },
};

export const SunAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
