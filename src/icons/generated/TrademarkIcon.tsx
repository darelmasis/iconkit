import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrademarkIconLight as TrademarkIconLightClassic, TrademarkIconRegular as TrademarkIconRegularClassic, TrademarkIconSolid as TrademarkIconSolidClassic, TrademarkIconThin as TrademarkIconThinClassic } from "../static/classic/t.js";
import { TrademarkIconDefault as TrademarkIconDefaultDuotone, TrademarkIconLight as TrademarkIconLightDuotone, TrademarkIconRegular as TrademarkIconRegularDuotone, TrademarkIconThin as TrademarkIconThinDuotone } from "../static/duotone/t.js";
import { TrademarkIconLight as TrademarkIconLightSharp, TrademarkIconRegular as TrademarkIconRegularSharp, TrademarkIconSolid as TrademarkIconSolidSharp, TrademarkIconThin as TrademarkIconThinSharp } from "../static/sharp/t.js";
import { TrademarkIconLight as TrademarkIconLightSharpDuotone, TrademarkIconRegular as TrademarkIconRegularSharpDuotone, TrademarkIconSolid as TrademarkIconSolidSharpDuotone, TrademarkIconThin as TrademarkIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrademarkIconLightClassic,
    "regular": TrademarkIconRegularClassic,
    "solid": TrademarkIconSolidClassic,
    "thin": TrademarkIconThinClassic,
  },
  "duotone": {
    "default": TrademarkIconDefaultDuotone,
    "light": TrademarkIconLightDuotone,
    "regular": TrademarkIconRegularDuotone,
    "thin": TrademarkIconThinDuotone,
  },
  "sharp": {
    "light": TrademarkIconLightSharp,
    "regular": TrademarkIconRegularSharp,
    "solid": TrademarkIconSolidSharp,
    "thin": TrademarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrademarkIconLightSharpDuotone,
    "regular": TrademarkIconRegularSharpDuotone,
    "solid": TrademarkIconSolidSharpDuotone,
    "thin": TrademarkIconThinSharpDuotone,
  },
};

export const TrademarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
