import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoinBlankIconLight as CoinBlankIconLightClassic, CoinBlankIconRegular as CoinBlankIconRegularClassic, CoinBlankIconSolid as CoinBlankIconSolidClassic, CoinBlankIconThin as CoinBlankIconThinClassic } from "../static/classic/c.js";
import { CoinBlankIconDefault as CoinBlankIconDefaultDuotone, CoinBlankIconLight as CoinBlankIconLightDuotone, CoinBlankIconRegular as CoinBlankIconRegularDuotone, CoinBlankIconThin as CoinBlankIconThinDuotone } from "../static/duotone/c.js";
import { CoinBlankIconLight as CoinBlankIconLightSharp, CoinBlankIconRegular as CoinBlankIconRegularSharp, CoinBlankIconSolid as CoinBlankIconSolidSharp, CoinBlankIconThin as CoinBlankIconThinSharp } from "../static/sharp/c.js";
import { CoinBlankIconLight as CoinBlankIconLightSharpDuotone, CoinBlankIconRegular as CoinBlankIconRegularSharpDuotone, CoinBlankIconSolid as CoinBlankIconSolidSharpDuotone, CoinBlankIconThin as CoinBlankIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoinBlankIconLightClassic,
    "regular": CoinBlankIconRegularClassic,
    "solid": CoinBlankIconSolidClassic,
    "thin": CoinBlankIconThinClassic,
  },
  "duotone": {
    "default": CoinBlankIconDefaultDuotone,
    "light": CoinBlankIconLightDuotone,
    "regular": CoinBlankIconRegularDuotone,
    "thin": CoinBlankIconThinDuotone,
  },
  "sharp": {
    "light": CoinBlankIconLightSharp,
    "regular": CoinBlankIconRegularSharp,
    "solid": CoinBlankIconSolidSharp,
    "thin": CoinBlankIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoinBlankIconLightSharpDuotone,
    "regular": CoinBlankIconRegularSharpDuotone,
    "solid": CoinBlankIconSolidSharpDuotone,
    "thin": CoinBlankIconThinSharpDuotone,
  },
};

export const CoinBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
