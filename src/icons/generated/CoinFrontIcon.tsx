import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoinFrontIconLight as CoinFrontIconLightClassic, CoinFrontIconRegular as CoinFrontIconRegularClassic, CoinFrontIconSolid as CoinFrontIconSolidClassic, CoinFrontIconThin as CoinFrontIconThinClassic } from "../static/classic/c.js";
import { CoinFrontIconDefault as CoinFrontIconDefaultDuotone, CoinFrontIconLight as CoinFrontIconLightDuotone, CoinFrontIconRegular as CoinFrontIconRegularDuotone, CoinFrontIconThin as CoinFrontIconThinDuotone } from "../static/duotone/c.js";
import { CoinFrontIconRegular as CoinFrontIconRegularPixel } from "../static/pixel/c.js";
import { CoinFrontIconLight as CoinFrontIconLightSharp, CoinFrontIconRegular as CoinFrontIconRegularSharp, CoinFrontIconSolid as CoinFrontIconSolidSharp, CoinFrontIconThin as CoinFrontIconThinSharp } from "../static/sharp/c.js";
import { CoinFrontIconLight as CoinFrontIconLightSharpDuotone, CoinFrontIconRegular as CoinFrontIconRegularSharpDuotone, CoinFrontIconSolid as CoinFrontIconSolidSharpDuotone, CoinFrontIconThin as CoinFrontIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoinFrontIconLightClassic,
    "regular": CoinFrontIconRegularClassic,
    "solid": CoinFrontIconSolidClassic,
    "thin": CoinFrontIconThinClassic,
  },
  "duotone": {
    "default": CoinFrontIconDefaultDuotone,
    "light": CoinFrontIconLightDuotone,
    "regular": CoinFrontIconRegularDuotone,
    "thin": CoinFrontIconThinDuotone,
  },
  "pixel": {
    "regular": CoinFrontIconRegularPixel,
  },
  "sharp": {
    "light": CoinFrontIconLightSharp,
    "regular": CoinFrontIconRegularSharp,
    "solid": CoinFrontIconSolidSharp,
    "thin": CoinFrontIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoinFrontIconLightSharpDuotone,
    "regular": CoinFrontIconRegularSharpDuotone,
    "solid": CoinFrontIconSolidSharpDuotone,
    "thin": CoinFrontIconThinSharpDuotone,
  },
};

export const CoinFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
