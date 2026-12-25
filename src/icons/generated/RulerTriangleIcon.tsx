import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RulerTriangleIconLight as RulerTriangleIconLightClassic, RulerTriangleIconRegular as RulerTriangleIconRegularClassic, RulerTriangleIconSolid as RulerTriangleIconSolidClassic, RulerTriangleIconThin as RulerTriangleIconThinClassic } from "../static/classic/r.js";
import { RulerTriangleIconDefault as RulerTriangleIconDefaultDuotone, RulerTriangleIconLight as RulerTriangleIconLightDuotone, RulerTriangleIconRegular as RulerTriangleIconRegularDuotone, RulerTriangleIconThin as RulerTriangleIconThinDuotone } from "../static/duotone/r.js";
import { RulerTriangleIconLight as RulerTriangleIconLightSharp, RulerTriangleIconRegular as RulerTriangleIconRegularSharp, RulerTriangleIconSolid as RulerTriangleIconSolidSharp, RulerTriangleIconThin as RulerTriangleIconThinSharp } from "../static/sharp/r.js";
import { RulerTriangleIconLight as RulerTriangleIconLightSharpDuotone, RulerTriangleIconRegular as RulerTriangleIconRegularSharpDuotone, RulerTriangleIconSolid as RulerTriangleIconSolidSharpDuotone, RulerTriangleIconThin as RulerTriangleIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RulerTriangleIconLightClassic,
    "regular": RulerTriangleIconRegularClassic,
    "solid": RulerTriangleIconSolidClassic,
    "thin": RulerTriangleIconThinClassic,
  },
  "duotone": {
    "default": RulerTriangleIconDefaultDuotone,
    "light": RulerTriangleIconLightDuotone,
    "regular": RulerTriangleIconRegularDuotone,
    "thin": RulerTriangleIconThinDuotone,
  },
  "sharp": {
    "light": RulerTriangleIconLightSharp,
    "regular": RulerTriangleIconRegularSharp,
    "solid": RulerTriangleIconSolidSharp,
    "thin": RulerTriangleIconThinSharp,
  },
  "sharp-duotone": {
    "light": RulerTriangleIconLightSharpDuotone,
    "regular": RulerTriangleIconRegularSharpDuotone,
    "solid": RulerTriangleIconSolidSharpDuotone,
    "thin": RulerTriangleIconThinSharpDuotone,
  },
};

export const RulerTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
