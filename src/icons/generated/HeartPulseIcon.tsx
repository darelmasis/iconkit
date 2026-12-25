import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartPulseIconLight as HeartPulseIconLightClassic, HeartPulseIconRegular as HeartPulseIconRegularClassic, HeartPulseIconSolid as HeartPulseIconSolidClassic, HeartPulseIconThin as HeartPulseIconThinClassic } from "../static/classic/h.js";
import { HeartPulseIconDefault as HeartPulseIconDefaultDuotone, HeartPulseIconLight as HeartPulseIconLightDuotone, HeartPulseIconRegular as HeartPulseIconRegularDuotone, HeartPulseIconThin as HeartPulseIconThinDuotone } from "../static/duotone/h.js";
import { HeartPulseIconLight as HeartPulseIconLightSharp, HeartPulseIconRegular as HeartPulseIconRegularSharp, HeartPulseIconSolid as HeartPulseIconSolidSharp, HeartPulseIconThin as HeartPulseIconThinSharp } from "../static/sharp/h.js";
import { HeartPulseIconLight as HeartPulseIconLightSharpDuotone, HeartPulseIconRegular as HeartPulseIconRegularSharpDuotone, HeartPulseIconSolid as HeartPulseIconSolidSharpDuotone, HeartPulseIconThin as HeartPulseIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartPulseIconLightClassic,
    "regular": HeartPulseIconRegularClassic,
    "solid": HeartPulseIconSolidClassic,
    "thin": HeartPulseIconThinClassic,
  },
  "duotone": {
    "default": HeartPulseIconDefaultDuotone,
    "light": HeartPulseIconLightDuotone,
    "regular": HeartPulseIconRegularDuotone,
    "thin": HeartPulseIconThinDuotone,
  },
  "sharp": {
    "light": HeartPulseIconLightSharp,
    "regular": HeartPulseIconRegularSharp,
    "solid": HeartPulseIconSolidSharp,
    "thin": HeartPulseIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartPulseIconLightSharpDuotone,
    "regular": HeartPulseIconRegularSharpDuotone,
    "solid": HeartPulseIconSolidSharpDuotone,
    "thin": HeartPulseIconThinSharpDuotone,
  },
};

export const HeartPulseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
