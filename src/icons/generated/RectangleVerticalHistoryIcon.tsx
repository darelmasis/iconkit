import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleVerticalHistoryIconLight as RectangleVerticalHistoryIconLightClassic, RectangleVerticalHistoryIconRegular as RectangleVerticalHistoryIconRegularClassic, RectangleVerticalHistoryIconSolid as RectangleVerticalHistoryIconSolidClassic, RectangleVerticalHistoryIconThin as RectangleVerticalHistoryIconThinClassic } from "../static/classic/r.js";
import { RectangleVerticalHistoryIconDefault as RectangleVerticalHistoryIconDefaultDuotone, RectangleVerticalHistoryIconLight as RectangleVerticalHistoryIconLightDuotone, RectangleVerticalHistoryIconRegular as RectangleVerticalHistoryIconRegularDuotone, RectangleVerticalHistoryIconThin as RectangleVerticalHistoryIconThinDuotone } from "../static/duotone/r.js";
import { RectangleVerticalHistoryIconLight as RectangleVerticalHistoryIconLightSharp, RectangleVerticalHistoryIconRegular as RectangleVerticalHistoryIconRegularSharp, RectangleVerticalHistoryIconSolid as RectangleVerticalHistoryIconSolidSharp, RectangleVerticalHistoryIconThin as RectangleVerticalHistoryIconThinSharp } from "../static/sharp/r.js";
import { RectangleVerticalHistoryIconLight as RectangleVerticalHistoryIconLightSharpDuotone, RectangleVerticalHistoryIconRegular as RectangleVerticalHistoryIconRegularSharpDuotone, RectangleVerticalHistoryIconSolid as RectangleVerticalHistoryIconSolidSharpDuotone, RectangleVerticalHistoryIconThin as RectangleVerticalHistoryIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleVerticalHistoryIconLightClassic,
    "regular": RectangleVerticalHistoryIconRegularClassic,
    "solid": RectangleVerticalHistoryIconSolidClassic,
    "thin": RectangleVerticalHistoryIconThinClassic,
  },
  "duotone": {
    "default": RectangleVerticalHistoryIconDefaultDuotone,
    "light": RectangleVerticalHistoryIconLightDuotone,
    "regular": RectangleVerticalHistoryIconRegularDuotone,
    "thin": RectangleVerticalHistoryIconThinDuotone,
  },
  "sharp": {
    "light": RectangleVerticalHistoryIconLightSharp,
    "regular": RectangleVerticalHistoryIconRegularSharp,
    "solid": RectangleVerticalHistoryIconSolidSharp,
    "thin": RectangleVerticalHistoryIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleVerticalHistoryIconLightSharpDuotone,
    "regular": RectangleVerticalHistoryIconRegularSharpDuotone,
    "solid": RectangleVerticalHistoryIconSolidSharpDuotone,
    "thin": RectangleVerticalHistoryIconThinSharpDuotone,
  },
};

export const RectangleVerticalHistoryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
