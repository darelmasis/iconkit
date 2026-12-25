import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareaporeDollarIconLight as SquareaporeDollarIconLightClassic, SquareaporeDollarIconRegular as SquareaporeDollarIconRegularClassic, SquareaporeDollarIconSolid as SquareaporeDollarIconSolidClassic, SquareaporeDollarIconThin as SquareaporeDollarIconThinClassic } from "../static/classic/s.js";
import { SquareaporeDollarIconDefault as SquareaporeDollarIconDefaultDuotone, SquareaporeDollarIconLight as SquareaporeDollarIconLightDuotone, SquareaporeDollarIconRegular as SquareaporeDollarIconRegularDuotone, SquareaporeDollarIconThin as SquareaporeDollarIconThinDuotone } from "../static/duotone/s.js";
import { SquareaporeDollarIconLight as SquareaporeDollarIconLightSharp, SquareaporeDollarIconRegular as SquareaporeDollarIconRegularSharp, SquareaporeDollarIconSolid as SquareaporeDollarIconSolidSharp, SquareaporeDollarIconThin as SquareaporeDollarIconThinSharp } from "../static/sharp/s.js";
import { SquareaporeDollarIconLight as SquareaporeDollarIconLightSharpDuotone, SquareaporeDollarIconRegular as SquareaporeDollarIconRegularSharpDuotone, SquareaporeDollarIconSolid as SquareaporeDollarIconSolidSharpDuotone, SquareaporeDollarIconThin as SquareaporeDollarIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareaporeDollarIconLightClassic,
    "regular": SquareaporeDollarIconRegularClassic,
    "solid": SquareaporeDollarIconSolidClassic,
    "thin": SquareaporeDollarIconThinClassic,
  },
  "duotone": {
    "default": SquareaporeDollarIconDefaultDuotone,
    "light": SquareaporeDollarIconLightDuotone,
    "regular": SquareaporeDollarIconRegularDuotone,
    "thin": SquareaporeDollarIconThinDuotone,
  },
  "sharp": {
    "light": SquareaporeDollarIconLightSharp,
    "regular": SquareaporeDollarIconRegularSharp,
    "solid": SquareaporeDollarIconSolidSharp,
    "thin": SquareaporeDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareaporeDollarIconLightSharpDuotone,
    "regular": SquareaporeDollarIconRegularSharpDuotone,
    "solid": SquareaporeDollarIconSolidSharpDuotone,
    "thin": SquareaporeDollarIconThinSharpDuotone,
  },
};

export const SquareaporeDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
