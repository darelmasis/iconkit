import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HorseIconLight as HorseIconLightClassic, HorseIconRegular as HorseIconRegularClassic, HorseIconSolid as HorseIconSolidClassic, HorseIconThin as HorseIconThinClassic } from "../static/classic/h.js";
import { HorseIconDefault as HorseIconDefaultDuotone, HorseIconLight as HorseIconLightDuotone, HorseIconRegular as HorseIconRegularDuotone, HorseIconThin as HorseIconThinDuotone } from "../static/duotone/h.js";
import { HorseIconLight as HorseIconLightSharp, HorseIconRegular as HorseIconRegularSharp, HorseIconSolid as HorseIconSolidSharp, HorseIconThin as HorseIconThinSharp } from "../static/sharp/h.js";
import { HorseIconLight as HorseIconLightSharpDuotone, HorseIconRegular as HorseIconRegularSharpDuotone, HorseIconSolid as HorseIconSolidSharpDuotone, HorseIconThin as HorseIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HorseIconLightClassic,
    "regular": HorseIconRegularClassic,
    "solid": HorseIconSolidClassic,
    "thin": HorseIconThinClassic,
  },
  "duotone": {
    "default": HorseIconDefaultDuotone,
    "light": HorseIconLightDuotone,
    "regular": HorseIconRegularDuotone,
    "thin": HorseIconThinDuotone,
  },
  "sharp": {
    "light": HorseIconLightSharp,
    "regular": HorseIconRegularSharp,
    "solid": HorseIconSolidSharp,
    "thin": HorseIconThinSharp,
  },
  "sharp-duotone": {
    "light": HorseIconLightSharpDuotone,
    "regular": HorseIconRegularSharpDuotone,
    "solid": HorseIconSolidSharpDuotone,
    "thin": HorseIconThinSharpDuotone,
  },
};

export const HorseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
