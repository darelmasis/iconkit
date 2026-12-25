import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RadarIconLight as RadarIconLightClassic, RadarIconRegular as RadarIconRegularClassic, RadarIconSolid as RadarIconSolidClassic, RadarIconThin as RadarIconThinClassic } from "../static/classic/r.js";
import { RadarIconDefault as RadarIconDefaultDuotone, RadarIconLight as RadarIconLightDuotone, RadarIconRegular as RadarIconRegularDuotone, RadarIconThin as RadarIconThinDuotone } from "../static/duotone/r.js";
import { RadarIconLight as RadarIconLightSharp, RadarIconRegular as RadarIconRegularSharp, RadarIconSolid as RadarIconSolidSharp, RadarIconThin as RadarIconThinSharp } from "../static/sharp/r.js";
import { RadarIconLight as RadarIconLightSharpDuotone, RadarIconRegular as RadarIconRegularSharpDuotone, RadarIconSolid as RadarIconSolidSharpDuotone, RadarIconThin as RadarIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RadarIconLightClassic,
    "regular": RadarIconRegularClassic,
    "solid": RadarIconSolidClassic,
    "thin": RadarIconThinClassic,
  },
  "duotone": {
    "default": RadarIconDefaultDuotone,
    "light": RadarIconLightDuotone,
    "regular": RadarIconRegularDuotone,
    "thin": RadarIconThinDuotone,
  },
  "sharp": {
    "light": RadarIconLightSharp,
    "regular": RadarIconRegularSharp,
    "solid": RadarIconSolidSharp,
    "thin": RadarIconThinSharp,
  },
  "sharp-duotone": {
    "light": RadarIconLightSharpDuotone,
    "regular": RadarIconRegularSharpDuotone,
    "solid": RadarIconSolidSharpDuotone,
    "thin": RadarIconThinSharpDuotone,
  },
};

export const RadarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
