import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleHalfStrokeHorizontalIconLight as CircleHalfStrokeHorizontalIconLightClassic, CircleHalfStrokeHorizontalIconRegular as CircleHalfStrokeHorizontalIconRegularClassic, CircleHalfStrokeHorizontalIconSolid as CircleHalfStrokeHorizontalIconSolidClassic, CircleHalfStrokeHorizontalIconThin as CircleHalfStrokeHorizontalIconThinClassic } from "../static/classic/c.js";
import { CircleHalfStrokeHorizontalIconDefault as CircleHalfStrokeHorizontalIconDefaultDuotone, CircleHalfStrokeHorizontalIconLight as CircleHalfStrokeHorizontalIconLightDuotone, CircleHalfStrokeHorizontalIconRegular as CircleHalfStrokeHorizontalIconRegularDuotone, CircleHalfStrokeHorizontalIconThin as CircleHalfStrokeHorizontalIconThinDuotone } from "../static/duotone/c.js";
import { CircleHalfStrokeHorizontalIconLight as CircleHalfStrokeHorizontalIconLightSharp, CircleHalfStrokeHorizontalIconRegular as CircleHalfStrokeHorizontalIconRegularSharp, CircleHalfStrokeHorizontalIconSolid as CircleHalfStrokeHorizontalIconSolidSharp, CircleHalfStrokeHorizontalIconThin as CircleHalfStrokeHorizontalIconThinSharp } from "../static/sharp/c.js";
import { CircleHalfStrokeHorizontalIconLight as CircleHalfStrokeHorizontalIconLightSharpDuotone, CircleHalfStrokeHorizontalIconRegular as CircleHalfStrokeHorizontalIconRegularSharpDuotone, CircleHalfStrokeHorizontalIconSolid as CircleHalfStrokeHorizontalIconSolidSharpDuotone, CircleHalfStrokeHorizontalIconThin as CircleHalfStrokeHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleHalfStrokeHorizontalIconLightClassic,
    "regular": CircleHalfStrokeHorizontalIconRegularClassic,
    "solid": CircleHalfStrokeHorizontalIconSolidClassic,
    "thin": CircleHalfStrokeHorizontalIconThinClassic,
  },
  "duotone": {
    "default": CircleHalfStrokeHorizontalIconDefaultDuotone,
    "light": CircleHalfStrokeHorizontalIconLightDuotone,
    "regular": CircleHalfStrokeHorizontalIconRegularDuotone,
    "thin": CircleHalfStrokeHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": CircleHalfStrokeHorizontalIconLightSharp,
    "regular": CircleHalfStrokeHorizontalIconRegularSharp,
    "solid": CircleHalfStrokeHorizontalIconSolidSharp,
    "thin": CircleHalfStrokeHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleHalfStrokeHorizontalIconLightSharpDuotone,
    "regular": CircleHalfStrokeHorizontalIconRegularSharpDuotone,
    "solid": CircleHalfStrokeHorizontalIconSolidSharpDuotone,
    "thin": CircleHalfStrokeHorizontalIconThinSharpDuotone,
  },
};

export const CircleHalfStrokeHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
