import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareHalfStrokeIconLight as SquareHalfStrokeIconLightClassic, SquareHalfStrokeIconRegular as SquareHalfStrokeIconRegularClassic, SquareHalfStrokeIconSolid as SquareHalfStrokeIconSolidClassic, SquareHalfStrokeIconThin as SquareHalfStrokeIconThinClassic } from "../static/classic/s.js";
import { SquareHalfStrokeIconDefault as SquareHalfStrokeIconDefaultDuotone, SquareHalfStrokeIconLight as SquareHalfStrokeIconLightDuotone, SquareHalfStrokeIconRegular as SquareHalfStrokeIconRegularDuotone, SquareHalfStrokeIconThin as SquareHalfStrokeIconThinDuotone } from "../static/duotone/s.js";
import { SquareHalfStrokeIconLight as SquareHalfStrokeIconLightSharp, SquareHalfStrokeIconRegular as SquareHalfStrokeIconRegularSharp, SquareHalfStrokeIconSolid as SquareHalfStrokeIconSolidSharp, SquareHalfStrokeIconThin as SquareHalfStrokeIconThinSharp } from "../static/sharp/s.js";
import { SquareHalfStrokeIconLight as SquareHalfStrokeIconLightSharpDuotone, SquareHalfStrokeIconRegular as SquareHalfStrokeIconRegularSharpDuotone, SquareHalfStrokeIconSolid as SquareHalfStrokeIconSolidSharpDuotone, SquareHalfStrokeIconThin as SquareHalfStrokeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareHalfStrokeIconLightClassic,
    "regular": SquareHalfStrokeIconRegularClassic,
    "solid": SquareHalfStrokeIconSolidClassic,
    "thin": SquareHalfStrokeIconThinClassic,
  },
  "duotone": {
    "default": SquareHalfStrokeIconDefaultDuotone,
    "light": SquareHalfStrokeIconLightDuotone,
    "regular": SquareHalfStrokeIconRegularDuotone,
    "thin": SquareHalfStrokeIconThinDuotone,
  },
  "sharp": {
    "light": SquareHalfStrokeIconLightSharp,
    "regular": SquareHalfStrokeIconRegularSharp,
    "solid": SquareHalfStrokeIconSolidSharp,
    "thin": SquareHalfStrokeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareHalfStrokeIconLightSharpDuotone,
    "regular": SquareHalfStrokeIconRegularSharpDuotone,
    "solid": SquareHalfStrokeIconSolidSharpDuotone,
    "thin": SquareHalfStrokeIconThinSharpDuotone,
  },
};

export const SquareHalfStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
