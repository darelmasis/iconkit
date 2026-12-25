import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudMoonRainIconLight as CloudMoonRainIconLightClassic, CloudMoonRainIconRegular as CloudMoonRainIconRegularClassic, CloudMoonRainIconSolid as CloudMoonRainIconSolidClassic, CloudMoonRainIconThin as CloudMoonRainIconThinClassic } from "../static/classic/c.js";
import { CloudMoonRainIconDefault as CloudMoonRainIconDefaultDuotone, CloudMoonRainIconLight as CloudMoonRainIconLightDuotone, CloudMoonRainIconRegular as CloudMoonRainIconRegularDuotone, CloudMoonRainIconThin as CloudMoonRainIconThinDuotone } from "../static/duotone/c.js";
import { CloudMoonRainIconLight as CloudMoonRainIconLightSharp, CloudMoonRainIconRegular as CloudMoonRainIconRegularSharp, CloudMoonRainIconSolid as CloudMoonRainIconSolidSharp, CloudMoonRainIconThin as CloudMoonRainIconThinSharp } from "../static/sharp/c.js";
import { CloudMoonRainIconLight as CloudMoonRainIconLightSharpDuotone, CloudMoonRainIconRegular as CloudMoonRainIconRegularSharpDuotone, CloudMoonRainIconSolid as CloudMoonRainIconSolidSharpDuotone, CloudMoonRainIconThin as CloudMoonRainIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudMoonRainIconLightClassic,
    "regular": CloudMoonRainIconRegularClassic,
    "solid": CloudMoonRainIconSolidClassic,
    "thin": CloudMoonRainIconThinClassic,
  },
  "duotone": {
    "default": CloudMoonRainIconDefaultDuotone,
    "light": CloudMoonRainIconLightDuotone,
    "regular": CloudMoonRainIconRegularDuotone,
    "thin": CloudMoonRainIconThinDuotone,
  },
  "sharp": {
    "light": CloudMoonRainIconLightSharp,
    "regular": CloudMoonRainIconRegularSharp,
    "solid": CloudMoonRainIconSolidSharp,
    "thin": CloudMoonRainIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudMoonRainIconLightSharpDuotone,
    "regular": CloudMoonRainIconRegularSharpDuotone,
    "solid": CloudMoonRainIconSolidSharpDuotone,
    "thin": CloudMoonRainIconThinSharpDuotone,
  },
};

export const CloudMoonRainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
