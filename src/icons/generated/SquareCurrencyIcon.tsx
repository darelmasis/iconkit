import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareCurrencyIconLight as SquareCurrencyIconLightClassic, SquareCurrencyIconRegular as SquareCurrencyIconRegularClassic, SquareCurrencyIconSolid as SquareCurrencyIconSolidClassic, SquareCurrencyIconThin as SquareCurrencyIconThinClassic } from "../static/classic/s.js";
import { SquareCurrencyIconDefault as SquareCurrencyIconDefaultDuotone, SquareCurrencyIconLight as SquareCurrencyIconLightDuotone, SquareCurrencyIconRegular as SquareCurrencyIconRegularDuotone, SquareCurrencyIconThin as SquareCurrencyIconThinDuotone } from "../static/duotone/s.js";
import { SquareCurrencyIconLight as SquareCurrencyIconLightSharp, SquareCurrencyIconRegular as SquareCurrencyIconRegularSharp, SquareCurrencyIconSolid as SquareCurrencyIconSolidSharp, SquareCurrencyIconThin as SquareCurrencyIconThinSharp } from "../static/sharp/s.js";
import { SquareCurrencyIconLight as SquareCurrencyIconLightSharpDuotone, SquareCurrencyIconRegular as SquareCurrencyIconRegularSharpDuotone, SquareCurrencyIconSolid as SquareCurrencyIconSolidSharpDuotone, SquareCurrencyIconThin as SquareCurrencyIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareCurrencyIconLightClassic,
    "regular": SquareCurrencyIconRegularClassic,
    "solid": SquareCurrencyIconSolidClassic,
    "thin": SquareCurrencyIconThinClassic,
  },
  "duotone": {
    "default": SquareCurrencyIconDefaultDuotone,
    "light": SquareCurrencyIconLightDuotone,
    "regular": SquareCurrencyIconRegularDuotone,
    "thin": SquareCurrencyIconThinDuotone,
  },
  "sharp": {
    "light": SquareCurrencyIconLightSharp,
    "regular": SquareCurrencyIconRegularSharp,
    "solid": SquareCurrencyIconSolidSharp,
    "thin": SquareCurrencyIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareCurrencyIconLightSharpDuotone,
    "regular": SquareCurrencyIconRegularSharpDuotone,
    "solid": SquareCurrencyIconSolidSharpDuotone,
    "thin": SquareCurrencyIconThinSharpDuotone,
  },
};

export const SquareCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
