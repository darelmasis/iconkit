import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaintBrushIconLight as PaintBrushIconLightClassic, PaintBrushIconRegular as PaintBrushIconRegularClassic, PaintBrushIconSolid as PaintBrushIconSolidClassic, PaintBrushIconThin as PaintBrushIconThinClassic } from "../static/classic/p.js";
import { PaintBrushIconDefault as PaintBrushIconDefaultDuotone, PaintBrushIconLight as PaintBrushIconLightDuotone, PaintBrushIconRegular as PaintBrushIconRegularDuotone, PaintBrushIconThin as PaintBrushIconThinDuotone } from "../static/duotone/p.js";
import { PaintBrushIconLight as PaintBrushIconLightSharp, PaintBrushIconRegular as PaintBrushIconRegularSharp, PaintBrushIconSolid as PaintBrushIconSolidSharp, PaintBrushIconThin as PaintBrushIconThinSharp } from "../static/sharp/p.js";
import { PaintBrushIconLight as PaintBrushIconLightSharpDuotone, PaintBrushIconRegular as PaintBrushIconRegularSharpDuotone, PaintBrushIconSolid as PaintBrushIconSolidSharpDuotone, PaintBrushIconThin as PaintBrushIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PaintBrushIconDuoSemibold as PaintBrushIconDuoSemiboldUtility, PaintBrushIconFillSemibold as PaintBrushIconFillSemiboldUtility, PaintBrushIconSemibold as PaintBrushIconSemiboldUtility } from "../static/utility/p.js";
import { PaintBrushIconSemibold as PaintBrushIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaintBrushIconLightClassic,
    "regular": PaintBrushIconRegularClassic,
    "solid": PaintBrushIconSolidClassic,
    "thin": PaintBrushIconThinClassic,
  },
  "duotone": {
    "default": PaintBrushIconDefaultDuotone,
    "light": PaintBrushIconLightDuotone,
    "regular": PaintBrushIconRegularDuotone,
    "thin": PaintBrushIconThinDuotone,
  },
  "sharp": {
    "light": PaintBrushIconLightSharp,
    "regular": PaintBrushIconRegularSharp,
    "solid": PaintBrushIconSolidSharp,
    "thin": PaintBrushIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaintBrushIconLightSharpDuotone,
    "regular": PaintBrushIconRegularSharpDuotone,
    "solid": PaintBrushIconSolidSharpDuotone,
    "thin": PaintBrushIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PaintBrushIconDuoSemiboldUtility,
    "fill-semibold": PaintBrushIconFillSemiboldUtility,
    "semibold": PaintBrushIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PaintBrushIconSemiboldWhiteboard,
  },
};

export const PaintBrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
