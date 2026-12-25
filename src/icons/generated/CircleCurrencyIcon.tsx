import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleCurrencyIconLight as CircleCurrencyIconLightClassic, CircleCurrencyIconRegular as CircleCurrencyIconRegularClassic, CircleCurrencyIconSolid as CircleCurrencyIconSolidClassic, CircleCurrencyIconThin as CircleCurrencyIconThinClassic } from "../static/classic/c.js";
import { CircleCurrencyIconDefault as CircleCurrencyIconDefaultDuotone, CircleCurrencyIconLight as CircleCurrencyIconLightDuotone, CircleCurrencyIconRegular as CircleCurrencyIconRegularDuotone, CircleCurrencyIconThin as CircleCurrencyIconThinDuotone } from "../static/duotone/c.js";
import { CircleCurrencyIconLight as CircleCurrencyIconLightSharp, CircleCurrencyIconRegular as CircleCurrencyIconRegularSharp, CircleCurrencyIconSolid as CircleCurrencyIconSolidSharp, CircleCurrencyIconThin as CircleCurrencyIconThinSharp } from "../static/sharp/c.js";
import { CircleCurrencyIconLight as CircleCurrencyIconLightSharpDuotone, CircleCurrencyIconRegular as CircleCurrencyIconRegularSharpDuotone, CircleCurrencyIconSolid as CircleCurrencyIconSolidSharpDuotone, CircleCurrencyIconThin as CircleCurrencyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleCurrencyIconLightClassic,
    "regular": CircleCurrencyIconRegularClassic,
    "solid": CircleCurrencyIconSolidClassic,
    "thin": CircleCurrencyIconThinClassic,
  },
  "duotone": {
    "default": CircleCurrencyIconDefaultDuotone,
    "light": CircleCurrencyIconLightDuotone,
    "regular": CircleCurrencyIconRegularDuotone,
    "thin": CircleCurrencyIconThinDuotone,
  },
  "sharp": {
    "light": CircleCurrencyIconLightSharp,
    "regular": CircleCurrencyIconRegularSharp,
    "solid": CircleCurrencyIconSolidSharp,
    "thin": CircleCurrencyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleCurrencyIconLightSharpDuotone,
    "regular": CircleCurrencyIconRegularSharpDuotone,
    "solid": CircleCurrencyIconSolidSharpDuotone,
    "thin": CircleCurrencyIconThinSharpDuotone,
  },
};

export const CircleCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
