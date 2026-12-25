import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoinIconLight as CoinIconLightClassic, CoinIconRegular as CoinIconRegularClassic, CoinIconSolid as CoinIconSolidClassic, CoinIconThin as CoinIconThinClassic } from "../static/classic/c.js";
import { CoinIconDefault as CoinIconDefaultDuotone, CoinIconLight as CoinIconLightDuotone, CoinIconRegular as CoinIconRegularDuotone, CoinIconThin as CoinIconThinDuotone } from "../static/duotone/c.js";
import { CoinIconLight as CoinIconLightSharp, CoinIconRegular as CoinIconRegularSharp, CoinIconSolid as CoinIconSolidSharp, CoinIconThin as CoinIconThinSharp } from "../static/sharp/c.js";
import { CoinIconLight as CoinIconLightSharpDuotone, CoinIconRegular as CoinIconRegularSharpDuotone, CoinIconSolid as CoinIconSolidSharpDuotone, CoinIconThin as CoinIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoinIconLightClassic,
    "regular": CoinIconRegularClassic,
    "solid": CoinIconSolidClassic,
    "thin": CoinIconThinClassic,
  },
  "duotone": {
    "default": CoinIconDefaultDuotone,
    "light": CoinIconLightDuotone,
    "regular": CoinIconRegularDuotone,
    "thin": CoinIconThinDuotone,
  },
  "sharp": {
    "light": CoinIconLightSharp,
    "regular": CoinIconRegularSharp,
    "solid": CoinIconSolidSharp,
    "thin": CoinIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoinIconLightSharpDuotone,
    "regular": CoinIconRegularSharpDuotone,
    "solid": CoinIconSolidSharpDuotone,
    "thin": CoinIconThinSharpDuotone,
  },
};

export const CoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
