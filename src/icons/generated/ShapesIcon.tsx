import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShapesIconLight as ShapesIconLightClassic, ShapesIconRegular as ShapesIconRegularClassic, ShapesIconSolid as ShapesIconSolidClassic, ShapesIconThin as ShapesIconThinClassic } from "../static/classic/s.js";
import { ShapesIconDefault as ShapesIconDefaultDuotone, ShapesIconLight as ShapesIconLightDuotone, ShapesIconRegular as ShapesIconRegularDuotone, ShapesIconThin as ShapesIconThinDuotone } from "../static/duotone/s.js";
import { ShapesIconLight as ShapesIconLightSharp, ShapesIconRegular as ShapesIconRegularSharp, ShapesIconSolid as ShapesIconSolidSharp, ShapesIconThin as ShapesIconThinSharp } from "../static/sharp/s.js";
import { ShapesIconLight as ShapesIconLightSharpDuotone, ShapesIconRegular as ShapesIconRegularSharpDuotone, ShapesIconSolid as ShapesIconSolidSharpDuotone, ShapesIconThin as ShapesIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShapesIconLightClassic,
    "regular": ShapesIconRegularClassic,
    "solid": ShapesIconSolidClassic,
    "thin": ShapesIconThinClassic,
  },
  "duotone": {
    "default": ShapesIconDefaultDuotone,
    "light": ShapesIconLightDuotone,
    "regular": ShapesIconRegularDuotone,
    "thin": ShapesIconThinDuotone,
  },
  "sharp": {
    "light": ShapesIconLightSharp,
    "regular": ShapesIconRegularSharp,
    "solid": ShapesIconSolidSharp,
    "thin": ShapesIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShapesIconLightSharpDuotone,
    "regular": ShapesIconRegularSharpDuotone,
    "solid": ShapesIconSolidSharpDuotone,
    "thin": ShapesIconThinSharpDuotone,
  },
};

export const ShapesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
