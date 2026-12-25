import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BezierCurveIconLight as BezierCurveIconLightClassic, BezierCurveIconRegular as BezierCurveIconRegularClassic, BezierCurveIconSolid as BezierCurveIconSolidClassic, BezierCurveIconThin as BezierCurveIconThinClassic } from "../static/classic/b.js";
import { BezierCurveIconDefault as BezierCurveIconDefaultDuotone, BezierCurveIconLight as BezierCurveIconLightDuotone, BezierCurveIconRegular as BezierCurveIconRegularDuotone, BezierCurveIconThin as BezierCurveIconThinDuotone } from "../static/duotone/b.js";
import { BezierCurveIconLight as BezierCurveIconLightSharp, BezierCurveIconRegular as BezierCurveIconRegularSharp, BezierCurveIconSolid as BezierCurveIconSolidSharp, BezierCurveIconThin as BezierCurveIconThinSharp } from "../static/sharp/b.js";
import { BezierCurveIconLight as BezierCurveIconLightSharpDuotone, BezierCurveIconRegular as BezierCurveIconRegularSharpDuotone, BezierCurveIconSolid as BezierCurveIconSolidSharpDuotone, BezierCurveIconThin as BezierCurveIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BezierCurveIconLightClassic,
    "regular": BezierCurveIconRegularClassic,
    "solid": BezierCurveIconSolidClassic,
    "thin": BezierCurveIconThinClassic,
  },
  "duotone": {
    "default": BezierCurveIconDefaultDuotone,
    "light": BezierCurveIconLightDuotone,
    "regular": BezierCurveIconRegularDuotone,
    "thin": BezierCurveIconThinDuotone,
  },
  "sharp": {
    "light": BezierCurveIconLightSharp,
    "regular": BezierCurveIconRegularSharp,
    "solid": BezierCurveIconSolidSharp,
    "thin": BezierCurveIconThinSharp,
  },
  "sharp-duotone": {
    "light": BezierCurveIconLightSharpDuotone,
    "regular": BezierCurveIconRegularSharpDuotone,
    "solid": BezierCurveIconSolidSharpDuotone,
    "thin": BezierCurveIconThinSharpDuotone,
  },
};

export const BezierCurveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
