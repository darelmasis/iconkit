import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleBitcoinIconLight as CircleBitcoinIconLightClassic, CircleBitcoinIconRegular as CircleBitcoinIconRegularClassic, CircleBitcoinIconSolid as CircleBitcoinIconSolidClassic, CircleBitcoinIconThin as CircleBitcoinIconThinClassic } from "../static/classic/c.js";
import { CircleBitcoinIconDefault as CircleBitcoinIconDefaultDuotone, CircleBitcoinIconLight as CircleBitcoinIconLightDuotone, CircleBitcoinIconRegular as CircleBitcoinIconRegularDuotone, CircleBitcoinIconThin as CircleBitcoinIconThinDuotone } from "../static/duotone/c.js";
import { CircleBitcoinIconLight as CircleBitcoinIconLightSharp, CircleBitcoinIconRegular as CircleBitcoinIconRegularSharp, CircleBitcoinIconSolid as CircleBitcoinIconSolidSharp, CircleBitcoinIconThin as CircleBitcoinIconThinSharp } from "../static/sharp/c.js";
import { CircleBitcoinIconLight as CircleBitcoinIconLightSharpDuotone, CircleBitcoinIconRegular as CircleBitcoinIconRegularSharpDuotone, CircleBitcoinIconSolid as CircleBitcoinIconSolidSharpDuotone, CircleBitcoinIconThin as CircleBitcoinIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleBitcoinIconLightClassic,
    "regular": CircleBitcoinIconRegularClassic,
    "solid": CircleBitcoinIconSolidClassic,
    "thin": CircleBitcoinIconThinClassic,
  },
  "duotone": {
    "default": CircleBitcoinIconDefaultDuotone,
    "light": CircleBitcoinIconLightDuotone,
    "regular": CircleBitcoinIconRegularDuotone,
    "thin": CircleBitcoinIconThinDuotone,
  },
  "sharp": {
    "light": CircleBitcoinIconLightSharp,
    "regular": CircleBitcoinIconRegularSharp,
    "solid": CircleBitcoinIconSolidSharp,
    "thin": CircleBitcoinIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleBitcoinIconLightSharpDuotone,
    "regular": CircleBitcoinIconRegularSharpDuotone,
    "solid": CircleBitcoinIconSolidSharpDuotone,
    "thin": CircleBitcoinIconThinSharpDuotone,
  },
};

export const CircleBitcoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
