import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleHistoryIconLight as RectangleHistoryIconLightClassic, RectangleHistoryIconRegular as RectangleHistoryIconRegularClassic, RectangleHistoryIconSolid as RectangleHistoryIconSolidClassic, RectangleHistoryIconThin as RectangleHistoryIconThinClassic } from "../static/classic/r.js";
import { RectangleHistoryIconDefault as RectangleHistoryIconDefaultDuotone, RectangleHistoryIconLight as RectangleHistoryIconLightDuotone, RectangleHistoryIconRegular as RectangleHistoryIconRegularDuotone, RectangleHistoryIconThin as RectangleHistoryIconThinDuotone } from "../static/duotone/r.js";
import { RectangleHistoryIconLight as RectangleHistoryIconLightSharp, RectangleHistoryIconRegular as RectangleHistoryIconRegularSharp, RectangleHistoryIconSolid as RectangleHistoryIconSolidSharp, RectangleHistoryIconThin as RectangleHistoryIconThinSharp } from "../static/sharp/r.js";
import { RectangleHistoryIconLight as RectangleHistoryIconLightSharpDuotone, RectangleHistoryIconRegular as RectangleHistoryIconRegularSharpDuotone, RectangleHistoryIconSolid as RectangleHistoryIconSolidSharpDuotone, RectangleHistoryIconThin as RectangleHistoryIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleHistoryIconLightClassic,
    "regular": RectangleHistoryIconRegularClassic,
    "solid": RectangleHistoryIconSolidClassic,
    "thin": RectangleHistoryIconThinClassic,
  },
  "duotone": {
    "default": RectangleHistoryIconDefaultDuotone,
    "light": RectangleHistoryIconLightDuotone,
    "regular": RectangleHistoryIconRegularDuotone,
    "thin": RectangleHistoryIconThinDuotone,
  },
  "sharp": {
    "light": RectangleHistoryIconLightSharp,
    "regular": RectangleHistoryIconRegularSharp,
    "solid": RectangleHistoryIconSolidSharp,
    "thin": RectangleHistoryIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleHistoryIconLightSharpDuotone,
    "regular": RectangleHistoryIconRegularSharpDuotone,
    "solid": RectangleHistoryIconSolidSharpDuotone,
    "thin": RectangleHistoryIconThinSharpDuotone,
  },
};

export const RectangleHistoryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
