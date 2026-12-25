import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareAustralIconLight as SquareAustralIconLightClassic, SquareAustralIconRegular as SquareAustralIconRegularClassic, SquareAustralIconSolid as SquareAustralIconSolidClassic, SquareAustralIconThin as SquareAustralIconThinClassic } from "../static/classic/s.js";
import { SquareAustralIconDefault as SquareAustralIconDefaultDuotone, SquareAustralIconLight as SquareAustralIconLightDuotone, SquareAustralIconRegular as SquareAustralIconRegularDuotone, SquareAustralIconThin as SquareAustralIconThinDuotone } from "../static/duotone/s.js";
import { SquareAustralIconLight as SquareAustralIconLightSharp, SquareAustralIconRegular as SquareAustralIconRegularSharp, SquareAustralIconSolid as SquareAustralIconSolidSharp, SquareAustralIconThin as SquareAustralIconThinSharp } from "../static/sharp/s.js";
import { SquareAustralIconLight as SquareAustralIconLightSharpDuotone, SquareAustralIconRegular as SquareAustralIconRegularSharpDuotone, SquareAustralIconSolid as SquareAustralIconSolidSharpDuotone, SquareAustralIconThin as SquareAustralIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareAustralIconLightClassic,
    "regular": SquareAustralIconRegularClassic,
    "solid": SquareAustralIconSolidClassic,
    "thin": SquareAustralIconThinClassic,
  },
  "duotone": {
    "default": SquareAustralIconDefaultDuotone,
    "light": SquareAustralIconLightDuotone,
    "regular": SquareAustralIconRegularDuotone,
    "thin": SquareAustralIconThinDuotone,
  },
  "sharp": {
    "light": SquareAustralIconLightSharp,
    "regular": SquareAustralIconRegularSharp,
    "solid": SquareAustralIconSolidSharp,
    "thin": SquareAustralIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareAustralIconLightSharpDuotone,
    "regular": SquareAustralIconRegularSharpDuotone,
    "solid": SquareAustralIconSolidSharpDuotone,
    "thin": SquareAustralIconThinSharpDuotone,
  },
};

export const SquareAustralIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
