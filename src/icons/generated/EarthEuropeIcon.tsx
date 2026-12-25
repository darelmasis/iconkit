import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarthEuropeIconLight as EarthEuropeIconLightClassic, EarthEuropeIconRegular as EarthEuropeIconRegularClassic, EarthEuropeIconSolid as EarthEuropeIconSolidClassic, EarthEuropeIconThin as EarthEuropeIconThinClassic } from "../static/classic/e.js";
import { EarthEuropeIconDefault as EarthEuropeIconDefaultDuotone, EarthEuropeIconLight as EarthEuropeIconLightDuotone, EarthEuropeIconRegular as EarthEuropeIconRegularDuotone, EarthEuropeIconThin as EarthEuropeIconThinDuotone } from "../static/duotone/e.js";
import { EarthEuropeIconLight as EarthEuropeIconLightSharp, EarthEuropeIconRegular as EarthEuropeIconRegularSharp, EarthEuropeIconSolid as EarthEuropeIconSolidSharp, EarthEuropeIconThin as EarthEuropeIconThinSharp } from "../static/sharp/e.js";
import { EarthEuropeIconLight as EarthEuropeIconLightSharpDuotone, EarthEuropeIconRegular as EarthEuropeIconRegularSharpDuotone, EarthEuropeIconSolid as EarthEuropeIconSolidSharpDuotone, EarthEuropeIconThin as EarthEuropeIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarthEuropeIconLightClassic,
    "regular": EarthEuropeIconRegularClassic,
    "solid": EarthEuropeIconSolidClassic,
    "thin": EarthEuropeIconThinClassic,
  },
  "duotone": {
    "default": EarthEuropeIconDefaultDuotone,
    "light": EarthEuropeIconLightDuotone,
    "regular": EarthEuropeIconRegularDuotone,
    "thin": EarthEuropeIconThinDuotone,
  },
  "sharp": {
    "light": EarthEuropeIconLightSharp,
    "regular": EarthEuropeIconRegularSharp,
    "solid": EarthEuropeIconSolidSharp,
    "thin": EarthEuropeIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarthEuropeIconLightSharpDuotone,
    "regular": EarthEuropeIconRegularSharpDuotone,
    "solid": EarthEuropeIconSolidSharpDuotone,
    "thin": EarthEuropeIconThinSharpDuotone,
  },
};

export const EarthEuropeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
