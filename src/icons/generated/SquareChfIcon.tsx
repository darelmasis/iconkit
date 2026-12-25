import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareChfIconLight as SquareChfIconLightClassic, SquareChfIconRegular as SquareChfIconRegularClassic, SquareChfIconSolid as SquareChfIconSolidClassic, SquareChfIconThin as SquareChfIconThinClassic } from "../static/classic/s.js";
import { SquareChfIconDefault as SquareChfIconDefaultDuotone, SquareChfIconLight as SquareChfIconLightDuotone, SquareChfIconRegular as SquareChfIconRegularDuotone, SquareChfIconThin as SquareChfIconThinDuotone } from "../static/duotone/s.js";
import { SquareChfIconLight as SquareChfIconLightSharp, SquareChfIconRegular as SquareChfIconRegularSharp, SquareChfIconSolid as SquareChfIconSolidSharp, SquareChfIconThin as SquareChfIconThinSharp } from "../static/sharp/s.js";
import { SquareChfIconLight as SquareChfIconLightSharpDuotone, SquareChfIconRegular as SquareChfIconRegularSharpDuotone, SquareChfIconSolid as SquareChfIconSolidSharpDuotone, SquareChfIconThin as SquareChfIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareChfIconLightClassic,
    "regular": SquareChfIconRegularClassic,
    "solid": SquareChfIconSolidClassic,
    "thin": SquareChfIconThinClassic,
  },
  "duotone": {
    "default": SquareChfIconDefaultDuotone,
    "light": SquareChfIconLightDuotone,
    "regular": SquareChfIconRegularDuotone,
    "thin": SquareChfIconThinDuotone,
  },
  "sharp": {
    "light": SquareChfIconLightSharp,
    "regular": SquareChfIconRegularSharp,
    "solid": SquareChfIconSolidSharp,
    "thin": SquareChfIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareChfIconLightSharpDuotone,
    "regular": SquareChfIconRegularSharpDuotone,
    "solid": SquareChfIconSolidSharpDuotone,
    "thin": SquareChfIconThinSharpDuotone,
  },
};

export const SquareChfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
