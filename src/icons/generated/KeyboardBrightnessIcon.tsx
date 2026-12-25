import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeyboardBrightnessIconLight as KeyboardBrightnessIconLightClassic, KeyboardBrightnessIconRegular as KeyboardBrightnessIconRegularClassic, KeyboardBrightnessIconSolid as KeyboardBrightnessIconSolidClassic, KeyboardBrightnessIconThin as KeyboardBrightnessIconThinClassic } from "../static/classic/k.js";
import { KeyboardBrightnessIconDefault as KeyboardBrightnessIconDefaultDuotone, KeyboardBrightnessIconLight as KeyboardBrightnessIconLightDuotone, KeyboardBrightnessIconRegular as KeyboardBrightnessIconRegularDuotone, KeyboardBrightnessIconThin as KeyboardBrightnessIconThinDuotone } from "../static/duotone/k.js";
import { KeyboardBrightnessIconLight as KeyboardBrightnessIconLightSharp, KeyboardBrightnessIconRegular as KeyboardBrightnessIconRegularSharp, KeyboardBrightnessIconSolid as KeyboardBrightnessIconSolidSharp, KeyboardBrightnessIconThin as KeyboardBrightnessIconThinSharp } from "../static/sharp/k.js";
import { KeyboardBrightnessIconLight as KeyboardBrightnessIconLightSharpDuotone, KeyboardBrightnessIconRegular as KeyboardBrightnessIconRegularSharpDuotone, KeyboardBrightnessIconSolid as KeyboardBrightnessIconSolidSharpDuotone, KeyboardBrightnessIconThin as KeyboardBrightnessIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KeyboardBrightnessIconLightClassic,
    "regular": KeyboardBrightnessIconRegularClassic,
    "solid": KeyboardBrightnessIconSolidClassic,
    "thin": KeyboardBrightnessIconThinClassic,
  },
  "duotone": {
    "default": KeyboardBrightnessIconDefaultDuotone,
    "light": KeyboardBrightnessIconLightDuotone,
    "regular": KeyboardBrightnessIconRegularDuotone,
    "thin": KeyboardBrightnessIconThinDuotone,
  },
  "sharp": {
    "light": KeyboardBrightnessIconLightSharp,
    "regular": KeyboardBrightnessIconRegularSharp,
    "solid": KeyboardBrightnessIconSolidSharp,
    "thin": KeyboardBrightnessIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeyboardBrightnessIconLightSharpDuotone,
    "regular": KeyboardBrightnessIconRegularSharpDuotone,
    "solid": KeyboardBrightnessIconSolidSharpDuotone,
    "thin": KeyboardBrightnessIconThinSharpDuotone,
  },
};

export const KeyboardBrightnessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
