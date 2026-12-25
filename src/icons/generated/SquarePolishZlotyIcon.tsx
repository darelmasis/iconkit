import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquarePolishZlotyIconLight as SquarePolishZlotyIconLightClassic, SquarePolishZlotyIconRegular as SquarePolishZlotyIconRegularClassic, SquarePolishZlotyIconSolid as SquarePolishZlotyIconSolidClassic, SquarePolishZlotyIconThin as SquarePolishZlotyIconThinClassic } from "../static/classic/s.js";
import { SquarePolishZlotyIconDefault as SquarePolishZlotyIconDefaultDuotone, SquarePolishZlotyIconLight as SquarePolishZlotyIconLightDuotone, SquarePolishZlotyIconRegular as SquarePolishZlotyIconRegularDuotone, SquarePolishZlotyIconThin as SquarePolishZlotyIconThinDuotone } from "../static/duotone/s.js";
import { SquarePolishZlotyIconLight as SquarePolishZlotyIconLightSharp, SquarePolishZlotyIconRegular as SquarePolishZlotyIconRegularSharp, SquarePolishZlotyIconSolid as SquarePolishZlotyIconSolidSharp, SquarePolishZlotyIconThin as SquarePolishZlotyIconThinSharp } from "../static/sharp/s.js";
import { SquarePolishZlotyIconLight as SquarePolishZlotyIconLightSharpDuotone, SquarePolishZlotyIconRegular as SquarePolishZlotyIconRegularSharpDuotone, SquarePolishZlotyIconSolid as SquarePolishZlotyIconSolidSharpDuotone, SquarePolishZlotyIconThin as SquarePolishZlotyIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquarePolishZlotyIconLightClassic,
    "regular": SquarePolishZlotyIconRegularClassic,
    "solid": SquarePolishZlotyIconSolidClassic,
    "thin": SquarePolishZlotyIconThinClassic,
  },
  "duotone": {
    "default": SquarePolishZlotyIconDefaultDuotone,
    "light": SquarePolishZlotyIconLightDuotone,
    "regular": SquarePolishZlotyIconRegularDuotone,
    "thin": SquarePolishZlotyIconThinDuotone,
  },
  "sharp": {
    "light": SquarePolishZlotyIconLightSharp,
    "regular": SquarePolishZlotyIconRegularSharp,
    "solid": SquarePolishZlotyIconSolidSharp,
    "thin": SquarePolishZlotyIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquarePolishZlotyIconLightSharpDuotone,
    "regular": SquarePolishZlotyIconRegularSharpDuotone,
    "solid": SquarePolishZlotyIconSolidSharpDuotone,
    "thin": SquarePolishZlotyIconThinSharpDuotone,
  },
};

export const SquarePolishZlotyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
