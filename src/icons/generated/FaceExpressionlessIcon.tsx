import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceExpressionlessIconLight as FaceExpressionlessIconLightClassic, FaceExpressionlessIconRegular as FaceExpressionlessIconRegularClassic, FaceExpressionlessIconSolid as FaceExpressionlessIconSolidClassic, FaceExpressionlessIconThin as FaceExpressionlessIconThinClassic } from "../static/classic/f.js";
import { FaceExpressionlessIconDefault as FaceExpressionlessIconDefaultDuotone, FaceExpressionlessIconLight as FaceExpressionlessIconLightDuotone, FaceExpressionlessIconRegular as FaceExpressionlessIconRegularDuotone, FaceExpressionlessIconThin as FaceExpressionlessIconThinDuotone } from "../static/duotone/f.js";
import { FaceExpressionlessIconLight as FaceExpressionlessIconLightSharp, FaceExpressionlessIconRegular as FaceExpressionlessIconRegularSharp, FaceExpressionlessIconSolid as FaceExpressionlessIconSolidSharp, FaceExpressionlessIconThin as FaceExpressionlessIconThinSharp } from "../static/sharp/f.js";
import { FaceExpressionlessIconLight as FaceExpressionlessIconLightSharpDuotone, FaceExpressionlessIconRegular as FaceExpressionlessIconRegularSharpDuotone, FaceExpressionlessIconSolid as FaceExpressionlessIconSolidSharpDuotone, FaceExpressionlessIconThin as FaceExpressionlessIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceExpressionlessIconLightClassic,
    "regular": FaceExpressionlessIconRegularClassic,
    "solid": FaceExpressionlessIconSolidClassic,
    "thin": FaceExpressionlessIconThinClassic,
  },
  "duotone": {
    "default": FaceExpressionlessIconDefaultDuotone,
    "light": FaceExpressionlessIconLightDuotone,
    "regular": FaceExpressionlessIconRegularDuotone,
    "thin": FaceExpressionlessIconThinDuotone,
  },
  "sharp": {
    "light": FaceExpressionlessIconLightSharp,
    "regular": FaceExpressionlessIconRegularSharp,
    "solid": FaceExpressionlessIconSolidSharp,
    "thin": FaceExpressionlessIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceExpressionlessIconLightSharpDuotone,
    "regular": FaceExpressionlessIconRegularSharpDuotone,
    "solid": FaceExpressionlessIconSolidSharpDuotone,
    "thin": FaceExpressionlessIconThinSharpDuotone,
  },
};

export const FaceExpressionlessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
