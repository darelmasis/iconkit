import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareHalfStrokeHorizontalIconLight as SquareHalfStrokeHorizontalIconLightClassic, SquareHalfStrokeHorizontalIconRegular as SquareHalfStrokeHorizontalIconRegularClassic, SquareHalfStrokeHorizontalIconSolid as SquareHalfStrokeHorizontalIconSolidClassic, SquareHalfStrokeHorizontalIconThin as SquareHalfStrokeHorizontalIconThinClassic } from "../static/classic/s.js";
import { SquareHalfStrokeHorizontalIconDefault as SquareHalfStrokeHorizontalIconDefaultDuotone, SquareHalfStrokeHorizontalIconLight as SquareHalfStrokeHorizontalIconLightDuotone, SquareHalfStrokeHorizontalIconRegular as SquareHalfStrokeHorizontalIconRegularDuotone, SquareHalfStrokeHorizontalIconThin as SquareHalfStrokeHorizontalIconThinDuotone } from "../static/duotone/s.js";
import { SquareHalfStrokeHorizontalIconLight as SquareHalfStrokeHorizontalIconLightSharp, SquareHalfStrokeHorizontalIconRegular as SquareHalfStrokeHorizontalIconRegularSharp, SquareHalfStrokeHorizontalIconSolid as SquareHalfStrokeHorizontalIconSolidSharp, SquareHalfStrokeHorizontalIconThin as SquareHalfStrokeHorizontalIconThinSharp } from "../static/sharp/s.js";
import { SquareHalfStrokeHorizontalIconLight as SquareHalfStrokeHorizontalIconLightSharpDuotone, SquareHalfStrokeHorizontalIconRegular as SquareHalfStrokeHorizontalIconRegularSharpDuotone, SquareHalfStrokeHorizontalIconSolid as SquareHalfStrokeHorizontalIconSolidSharpDuotone, SquareHalfStrokeHorizontalIconThin as SquareHalfStrokeHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareHalfStrokeHorizontalIconLightClassic,
    "regular": SquareHalfStrokeHorizontalIconRegularClassic,
    "solid": SquareHalfStrokeHorizontalIconSolidClassic,
    "thin": SquareHalfStrokeHorizontalIconThinClassic,
  },
  "duotone": {
    "default": SquareHalfStrokeHorizontalIconDefaultDuotone,
    "light": SquareHalfStrokeHorizontalIconLightDuotone,
    "regular": SquareHalfStrokeHorizontalIconRegularDuotone,
    "thin": SquareHalfStrokeHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": SquareHalfStrokeHorizontalIconLightSharp,
    "regular": SquareHalfStrokeHorizontalIconRegularSharp,
    "solid": SquareHalfStrokeHorizontalIconSolidSharp,
    "thin": SquareHalfStrokeHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareHalfStrokeHorizontalIconLightSharpDuotone,
    "regular": SquareHalfStrokeHorizontalIconRegularSharpDuotone,
    "solid": SquareHalfStrokeHorizontalIconSolidSharpDuotone,
    "thin": SquareHalfStrokeHorizontalIconThinSharpDuotone,
  },
};

export const SquareHalfStrokeHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
