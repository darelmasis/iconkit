import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareHalfHorizontalIconLight as SquareHalfHorizontalIconLightClassic, SquareHalfHorizontalIconRegular as SquareHalfHorizontalIconRegularClassic, SquareHalfHorizontalIconSolid as SquareHalfHorizontalIconSolidClassic, SquareHalfHorizontalIconThin as SquareHalfHorizontalIconThinClassic } from "../static/classic/s.js";
import { SquareHalfHorizontalIconDefault as SquareHalfHorizontalIconDefaultDuotone, SquareHalfHorizontalIconLight as SquareHalfHorizontalIconLightDuotone, SquareHalfHorizontalIconRegular as SquareHalfHorizontalIconRegularDuotone, SquareHalfHorizontalIconThin as SquareHalfHorizontalIconThinDuotone } from "../static/duotone/s.js";
import { SquareHalfHorizontalIconLight as SquareHalfHorizontalIconLightSharp, SquareHalfHorizontalIconRegular as SquareHalfHorizontalIconRegularSharp, SquareHalfHorizontalIconSolid as SquareHalfHorizontalIconSolidSharp, SquareHalfHorizontalIconThin as SquareHalfHorizontalIconThinSharp } from "../static/sharp/s.js";
import { SquareHalfHorizontalIconLight as SquareHalfHorizontalIconLightSharpDuotone, SquareHalfHorizontalIconRegular as SquareHalfHorizontalIconRegularSharpDuotone, SquareHalfHorizontalIconSolid as SquareHalfHorizontalIconSolidSharpDuotone, SquareHalfHorizontalIconThin as SquareHalfHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareHalfHorizontalIconLightClassic,
    "regular": SquareHalfHorizontalIconRegularClassic,
    "solid": SquareHalfHorizontalIconSolidClassic,
    "thin": SquareHalfHorizontalIconThinClassic,
  },
  "duotone": {
    "default": SquareHalfHorizontalIconDefaultDuotone,
    "light": SquareHalfHorizontalIconLightDuotone,
    "regular": SquareHalfHorizontalIconRegularDuotone,
    "thin": SquareHalfHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": SquareHalfHorizontalIconLightSharp,
    "regular": SquareHalfHorizontalIconRegularSharp,
    "solid": SquareHalfHorizontalIconSolidSharp,
    "thin": SquareHalfHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareHalfHorizontalIconLightSharpDuotone,
    "regular": SquareHalfHorizontalIconRegularSharpDuotone,
    "solid": SquareHalfHorizontalIconSolidSharpDuotone,
    "thin": SquareHalfHorizontalIconThinSharpDuotone,
  },
};

export const SquareHalfHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
