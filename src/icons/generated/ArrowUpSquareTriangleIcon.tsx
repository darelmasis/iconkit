import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpSquareTriangleIconLight as ArrowUpSquareTriangleIconLightClassic, ArrowUpSquareTriangleIconRegular as ArrowUpSquareTriangleIconRegularClassic, ArrowUpSquareTriangleIconSolid as ArrowUpSquareTriangleIconSolidClassic, ArrowUpSquareTriangleIconThin as ArrowUpSquareTriangleIconThinClassic } from "../static/classic/a.js";
import { ArrowUpSquareTriangleIconDefault as ArrowUpSquareTriangleIconDefaultDuotone, ArrowUpSquareTriangleIconLight as ArrowUpSquareTriangleIconLightDuotone, ArrowUpSquareTriangleIconRegular as ArrowUpSquareTriangleIconRegularDuotone, ArrowUpSquareTriangleIconThin as ArrowUpSquareTriangleIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpSquareTriangleIconLight as ArrowUpSquareTriangleIconLightSharp, ArrowUpSquareTriangleIconRegular as ArrowUpSquareTriangleIconRegularSharp, ArrowUpSquareTriangleIconSolid as ArrowUpSquareTriangleIconSolidSharp, ArrowUpSquareTriangleIconThin as ArrowUpSquareTriangleIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpSquareTriangleIconLight as ArrowUpSquareTriangleIconLightSharpDuotone, ArrowUpSquareTriangleIconRegular as ArrowUpSquareTriangleIconRegularSharpDuotone, ArrowUpSquareTriangleIconSolid as ArrowUpSquareTriangleIconSolidSharpDuotone, ArrowUpSquareTriangleIconThin as ArrowUpSquareTriangleIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpSquareTriangleIconLightClassic,
    "regular": ArrowUpSquareTriangleIconRegularClassic,
    "solid": ArrowUpSquareTriangleIconSolidClassic,
    "thin": ArrowUpSquareTriangleIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpSquareTriangleIconDefaultDuotone,
    "light": ArrowUpSquareTriangleIconLightDuotone,
    "regular": ArrowUpSquareTriangleIconRegularDuotone,
    "thin": ArrowUpSquareTriangleIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpSquareTriangleIconLightSharp,
    "regular": ArrowUpSquareTriangleIconRegularSharp,
    "solid": ArrowUpSquareTriangleIconSolidSharp,
    "thin": ArrowUpSquareTriangleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpSquareTriangleIconLightSharpDuotone,
    "regular": ArrowUpSquareTriangleIconRegularSharpDuotone,
    "solid": ArrowUpSquareTriangleIconSolidSharpDuotone,
    "thin": ArrowUpSquareTriangleIconThinSharpDuotone,
  },
};

export const ArrowUpSquareTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
