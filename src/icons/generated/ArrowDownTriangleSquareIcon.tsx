import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownTriangleSquareIconLight as ArrowDownTriangleSquareIconLightClassic, ArrowDownTriangleSquareIconRegular as ArrowDownTriangleSquareIconRegularClassic, ArrowDownTriangleSquareIconSolid as ArrowDownTriangleSquareIconSolidClassic, ArrowDownTriangleSquareIconThin as ArrowDownTriangleSquareIconThinClassic } from "../static/classic/a.js";
import { ArrowDownTriangleSquareIconDefault as ArrowDownTriangleSquareIconDefaultDuotone, ArrowDownTriangleSquareIconLight as ArrowDownTriangleSquareIconLightDuotone, ArrowDownTriangleSquareIconRegular as ArrowDownTriangleSquareIconRegularDuotone, ArrowDownTriangleSquareIconThin as ArrowDownTriangleSquareIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownTriangleSquareIconLight as ArrowDownTriangleSquareIconLightSharp, ArrowDownTriangleSquareIconRegular as ArrowDownTriangleSquareIconRegularSharp, ArrowDownTriangleSquareIconSolid as ArrowDownTriangleSquareIconSolidSharp, ArrowDownTriangleSquareIconThin as ArrowDownTriangleSquareIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownTriangleSquareIconLight as ArrowDownTriangleSquareIconLightSharpDuotone, ArrowDownTriangleSquareIconRegular as ArrowDownTriangleSquareIconRegularSharpDuotone, ArrowDownTriangleSquareIconSolid as ArrowDownTriangleSquareIconSolidSharpDuotone, ArrowDownTriangleSquareIconThin as ArrowDownTriangleSquareIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownTriangleSquareIconLightClassic,
    "regular": ArrowDownTriangleSquareIconRegularClassic,
    "solid": ArrowDownTriangleSquareIconSolidClassic,
    "thin": ArrowDownTriangleSquareIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownTriangleSquareIconDefaultDuotone,
    "light": ArrowDownTriangleSquareIconLightDuotone,
    "regular": ArrowDownTriangleSquareIconRegularDuotone,
    "thin": ArrowDownTriangleSquareIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownTriangleSquareIconLightSharp,
    "regular": ArrowDownTriangleSquareIconRegularSharp,
    "solid": ArrowDownTriangleSquareIconSolidSharp,
    "thin": ArrowDownTriangleSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownTriangleSquareIconLightSharpDuotone,
    "regular": ArrowDownTriangleSquareIconRegularSharpDuotone,
    "solid": ArrowDownTriangleSquareIconSolidSharpDuotone,
    "thin": ArrowDownTriangleSquareIconThinSharpDuotone,
  },
};

export const ArrowDownTriangleSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
