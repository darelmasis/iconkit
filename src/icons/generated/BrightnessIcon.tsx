import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrightnessIconLight as BrightnessIconLightClassic, BrightnessIconRegular as BrightnessIconRegularClassic, BrightnessIconSolid as BrightnessIconSolidClassic, BrightnessIconThin as BrightnessIconThinClassic } from "../static/classic/b.js";
import { BrightnessIconDefault as BrightnessIconDefaultDuotone, BrightnessIconLight as BrightnessIconLightDuotone, BrightnessIconRegular as BrightnessIconRegularDuotone, BrightnessIconThin as BrightnessIconThinDuotone } from "../static/duotone/b.js";
import { BrightnessIconLight as BrightnessIconLightSharp, BrightnessIconRegular as BrightnessIconRegularSharp, BrightnessIconSolid as BrightnessIconSolidSharp, BrightnessIconThin as BrightnessIconThinSharp } from "../static/sharp/b.js";
import { BrightnessIconLight as BrightnessIconLightSharpDuotone, BrightnessIconRegular as BrightnessIconRegularSharpDuotone, BrightnessIconSolid as BrightnessIconSolidSharpDuotone, BrightnessIconThin as BrightnessIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrightnessIconLightClassic,
    "regular": BrightnessIconRegularClassic,
    "solid": BrightnessIconSolidClassic,
    "thin": BrightnessIconThinClassic,
  },
  "duotone": {
    "default": BrightnessIconDefaultDuotone,
    "light": BrightnessIconLightDuotone,
    "regular": BrightnessIconRegularDuotone,
    "thin": BrightnessIconThinDuotone,
  },
  "sharp": {
    "light": BrightnessIconLightSharp,
    "regular": BrightnessIconRegularSharp,
    "solid": BrightnessIconSolidSharp,
    "thin": BrightnessIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrightnessIconLightSharpDuotone,
    "regular": BrightnessIconRegularSharpDuotone,
    "solid": BrightnessIconSolidSharpDuotone,
    "thin": BrightnessIconThinSharpDuotone,
  },
};

export const BrightnessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
