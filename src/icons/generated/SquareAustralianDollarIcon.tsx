import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareAustralianDollarIconLight as SquareAustralianDollarIconLightClassic, SquareAustralianDollarIconRegular as SquareAustralianDollarIconRegularClassic, SquareAustralianDollarIconSolid as SquareAustralianDollarIconSolidClassic, SquareAustralianDollarIconThin as SquareAustralianDollarIconThinClassic } from "../static/classic/s.js";
import { SquareAustralianDollarIconDefault as SquareAustralianDollarIconDefaultDuotone, SquareAustralianDollarIconLight as SquareAustralianDollarIconLightDuotone, SquareAustralianDollarIconRegular as SquareAustralianDollarIconRegularDuotone, SquareAustralianDollarIconThin as SquareAustralianDollarIconThinDuotone } from "../static/duotone/s.js";
import { SquareAustralianDollarIconLight as SquareAustralianDollarIconLightSharp, SquareAustralianDollarIconRegular as SquareAustralianDollarIconRegularSharp, SquareAustralianDollarIconSolid as SquareAustralianDollarIconSolidSharp, SquareAustralianDollarIconThin as SquareAustralianDollarIconThinSharp } from "../static/sharp/s.js";
import { SquareAustralianDollarIconLight as SquareAustralianDollarIconLightSharpDuotone, SquareAustralianDollarIconRegular as SquareAustralianDollarIconRegularSharpDuotone, SquareAustralianDollarIconSolid as SquareAustralianDollarIconSolidSharpDuotone, SquareAustralianDollarIconThin as SquareAustralianDollarIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareAustralianDollarIconLightClassic,
    "regular": SquareAustralianDollarIconRegularClassic,
    "solid": SquareAustralianDollarIconSolidClassic,
    "thin": SquareAustralianDollarIconThinClassic,
  },
  "duotone": {
    "default": SquareAustralianDollarIconDefaultDuotone,
    "light": SquareAustralianDollarIconLightDuotone,
    "regular": SquareAustralianDollarIconRegularDuotone,
    "thin": SquareAustralianDollarIconThinDuotone,
  },
  "sharp": {
    "light": SquareAustralianDollarIconLightSharp,
    "regular": SquareAustralianDollarIconRegularSharp,
    "solid": SquareAustralianDollarIconSolidSharp,
    "thin": SquareAustralianDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareAustralianDollarIconLightSharpDuotone,
    "regular": SquareAustralianDollarIconRegularSharpDuotone,
    "solid": SquareAustralianDollarIconSolidSharpDuotone,
    "thin": SquareAustralianDollarIconThinSharpDuotone,
  },
};

export const SquareAustralianDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
