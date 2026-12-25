import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiagramLeanCanvasIconLight as DiagramLeanCanvasIconLightClassic, DiagramLeanCanvasIconRegular as DiagramLeanCanvasIconRegularClassic, DiagramLeanCanvasIconSolid as DiagramLeanCanvasIconSolidClassic, DiagramLeanCanvasIconThin as DiagramLeanCanvasIconThinClassic } from "../static/classic/d.js";
import { DiagramLeanCanvasIconDefault as DiagramLeanCanvasIconDefaultDuotone, DiagramLeanCanvasIconLight as DiagramLeanCanvasIconLightDuotone, DiagramLeanCanvasIconRegular as DiagramLeanCanvasIconRegularDuotone, DiagramLeanCanvasIconThin as DiagramLeanCanvasIconThinDuotone } from "../static/duotone/d.js";
import { DiagramLeanCanvasIconLight as DiagramLeanCanvasIconLightSharp, DiagramLeanCanvasIconRegular as DiagramLeanCanvasIconRegularSharp, DiagramLeanCanvasIconSolid as DiagramLeanCanvasIconSolidSharp, DiagramLeanCanvasIconThin as DiagramLeanCanvasIconThinSharp } from "../static/sharp/d.js";
import { DiagramLeanCanvasIconLight as DiagramLeanCanvasIconLightSharpDuotone, DiagramLeanCanvasIconRegular as DiagramLeanCanvasIconRegularSharpDuotone, DiagramLeanCanvasIconSolid as DiagramLeanCanvasIconSolidSharpDuotone, DiagramLeanCanvasIconThin as DiagramLeanCanvasIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiagramLeanCanvasIconLightClassic,
    "regular": DiagramLeanCanvasIconRegularClassic,
    "solid": DiagramLeanCanvasIconSolidClassic,
    "thin": DiagramLeanCanvasIconThinClassic,
  },
  "duotone": {
    "default": DiagramLeanCanvasIconDefaultDuotone,
    "light": DiagramLeanCanvasIconLightDuotone,
    "regular": DiagramLeanCanvasIconRegularDuotone,
    "thin": DiagramLeanCanvasIconThinDuotone,
  },
  "sharp": {
    "light": DiagramLeanCanvasIconLightSharp,
    "regular": DiagramLeanCanvasIconRegularSharp,
    "solid": DiagramLeanCanvasIconSolidSharp,
    "thin": DiagramLeanCanvasIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiagramLeanCanvasIconLightSharpDuotone,
    "regular": DiagramLeanCanvasIconRegularSharpDuotone,
    "solid": DiagramLeanCanvasIconSolidSharpDuotone,
    "thin": DiagramLeanCanvasIconThinSharpDuotone,
  },
};

export const DiagramLeanCanvasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
