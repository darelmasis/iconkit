import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleMinusIconLight as RectangleMinusIconLightClassic, RectangleMinusIconRegular as RectangleMinusIconRegularClassic, RectangleMinusIconSolid as RectangleMinusIconSolidClassic, RectangleMinusIconThin as RectangleMinusIconThinClassic } from "../static/classic/r.js";
import { RectangleMinusIconDefault as RectangleMinusIconDefaultDuotone, RectangleMinusIconLight as RectangleMinusIconLightDuotone, RectangleMinusIconRegular as RectangleMinusIconRegularDuotone, RectangleMinusIconThin as RectangleMinusIconThinDuotone } from "../static/duotone/r.js";
import { RectangleMinusIconLight as RectangleMinusIconLightSharp, RectangleMinusIconRegular as RectangleMinusIconRegularSharp, RectangleMinusIconSolid as RectangleMinusIconSolidSharp, RectangleMinusIconThin as RectangleMinusIconThinSharp } from "../static/sharp/r.js";
import { RectangleMinusIconLight as RectangleMinusIconLightSharpDuotone, RectangleMinusIconRegular as RectangleMinusIconRegularSharpDuotone, RectangleMinusIconSolid as RectangleMinusIconSolidSharpDuotone, RectangleMinusIconThin as RectangleMinusIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleMinusIconLightClassic,
    "regular": RectangleMinusIconRegularClassic,
    "solid": RectangleMinusIconSolidClassic,
    "thin": RectangleMinusIconThinClassic,
  },
  "duotone": {
    "default": RectangleMinusIconDefaultDuotone,
    "light": RectangleMinusIconLightDuotone,
    "regular": RectangleMinusIconRegularDuotone,
    "thin": RectangleMinusIconThinDuotone,
  },
  "sharp": {
    "light": RectangleMinusIconLightSharp,
    "regular": RectangleMinusIconRegularSharp,
    "solid": RectangleMinusIconSolidSharp,
    "thin": RectangleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleMinusIconLightSharpDuotone,
    "regular": RectangleMinusIconRegularSharpDuotone,
    "solid": RectangleMinusIconSolidSharpDuotone,
    "thin": RectangleMinusIconThinSharpDuotone,
  },
};

export const RectangleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
