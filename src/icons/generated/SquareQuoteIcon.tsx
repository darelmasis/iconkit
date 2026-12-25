import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareQuoteIconLight as SquareQuoteIconLightClassic, SquareQuoteIconRegular as SquareQuoteIconRegularClassic, SquareQuoteIconSolid as SquareQuoteIconSolidClassic, SquareQuoteIconThin as SquareQuoteIconThinClassic } from "../static/classic/s.js";
import { SquareQuoteIconDefault as SquareQuoteIconDefaultDuotone, SquareQuoteIconLight as SquareQuoteIconLightDuotone, SquareQuoteIconRegular as SquareQuoteIconRegularDuotone, SquareQuoteIconThin as SquareQuoteIconThinDuotone } from "../static/duotone/s.js";
import { SquareQuoteIconLight as SquareQuoteIconLightSharp, SquareQuoteIconRegular as SquareQuoteIconRegularSharp, SquareQuoteIconSolid as SquareQuoteIconSolidSharp, SquareQuoteIconThin as SquareQuoteIconThinSharp } from "../static/sharp/s.js";
import { SquareQuoteIconLight as SquareQuoteIconLightSharpDuotone, SquareQuoteIconRegular as SquareQuoteIconRegularSharpDuotone, SquareQuoteIconSolid as SquareQuoteIconSolidSharpDuotone, SquareQuoteIconThin as SquareQuoteIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareQuoteIconLightClassic,
    "regular": SquareQuoteIconRegularClassic,
    "solid": SquareQuoteIconSolidClassic,
    "thin": SquareQuoteIconThinClassic,
  },
  "duotone": {
    "default": SquareQuoteIconDefaultDuotone,
    "light": SquareQuoteIconLightDuotone,
    "regular": SquareQuoteIconRegularDuotone,
    "thin": SquareQuoteIconThinDuotone,
  },
  "sharp": {
    "light": SquareQuoteIconLightSharp,
    "regular": SquareQuoteIconRegularSharp,
    "solid": SquareQuoteIconSolidSharp,
    "thin": SquareQuoteIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareQuoteIconLightSharpDuotone,
    "regular": SquareQuoteIconRegularSharpDuotone,
    "solid": SquareQuoteIconSolidSharpDuotone,
    "thin": SquareQuoteIconThinSharpDuotone,
  },
};

export const SquareQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
