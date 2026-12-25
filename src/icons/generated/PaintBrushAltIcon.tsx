import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaintBrushAltIconLight as PaintBrushAltIconLightClassic, PaintBrushAltIconRegular as PaintBrushAltIconRegularClassic, PaintBrushAltIconSolid as PaintBrushAltIconSolidClassic, PaintBrushAltIconThin as PaintBrushAltIconThinClassic } from "../static/classic/p.js";
import { PaintBrushAltIconDefault as PaintBrushAltIconDefaultDuotone, PaintBrushAltIconLight as PaintBrushAltIconLightDuotone, PaintBrushAltIconRegular as PaintBrushAltIconRegularDuotone, PaintBrushAltIconThin as PaintBrushAltIconThinDuotone } from "../static/duotone/p.js";
import { PaintBrushAltIconLight as PaintBrushAltIconLightSharp, PaintBrushAltIconRegular as PaintBrushAltIconRegularSharp, PaintBrushAltIconSolid as PaintBrushAltIconSolidSharp, PaintBrushAltIconThin as PaintBrushAltIconThinSharp } from "../static/sharp/p.js";
import { PaintBrushAltIconLight as PaintBrushAltIconLightSharpDuotone, PaintBrushAltIconRegular as PaintBrushAltIconRegularSharpDuotone, PaintBrushAltIconSolid as PaintBrushAltIconSolidSharpDuotone, PaintBrushAltIconThin as PaintBrushAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaintBrushAltIconLightClassic,
    "regular": PaintBrushAltIconRegularClassic,
    "solid": PaintBrushAltIconSolidClassic,
    "thin": PaintBrushAltIconThinClassic,
  },
  "duotone": {
    "default": PaintBrushAltIconDefaultDuotone,
    "light": PaintBrushAltIconLightDuotone,
    "regular": PaintBrushAltIconRegularDuotone,
    "thin": PaintBrushAltIconThinDuotone,
  },
  "sharp": {
    "light": PaintBrushAltIconLightSharp,
    "regular": PaintBrushAltIconRegularSharp,
    "solid": PaintBrushAltIconSolidSharp,
    "thin": PaintBrushAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaintBrushAltIconLightSharpDuotone,
    "regular": PaintBrushAltIconRegularSharpDuotone,
    "solid": PaintBrushAltIconSolidSharpDuotone,
    "thin": PaintBrushAltIconThinSharpDuotone,
  },
};

export const PaintBrushAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
