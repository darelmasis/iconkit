import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareEurozoneIconLight as SquareEurozoneIconLightClassic, SquareEurozoneIconRegular as SquareEurozoneIconRegularClassic, SquareEurozoneIconSolid as SquareEurozoneIconSolidClassic, SquareEurozoneIconThin as SquareEurozoneIconThinClassic } from "../static/classic/s.js";
import { SquareEurozoneIconDefault as SquareEurozoneIconDefaultDuotone, SquareEurozoneIconLight as SquareEurozoneIconLightDuotone, SquareEurozoneIconRegular as SquareEurozoneIconRegularDuotone, SquareEurozoneIconThin as SquareEurozoneIconThinDuotone } from "../static/duotone/s.js";
import { SquareEurozoneIconLight as SquareEurozoneIconLightSharp, SquareEurozoneIconRegular as SquareEurozoneIconRegularSharp, SquareEurozoneIconSolid as SquareEurozoneIconSolidSharp, SquareEurozoneIconThin as SquareEurozoneIconThinSharp } from "../static/sharp/s.js";
import { SquareEurozoneIconLight as SquareEurozoneIconLightSharpDuotone, SquareEurozoneIconRegular as SquareEurozoneIconRegularSharpDuotone, SquareEurozoneIconSolid as SquareEurozoneIconSolidSharpDuotone, SquareEurozoneIconThin as SquareEurozoneIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareEurozoneIconLightClassic,
    "regular": SquareEurozoneIconRegularClassic,
    "solid": SquareEurozoneIconSolidClassic,
    "thin": SquareEurozoneIconThinClassic,
  },
  "duotone": {
    "default": SquareEurozoneIconDefaultDuotone,
    "light": SquareEurozoneIconLightDuotone,
    "regular": SquareEurozoneIconRegularDuotone,
    "thin": SquareEurozoneIconThinDuotone,
  },
  "sharp": {
    "light": SquareEurozoneIconLightSharp,
    "regular": SquareEurozoneIconRegularSharp,
    "solid": SquareEurozoneIconSolidSharp,
    "thin": SquareEurozoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareEurozoneIconLightSharpDuotone,
    "regular": SquareEurozoneIconRegularSharpDuotone,
    "solid": SquareEurozoneIconSolidSharpDuotone,
    "thin": SquareEurozoneIconThinSharpDuotone,
  },
};

export const SquareEurozoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
