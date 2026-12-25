import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CandleHolderIconLight as CandleHolderIconLightClassic, CandleHolderIconRegular as CandleHolderIconRegularClassic, CandleHolderIconSolid as CandleHolderIconSolidClassic, CandleHolderIconThin as CandleHolderIconThinClassic } from "../static/classic/c.js";
import { CandleHolderIconDefault as CandleHolderIconDefaultDuotone, CandleHolderIconLight as CandleHolderIconLightDuotone, CandleHolderIconRegular as CandleHolderIconRegularDuotone, CandleHolderIconThin as CandleHolderIconThinDuotone } from "../static/duotone/c.js";
import { CandleHolderIconLight as CandleHolderIconLightSharp, CandleHolderIconRegular as CandleHolderIconRegularSharp, CandleHolderIconSolid as CandleHolderIconSolidSharp, CandleHolderIconThin as CandleHolderIconThinSharp } from "../static/sharp/c.js";
import { CandleHolderIconLight as CandleHolderIconLightSharpDuotone, CandleHolderIconRegular as CandleHolderIconRegularSharpDuotone, CandleHolderIconSolid as CandleHolderIconSolidSharpDuotone, CandleHolderIconThin as CandleHolderIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CandleHolderIconLightClassic,
    "regular": CandleHolderIconRegularClassic,
    "solid": CandleHolderIconSolidClassic,
    "thin": CandleHolderIconThinClassic,
  },
  "duotone": {
    "default": CandleHolderIconDefaultDuotone,
    "light": CandleHolderIconLightDuotone,
    "regular": CandleHolderIconRegularDuotone,
    "thin": CandleHolderIconThinDuotone,
  },
  "sharp": {
    "light": CandleHolderIconLightSharp,
    "regular": CandleHolderIconRegularSharp,
    "solid": CandleHolderIconSolidSharp,
    "thin": CandleHolderIconThinSharp,
  },
  "sharp-duotone": {
    "light": CandleHolderIconLightSharpDuotone,
    "regular": CandleHolderIconRegularSharpDuotone,
    "solid": CandleHolderIconSolidSharpDuotone,
    "thin": CandleHolderIconThinSharpDuotone,
  },
};

export const CandleHolderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
