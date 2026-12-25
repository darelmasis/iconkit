import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CurrencySignIconLight as CurrencySignIconLightClassic, CurrencySignIconRegular as CurrencySignIconRegularClassic, CurrencySignIconSolid as CurrencySignIconSolidClassic, CurrencySignIconThin as CurrencySignIconThinClassic } from "../static/classic/c.js";
import { CurrencySignIconDefault as CurrencySignIconDefaultDuotone, CurrencySignIconLight as CurrencySignIconLightDuotone, CurrencySignIconRegular as CurrencySignIconRegularDuotone, CurrencySignIconThin as CurrencySignIconThinDuotone } from "../static/duotone/c.js";
import { CurrencySignIconLight as CurrencySignIconLightSharp, CurrencySignIconRegular as CurrencySignIconRegularSharp, CurrencySignIconSolid as CurrencySignIconSolidSharp, CurrencySignIconThin as CurrencySignIconThinSharp } from "../static/sharp/c.js";
import { CurrencySignIconLight as CurrencySignIconLightSharpDuotone, CurrencySignIconRegular as CurrencySignIconRegularSharpDuotone, CurrencySignIconSolid as CurrencySignIconSolidSharpDuotone, CurrencySignIconThin as CurrencySignIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CurrencySignIconLightClassic,
    "regular": CurrencySignIconRegularClassic,
    "solid": CurrencySignIconSolidClassic,
    "thin": CurrencySignIconThinClassic,
  },
  "duotone": {
    "default": CurrencySignIconDefaultDuotone,
    "light": CurrencySignIconLightDuotone,
    "regular": CurrencySignIconRegularDuotone,
    "thin": CurrencySignIconThinDuotone,
  },
  "sharp": {
    "light": CurrencySignIconLightSharp,
    "regular": CurrencySignIconRegularSharp,
    "solid": CurrencySignIconSolidSharp,
    "thin": CurrencySignIconThinSharp,
  },
  "sharp-duotone": {
    "light": CurrencySignIconLightSharpDuotone,
    "regular": CurrencySignIconRegularSharpDuotone,
    "solid": CurrencySignIconSolidSharpDuotone,
    "thin": CurrencySignIconThinSharpDuotone,
  },
};

export const CurrencySignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
