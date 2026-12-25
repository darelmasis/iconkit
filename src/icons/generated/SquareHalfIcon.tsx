import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareHalfIconLight as SquareHalfIconLightClassic, SquareHalfIconRegular as SquareHalfIconRegularClassic, SquareHalfIconSolid as SquareHalfIconSolidClassic, SquareHalfIconThin as SquareHalfIconThinClassic } from "../static/classic/s.js";
import { SquareHalfIconDefault as SquareHalfIconDefaultDuotone, SquareHalfIconLight as SquareHalfIconLightDuotone, SquareHalfIconRegular as SquareHalfIconRegularDuotone, SquareHalfIconThin as SquareHalfIconThinDuotone } from "../static/duotone/s.js";
import { SquareHalfIconLight as SquareHalfIconLightSharp, SquareHalfIconRegular as SquareHalfIconRegularSharp, SquareHalfIconSolid as SquareHalfIconSolidSharp, SquareHalfIconThin as SquareHalfIconThinSharp } from "../static/sharp/s.js";
import { SquareHalfIconLight as SquareHalfIconLightSharpDuotone, SquareHalfIconRegular as SquareHalfIconRegularSharpDuotone, SquareHalfIconSolid as SquareHalfIconSolidSharpDuotone, SquareHalfIconThin as SquareHalfIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareHalfIconLightClassic,
    "regular": SquareHalfIconRegularClassic,
    "solid": SquareHalfIconSolidClassic,
    "thin": SquareHalfIconThinClassic,
  },
  "duotone": {
    "default": SquareHalfIconDefaultDuotone,
    "light": SquareHalfIconLightDuotone,
    "regular": SquareHalfIconRegularDuotone,
    "thin": SquareHalfIconThinDuotone,
  },
  "sharp": {
    "light": SquareHalfIconLightSharp,
    "regular": SquareHalfIconRegularSharp,
    "solid": SquareHalfIconSolidSharp,
    "thin": SquareHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareHalfIconLightSharpDuotone,
    "regular": SquareHalfIconRegularSharpDuotone,
    "solid": SquareHalfIconSolidSharpDuotone,
    "thin": SquareHalfIconThinSharpDuotone,
  },
};

export const SquareHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
