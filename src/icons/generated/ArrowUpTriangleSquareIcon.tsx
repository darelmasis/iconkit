import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpTriangleSquareIconLight as ArrowUpTriangleSquareIconLightClassic, ArrowUpTriangleSquareIconRegular as ArrowUpTriangleSquareIconRegularClassic, ArrowUpTriangleSquareIconSolid as ArrowUpTriangleSquareIconSolidClassic, ArrowUpTriangleSquareIconThin as ArrowUpTriangleSquareIconThinClassic } from "../static/classic/a.js";
import { ArrowUpTriangleSquareIconDefault as ArrowUpTriangleSquareIconDefaultDuotone, ArrowUpTriangleSquareIconLight as ArrowUpTriangleSquareIconLightDuotone, ArrowUpTriangleSquareIconRegular as ArrowUpTriangleSquareIconRegularDuotone, ArrowUpTriangleSquareIconThin as ArrowUpTriangleSquareIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpTriangleSquareIconLight as ArrowUpTriangleSquareIconLightSharp, ArrowUpTriangleSquareIconRegular as ArrowUpTriangleSquareIconRegularSharp, ArrowUpTriangleSquareIconSolid as ArrowUpTriangleSquareIconSolidSharp, ArrowUpTriangleSquareIconThin as ArrowUpTriangleSquareIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpTriangleSquareIconLight as ArrowUpTriangleSquareIconLightSharpDuotone, ArrowUpTriangleSquareIconRegular as ArrowUpTriangleSquareIconRegularSharpDuotone, ArrowUpTriangleSquareIconSolid as ArrowUpTriangleSquareIconSolidSharpDuotone, ArrowUpTriangleSquareIconThin as ArrowUpTriangleSquareIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpTriangleSquareIconLightClassic,
    "regular": ArrowUpTriangleSquareIconRegularClassic,
    "solid": ArrowUpTriangleSquareIconSolidClassic,
    "thin": ArrowUpTriangleSquareIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpTriangleSquareIconDefaultDuotone,
    "light": ArrowUpTriangleSquareIconLightDuotone,
    "regular": ArrowUpTriangleSquareIconRegularDuotone,
    "thin": ArrowUpTriangleSquareIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpTriangleSquareIconLightSharp,
    "regular": ArrowUpTriangleSquareIconRegularSharp,
    "solid": ArrowUpTriangleSquareIconSolidSharp,
    "thin": ArrowUpTriangleSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpTriangleSquareIconLightSharpDuotone,
    "regular": ArrowUpTriangleSquareIconRegularSharpDuotone,
    "solid": ArrowUpTriangleSquareIconSolidSharpDuotone,
    "thin": ArrowUpTriangleSquareIconThinSharpDuotone,
  },
};

export const ArrowUpTriangleSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
