import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareOIconLight as SquareOIconLightClassic, SquareOIconRegular as SquareOIconRegularClassic, SquareOIconSolid as SquareOIconSolidClassic, SquareOIconThin as SquareOIconThinClassic } from "../static/classic/s.js";
import { SquareOIconDefault as SquareOIconDefaultDuotone, SquareOIconLight as SquareOIconLightDuotone, SquareOIconRegular as SquareOIconRegularDuotone, SquareOIconThin as SquareOIconThinDuotone } from "../static/duotone/s.js";
import { SquareOIconLight as SquareOIconLightSharp, SquareOIconRegular as SquareOIconRegularSharp, SquareOIconSolid as SquareOIconSolidSharp, SquareOIconThin as SquareOIconThinSharp } from "../static/sharp/s.js";
import { SquareOIconLight as SquareOIconLightSharpDuotone, SquareOIconRegular as SquareOIconRegularSharpDuotone, SquareOIconSolid as SquareOIconSolidSharpDuotone, SquareOIconThin as SquareOIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareOIconLightClassic,
    "regular": SquareOIconRegularClassic,
    "solid": SquareOIconSolidClassic,
    "thin": SquareOIconThinClassic,
  },
  "duotone": {
    "default": SquareOIconDefaultDuotone,
    "light": SquareOIconLightDuotone,
    "regular": SquareOIconRegularDuotone,
    "thin": SquareOIconThinDuotone,
  },
  "sharp": {
    "light": SquareOIconLightSharp,
    "regular": SquareOIconRegularSharp,
    "solid": SquareOIconSolidSharp,
    "thin": SquareOIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareOIconLightSharpDuotone,
    "regular": SquareOIconRegularSharpDuotone,
    "solid": SquareOIconSolidSharpDuotone,
    "thin": SquareOIconThinSharpDuotone,
  },
};

export const SquareOIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
