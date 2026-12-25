import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownSquareTriangleIconLight as ArrowDownSquareTriangleIconLightClassic, ArrowDownSquareTriangleIconRegular as ArrowDownSquareTriangleIconRegularClassic, ArrowDownSquareTriangleIconSolid as ArrowDownSquareTriangleIconSolidClassic, ArrowDownSquareTriangleIconThin as ArrowDownSquareTriangleIconThinClassic } from "../static/classic/a.js";
import { ArrowDownSquareTriangleIconDefault as ArrowDownSquareTriangleIconDefaultDuotone, ArrowDownSquareTriangleIconLight as ArrowDownSquareTriangleIconLightDuotone, ArrowDownSquareTriangleIconRegular as ArrowDownSquareTriangleIconRegularDuotone, ArrowDownSquareTriangleIconThin as ArrowDownSquareTriangleIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownSquareTriangleIconLight as ArrowDownSquareTriangleIconLightSharp, ArrowDownSquareTriangleIconRegular as ArrowDownSquareTriangleIconRegularSharp, ArrowDownSquareTriangleIconSolid as ArrowDownSquareTriangleIconSolidSharp, ArrowDownSquareTriangleIconThin as ArrowDownSquareTriangleIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownSquareTriangleIconLight as ArrowDownSquareTriangleIconLightSharpDuotone, ArrowDownSquareTriangleIconRegular as ArrowDownSquareTriangleIconRegularSharpDuotone, ArrowDownSquareTriangleIconSolid as ArrowDownSquareTriangleIconSolidSharpDuotone, ArrowDownSquareTriangleIconThin as ArrowDownSquareTriangleIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownSquareTriangleIconLightClassic,
    "regular": ArrowDownSquareTriangleIconRegularClassic,
    "solid": ArrowDownSquareTriangleIconSolidClassic,
    "thin": ArrowDownSquareTriangleIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownSquareTriangleIconDefaultDuotone,
    "light": ArrowDownSquareTriangleIconLightDuotone,
    "regular": ArrowDownSquareTriangleIconRegularDuotone,
    "thin": ArrowDownSquareTriangleIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownSquareTriangleIconLightSharp,
    "regular": ArrowDownSquareTriangleIconRegularSharp,
    "solid": ArrowDownSquareTriangleIconSolidSharp,
    "thin": ArrowDownSquareTriangleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownSquareTriangleIconLightSharpDuotone,
    "regular": ArrowDownSquareTriangleIconRegularSharpDuotone,
    "solid": ArrowDownSquareTriangleIconSolidSharpDuotone,
    "thin": ArrowDownSquareTriangleIconThinSharpDuotone,
  },
};

export const ArrowDownSquareTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
