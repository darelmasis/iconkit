import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunglassesIconLight as SunglassesIconLightClassic, SunglassesIconRegular as SunglassesIconRegularClassic, SunglassesIconSolid as SunglassesIconSolidClassic, SunglassesIconThin as SunglassesIconThinClassic } from "../static/classic/s.js";
import { SunglassesIconDefault as SunglassesIconDefaultDuotone, SunglassesIconLight as SunglassesIconLightDuotone, SunglassesIconRegular as SunglassesIconRegularDuotone, SunglassesIconThin as SunglassesIconThinDuotone } from "../static/duotone/s.js";
import { SunglassesIconLight as SunglassesIconLightSharp, SunglassesIconRegular as SunglassesIconRegularSharp, SunglassesIconSolid as SunglassesIconSolidSharp, SunglassesIconThin as SunglassesIconThinSharp } from "../static/sharp/s.js";
import { SunglassesIconLight as SunglassesIconLightSharpDuotone, SunglassesIconRegular as SunglassesIconRegularSharpDuotone, SunglassesIconSolid as SunglassesIconSolidSharpDuotone, SunglassesIconThin as SunglassesIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SunglassesIconLightClassic,
    "regular": SunglassesIconRegularClassic,
    "solid": SunglassesIconSolidClassic,
    "thin": SunglassesIconThinClassic,
  },
  "duotone": {
    "default": SunglassesIconDefaultDuotone,
    "light": SunglassesIconLightDuotone,
    "regular": SunglassesIconRegularDuotone,
    "thin": SunglassesIconThinDuotone,
  },
  "sharp": {
    "light": SunglassesIconLightSharp,
    "regular": SunglassesIconRegularSharp,
    "solid": SunglassesIconSolidSharp,
    "thin": SunglassesIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunglassesIconLightSharpDuotone,
    "regular": SunglassesIconRegularSharpDuotone,
    "solid": SunglassesIconSolidSharpDuotone,
    "thin": SunglassesIconThinSharpDuotone,
  },
};

export const SunglassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
