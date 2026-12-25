import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudRainIconLight as CloudRainIconLightClassic, CloudRainIconRegular as CloudRainIconRegularClassic, CloudRainIconSolid as CloudRainIconSolidClassic, CloudRainIconThin as CloudRainIconThinClassic } from "../static/classic/c.js";
import { CloudRainIconDefault as CloudRainIconDefaultDuotone, CloudRainIconLight as CloudRainIconLightDuotone, CloudRainIconRegular as CloudRainIconRegularDuotone, CloudRainIconThin as CloudRainIconThinDuotone } from "../static/duotone/c.js";
import { CloudRainIconLight as CloudRainIconLightSharp, CloudRainIconRegular as CloudRainIconRegularSharp, CloudRainIconSolid as CloudRainIconSolidSharp, CloudRainIconThin as CloudRainIconThinSharp } from "../static/sharp/c.js";
import { CloudRainIconLight as CloudRainIconLightSharpDuotone, CloudRainIconRegular as CloudRainIconRegularSharpDuotone, CloudRainIconSolid as CloudRainIconSolidSharpDuotone, CloudRainIconThin as CloudRainIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudRainIconLightClassic,
    "regular": CloudRainIconRegularClassic,
    "solid": CloudRainIconSolidClassic,
    "thin": CloudRainIconThinClassic,
  },
  "duotone": {
    "default": CloudRainIconDefaultDuotone,
    "light": CloudRainIconLightDuotone,
    "regular": CloudRainIconRegularDuotone,
    "thin": CloudRainIconThinDuotone,
  },
  "sharp": {
    "light": CloudRainIconLightSharp,
    "regular": CloudRainIconRegularSharp,
    "solid": CloudRainIconSolidSharp,
    "thin": CloudRainIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudRainIconLightSharpDuotone,
    "regular": CloudRainIconRegularSharpDuotone,
    "solid": CloudRainIconSolidSharpDuotone,
    "thin": CloudRainIconThinSharpDuotone,
  },
};

export const CloudRainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
