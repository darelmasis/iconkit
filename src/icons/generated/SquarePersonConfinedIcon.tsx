import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquarePersonConfinedIconLight as SquarePersonConfinedIconLightClassic, SquarePersonConfinedIconRegular as SquarePersonConfinedIconRegularClassic, SquarePersonConfinedIconSolid as SquarePersonConfinedIconSolidClassic, SquarePersonConfinedIconThin as SquarePersonConfinedIconThinClassic } from "../static/classic/s.js";
import { SquarePersonConfinedIconDefault as SquarePersonConfinedIconDefaultDuotone, SquarePersonConfinedIconLight as SquarePersonConfinedIconLightDuotone, SquarePersonConfinedIconRegular as SquarePersonConfinedIconRegularDuotone, SquarePersonConfinedIconThin as SquarePersonConfinedIconThinDuotone } from "../static/duotone/s.js";
import { SquarePersonConfinedIconLight as SquarePersonConfinedIconLightSharp, SquarePersonConfinedIconRegular as SquarePersonConfinedIconRegularSharp, SquarePersonConfinedIconSolid as SquarePersonConfinedIconSolidSharp, SquarePersonConfinedIconThin as SquarePersonConfinedIconThinSharp } from "../static/sharp/s.js";
import { SquarePersonConfinedIconLight as SquarePersonConfinedIconLightSharpDuotone, SquarePersonConfinedIconRegular as SquarePersonConfinedIconRegularSharpDuotone, SquarePersonConfinedIconSolid as SquarePersonConfinedIconSolidSharpDuotone, SquarePersonConfinedIconThin as SquarePersonConfinedIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquarePersonConfinedIconLightClassic,
    "regular": SquarePersonConfinedIconRegularClassic,
    "solid": SquarePersonConfinedIconSolidClassic,
    "thin": SquarePersonConfinedIconThinClassic,
  },
  "duotone": {
    "default": SquarePersonConfinedIconDefaultDuotone,
    "light": SquarePersonConfinedIconLightDuotone,
    "regular": SquarePersonConfinedIconRegularDuotone,
    "thin": SquarePersonConfinedIconThinDuotone,
  },
  "sharp": {
    "light": SquarePersonConfinedIconLightSharp,
    "regular": SquarePersonConfinedIconRegularSharp,
    "solid": SquarePersonConfinedIconSolidSharp,
    "thin": SquarePersonConfinedIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquarePersonConfinedIconLightSharpDuotone,
    "regular": SquarePersonConfinedIconRegularSharpDuotone,
    "solid": SquarePersonConfinedIconSolidSharpDuotone,
    "thin": SquarePersonConfinedIconThinSharpDuotone,
  },
};

export const SquarePersonConfinedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
