import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoinVerticalIconLight as CoinVerticalIconLightClassic, CoinVerticalIconRegular as CoinVerticalIconRegularClassic, CoinVerticalIconSolid as CoinVerticalIconSolidClassic, CoinVerticalIconThin as CoinVerticalIconThinClassic } from "../static/classic/c.js";
import { CoinVerticalIconDefault as CoinVerticalIconDefaultDuotone, CoinVerticalIconLight as CoinVerticalIconLightDuotone, CoinVerticalIconRegular as CoinVerticalIconRegularDuotone, CoinVerticalIconThin as CoinVerticalIconThinDuotone } from "../static/duotone/c.js";
import { CoinVerticalIconRegular as CoinVerticalIconRegularPixel } from "../static/pixel/c.js";
import { CoinVerticalIconLight as CoinVerticalIconLightSharp, CoinVerticalIconRegular as CoinVerticalIconRegularSharp, CoinVerticalIconSolid as CoinVerticalIconSolidSharp, CoinVerticalIconThin as CoinVerticalIconThinSharp } from "../static/sharp/c.js";
import { CoinVerticalIconLight as CoinVerticalIconLightSharpDuotone, CoinVerticalIconRegular as CoinVerticalIconRegularSharpDuotone, CoinVerticalIconSolid as CoinVerticalIconSolidSharpDuotone, CoinVerticalIconThin as CoinVerticalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoinVerticalIconLightClassic,
    "regular": CoinVerticalIconRegularClassic,
    "solid": CoinVerticalIconSolidClassic,
    "thin": CoinVerticalIconThinClassic,
  },
  "duotone": {
    "default": CoinVerticalIconDefaultDuotone,
    "light": CoinVerticalIconLightDuotone,
    "regular": CoinVerticalIconRegularDuotone,
    "thin": CoinVerticalIconThinDuotone,
  },
  "pixel": {
    "regular": CoinVerticalIconRegularPixel,
  },
  "sharp": {
    "light": CoinVerticalIconLightSharp,
    "regular": CoinVerticalIconRegularSharp,
    "solid": CoinVerticalIconSolidSharp,
    "thin": CoinVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoinVerticalIconLightSharpDuotone,
    "regular": CoinVerticalIconRegularSharpDuotone,
    "solid": CoinVerticalIconSolidSharpDuotone,
    "thin": CoinVerticalIconThinSharpDuotone,
  },
};

export const CoinVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
