import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunsetIconLight as SunsetIconLightClassic, SunsetIconRegular as SunsetIconRegularClassic, SunsetIconSolid as SunsetIconSolidClassic, SunsetIconThin as SunsetIconThinClassic } from "../static/classic/s.js";
import { SunsetIconDefault as SunsetIconDefaultDuotone, SunsetIconLight as SunsetIconLightDuotone, SunsetIconRegular as SunsetIconRegularDuotone, SunsetIconThin as SunsetIconThinDuotone } from "../static/duotone/s.js";
import { SunsetIconLight as SunsetIconLightSharp, SunsetIconRegular as SunsetIconRegularSharp, SunsetIconSolid as SunsetIconSolidSharp, SunsetIconThin as SunsetIconThinSharp } from "../static/sharp/s.js";
import { SunsetIconLight as SunsetIconLightSharpDuotone, SunsetIconRegular as SunsetIconRegularSharpDuotone, SunsetIconSolid as SunsetIconSolidSharpDuotone, SunsetIconThin as SunsetIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SunsetIconLightClassic,
    "regular": SunsetIconRegularClassic,
    "solid": SunsetIconSolidClassic,
    "thin": SunsetIconThinClassic,
  },
  "duotone": {
    "default": SunsetIconDefaultDuotone,
    "light": SunsetIconLightDuotone,
    "regular": SunsetIconRegularDuotone,
    "thin": SunsetIconThinDuotone,
  },
  "sharp": {
    "light": SunsetIconLightSharp,
    "regular": SunsetIconRegularSharp,
    "solid": SunsetIconSolidSharp,
    "thin": SunsetIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunsetIconLightSharpDuotone,
    "regular": SunsetIconRegularSharpDuotone,
    "solid": SunsetIconSolidSharpDuotone,
    "thin": SunsetIconThinSharpDuotone,
  },
};

export const SunsetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
