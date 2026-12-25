import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrightnessLowIconLight as BrightnessLowIconLightClassic, BrightnessLowIconRegular as BrightnessLowIconRegularClassic, BrightnessLowIconSolid as BrightnessLowIconSolidClassic, BrightnessLowIconThin as BrightnessLowIconThinClassic } from "../static/classic/b.js";
import { BrightnessLowIconDefault as BrightnessLowIconDefaultDuotone, BrightnessLowIconLight as BrightnessLowIconLightDuotone, BrightnessLowIconRegular as BrightnessLowIconRegularDuotone, BrightnessLowIconThin as BrightnessLowIconThinDuotone } from "../static/duotone/b.js";
import { BrightnessLowIconLight as BrightnessLowIconLightSharp, BrightnessLowIconRegular as BrightnessLowIconRegularSharp, BrightnessLowIconSolid as BrightnessLowIconSolidSharp, BrightnessLowIconThin as BrightnessLowIconThinSharp } from "../static/sharp/b.js";
import { BrightnessLowIconLight as BrightnessLowIconLightSharpDuotone, BrightnessLowIconRegular as BrightnessLowIconRegularSharpDuotone, BrightnessLowIconSolid as BrightnessLowIconSolidSharpDuotone, BrightnessLowIconThin as BrightnessLowIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrightnessLowIconLightClassic,
    "regular": BrightnessLowIconRegularClassic,
    "solid": BrightnessLowIconSolidClassic,
    "thin": BrightnessLowIconThinClassic,
  },
  "duotone": {
    "default": BrightnessLowIconDefaultDuotone,
    "light": BrightnessLowIconLightDuotone,
    "regular": BrightnessLowIconRegularDuotone,
    "thin": BrightnessLowIconThinDuotone,
  },
  "sharp": {
    "light": BrightnessLowIconLightSharp,
    "regular": BrightnessLowIconRegularSharp,
    "solid": BrightnessLowIconSolidSharp,
    "thin": BrightnessLowIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrightnessLowIconLightSharpDuotone,
    "regular": BrightnessLowIconRegularSharpDuotone,
    "solid": BrightnessLowIconSolidSharpDuotone,
    "thin": BrightnessLowIconThinSharpDuotone,
  },
};

export const BrightnessLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
