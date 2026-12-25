import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareGIconLight as SquareGIconLightClassic, SquareGIconRegular as SquareGIconRegularClassic, SquareGIconSolid as SquareGIconSolidClassic, SquareGIconThin as SquareGIconThinClassic } from "../static/classic/s.js";
import { SquareGIconDefault as SquareGIconDefaultDuotone, SquareGIconLight as SquareGIconLightDuotone, SquareGIconRegular as SquareGIconRegularDuotone, SquareGIconThin as SquareGIconThinDuotone } from "../static/duotone/s.js";
import { SquareGIconLight as SquareGIconLightSharp, SquareGIconRegular as SquareGIconRegularSharp, SquareGIconSolid as SquareGIconSolidSharp, SquareGIconThin as SquareGIconThinSharp } from "../static/sharp/s.js";
import { SquareGIconLight as SquareGIconLightSharpDuotone, SquareGIconRegular as SquareGIconRegularSharpDuotone, SquareGIconSolid as SquareGIconSolidSharpDuotone, SquareGIconThin as SquareGIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareGIconLightClassic,
    "regular": SquareGIconRegularClassic,
    "solid": SquareGIconSolidClassic,
    "thin": SquareGIconThinClassic,
  },
  "duotone": {
    "default": SquareGIconDefaultDuotone,
    "light": SquareGIconLightDuotone,
    "regular": SquareGIconRegularDuotone,
    "thin": SquareGIconThinDuotone,
  },
  "sharp": {
    "light": SquareGIconLightSharp,
    "regular": SquareGIconRegularSharp,
    "solid": SquareGIconSolidSharp,
    "thin": SquareGIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareGIconLightSharpDuotone,
    "regular": SquareGIconRegularSharpDuotone,
    "solid": SquareGIconSolidSharpDuotone,
    "thin": SquareGIconThinSharpDuotone,
  },
};

export const SquareGIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
