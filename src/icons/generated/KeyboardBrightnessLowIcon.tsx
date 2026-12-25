import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeyboardBrightnessLowIconLight as KeyboardBrightnessLowIconLightClassic, KeyboardBrightnessLowIconRegular as KeyboardBrightnessLowIconRegularClassic, KeyboardBrightnessLowIconSolid as KeyboardBrightnessLowIconSolidClassic, KeyboardBrightnessLowIconThin as KeyboardBrightnessLowIconThinClassic } from "../static/classic/k.js";
import { KeyboardBrightnessLowIconDefault as KeyboardBrightnessLowIconDefaultDuotone, KeyboardBrightnessLowIconLight as KeyboardBrightnessLowIconLightDuotone, KeyboardBrightnessLowIconRegular as KeyboardBrightnessLowIconRegularDuotone, KeyboardBrightnessLowIconThin as KeyboardBrightnessLowIconThinDuotone } from "../static/duotone/k.js";
import { KeyboardBrightnessLowIconLight as KeyboardBrightnessLowIconLightSharp, KeyboardBrightnessLowIconRegular as KeyboardBrightnessLowIconRegularSharp, KeyboardBrightnessLowIconSolid as KeyboardBrightnessLowIconSolidSharp, KeyboardBrightnessLowIconThin as KeyboardBrightnessLowIconThinSharp } from "../static/sharp/k.js";
import { KeyboardBrightnessLowIconLight as KeyboardBrightnessLowIconLightSharpDuotone, KeyboardBrightnessLowIconRegular as KeyboardBrightnessLowIconRegularSharpDuotone, KeyboardBrightnessLowIconSolid as KeyboardBrightnessLowIconSolidSharpDuotone, KeyboardBrightnessLowIconThin as KeyboardBrightnessLowIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KeyboardBrightnessLowIconLightClassic,
    "regular": KeyboardBrightnessLowIconRegularClassic,
    "solid": KeyboardBrightnessLowIconSolidClassic,
    "thin": KeyboardBrightnessLowIconThinClassic,
  },
  "duotone": {
    "default": KeyboardBrightnessLowIconDefaultDuotone,
    "light": KeyboardBrightnessLowIconLightDuotone,
    "regular": KeyboardBrightnessLowIconRegularDuotone,
    "thin": KeyboardBrightnessLowIconThinDuotone,
  },
  "sharp": {
    "light": KeyboardBrightnessLowIconLightSharp,
    "regular": KeyboardBrightnessLowIconRegularSharp,
    "solid": KeyboardBrightnessLowIconSolidSharp,
    "thin": KeyboardBrightnessLowIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeyboardBrightnessLowIconLightSharpDuotone,
    "regular": KeyboardBrightnessLowIconRegularSharpDuotone,
    "solid": KeyboardBrightnessLowIconSolidSharpDuotone,
    "thin": KeyboardBrightnessLowIconThinSharpDuotone,
  },
};

export const KeyboardBrightnessLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
