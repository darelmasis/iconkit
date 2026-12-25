import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleHistoryCircleUserIconLight as RectangleHistoryCircleUserIconLightClassic, RectangleHistoryCircleUserIconRegular as RectangleHistoryCircleUserIconRegularClassic, RectangleHistoryCircleUserIconSolid as RectangleHistoryCircleUserIconSolidClassic, RectangleHistoryCircleUserIconThin as RectangleHistoryCircleUserIconThinClassic } from "../static/classic/r.js";
import { RectangleHistoryCircleUserIconDefault as RectangleHistoryCircleUserIconDefaultDuotone, RectangleHistoryCircleUserIconLight as RectangleHistoryCircleUserIconLightDuotone, RectangleHistoryCircleUserIconRegular as RectangleHistoryCircleUserIconRegularDuotone, RectangleHistoryCircleUserIconThin as RectangleHistoryCircleUserIconThinDuotone } from "../static/duotone/r.js";
import { RectangleHistoryCircleUserIconLight as RectangleHistoryCircleUserIconLightSharp, RectangleHistoryCircleUserIconRegular as RectangleHistoryCircleUserIconRegularSharp, RectangleHistoryCircleUserIconSolid as RectangleHistoryCircleUserIconSolidSharp, RectangleHistoryCircleUserIconThin as RectangleHistoryCircleUserIconThinSharp } from "../static/sharp/r.js";
import { RectangleHistoryCircleUserIconLight as RectangleHistoryCircleUserIconLightSharpDuotone, RectangleHistoryCircleUserIconRegular as RectangleHistoryCircleUserIconRegularSharpDuotone, RectangleHistoryCircleUserIconSolid as RectangleHistoryCircleUserIconSolidSharpDuotone, RectangleHistoryCircleUserIconThin as RectangleHistoryCircleUserIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleHistoryCircleUserIconLightClassic,
    "regular": RectangleHistoryCircleUserIconRegularClassic,
    "solid": RectangleHistoryCircleUserIconSolidClassic,
    "thin": RectangleHistoryCircleUserIconThinClassic,
  },
  "duotone": {
    "default": RectangleHistoryCircleUserIconDefaultDuotone,
    "light": RectangleHistoryCircleUserIconLightDuotone,
    "regular": RectangleHistoryCircleUserIconRegularDuotone,
    "thin": RectangleHistoryCircleUserIconThinDuotone,
  },
  "sharp": {
    "light": RectangleHistoryCircleUserIconLightSharp,
    "regular": RectangleHistoryCircleUserIconRegularSharp,
    "solid": RectangleHistoryCircleUserIconSolidSharp,
    "thin": RectangleHistoryCircleUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleHistoryCircleUserIconLightSharpDuotone,
    "regular": RectangleHistoryCircleUserIconRegularSharpDuotone,
    "solid": RectangleHistoryCircleUserIconSolidSharpDuotone,
    "thin": RectangleHistoryCircleUserIconThinSharpDuotone,
  },
};

export const RectangleHistoryCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
