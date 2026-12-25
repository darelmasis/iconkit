import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudRainbowIconLight as CloudRainbowIconLightClassic, CloudRainbowIconRegular as CloudRainbowIconRegularClassic, CloudRainbowIconSolid as CloudRainbowIconSolidClassic, CloudRainbowIconThin as CloudRainbowIconThinClassic } from "../static/classic/c.js";
import { CloudRainbowIconDefault as CloudRainbowIconDefaultDuotone, CloudRainbowIconLight as CloudRainbowIconLightDuotone, CloudRainbowIconRegular as CloudRainbowIconRegularDuotone, CloudRainbowIconThin as CloudRainbowIconThinDuotone } from "../static/duotone/c.js";
import { CloudRainbowIconLight as CloudRainbowIconLightSharp, CloudRainbowIconRegular as CloudRainbowIconRegularSharp, CloudRainbowIconSolid as CloudRainbowIconSolidSharp, CloudRainbowIconThin as CloudRainbowIconThinSharp } from "../static/sharp/c.js";
import { CloudRainbowIconLight as CloudRainbowIconLightSharpDuotone, CloudRainbowIconRegular as CloudRainbowIconRegularSharpDuotone, CloudRainbowIconSolid as CloudRainbowIconSolidSharpDuotone, CloudRainbowIconThin as CloudRainbowIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudRainbowIconLightClassic,
    "regular": CloudRainbowIconRegularClassic,
    "solid": CloudRainbowIconSolidClassic,
    "thin": CloudRainbowIconThinClassic,
  },
  "duotone": {
    "default": CloudRainbowIconDefaultDuotone,
    "light": CloudRainbowIconLightDuotone,
    "regular": CloudRainbowIconRegularDuotone,
    "thin": CloudRainbowIconThinDuotone,
  },
  "sharp": {
    "light": CloudRainbowIconLightSharp,
    "regular": CloudRainbowIconRegularSharp,
    "solid": CloudRainbowIconSolidSharp,
    "thin": CloudRainbowIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudRainbowIconLightSharpDuotone,
    "regular": CloudRainbowIconRegularSharpDuotone,
    "solid": CloudRainbowIconSolidSharpDuotone,
    "thin": CloudRainbowIconThinSharpDuotone,
  },
};

export const CloudRainbowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
