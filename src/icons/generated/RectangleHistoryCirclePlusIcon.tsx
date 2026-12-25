import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleHistoryCirclePlusIconLight as RectangleHistoryCirclePlusIconLightClassic, RectangleHistoryCirclePlusIconRegular as RectangleHistoryCirclePlusIconRegularClassic, RectangleHistoryCirclePlusIconSolid as RectangleHistoryCirclePlusIconSolidClassic, RectangleHistoryCirclePlusIconThin as RectangleHistoryCirclePlusIconThinClassic } from "../static/classic/r.js";
import { RectangleHistoryCirclePlusIconDefault as RectangleHistoryCirclePlusIconDefaultDuotone, RectangleHistoryCirclePlusIconLight as RectangleHistoryCirclePlusIconLightDuotone, RectangleHistoryCirclePlusIconRegular as RectangleHistoryCirclePlusIconRegularDuotone, RectangleHistoryCirclePlusIconThin as RectangleHistoryCirclePlusIconThinDuotone } from "../static/duotone/r.js";
import { RectangleHistoryCirclePlusIconLight as RectangleHistoryCirclePlusIconLightSharp, RectangleHistoryCirclePlusIconRegular as RectangleHistoryCirclePlusIconRegularSharp, RectangleHistoryCirclePlusIconSolid as RectangleHistoryCirclePlusIconSolidSharp, RectangleHistoryCirclePlusIconThin as RectangleHistoryCirclePlusIconThinSharp } from "../static/sharp/r.js";
import { RectangleHistoryCirclePlusIconLight as RectangleHistoryCirclePlusIconLightSharpDuotone, RectangleHistoryCirclePlusIconRegular as RectangleHistoryCirclePlusIconRegularSharpDuotone, RectangleHistoryCirclePlusIconSolid as RectangleHistoryCirclePlusIconSolidSharpDuotone, RectangleHistoryCirclePlusIconThin as RectangleHistoryCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleHistoryCirclePlusIconLightClassic,
    "regular": RectangleHistoryCirclePlusIconRegularClassic,
    "solid": RectangleHistoryCirclePlusIconSolidClassic,
    "thin": RectangleHistoryCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": RectangleHistoryCirclePlusIconDefaultDuotone,
    "light": RectangleHistoryCirclePlusIconLightDuotone,
    "regular": RectangleHistoryCirclePlusIconRegularDuotone,
    "thin": RectangleHistoryCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": RectangleHistoryCirclePlusIconLightSharp,
    "regular": RectangleHistoryCirclePlusIconRegularSharp,
    "solid": RectangleHistoryCirclePlusIconSolidSharp,
    "thin": RectangleHistoryCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleHistoryCirclePlusIconLightSharpDuotone,
    "regular": RectangleHistoryCirclePlusIconRegularSharpDuotone,
    "solid": RectangleHistoryCirclePlusIconSolidSharpDuotone,
    "thin": RectangleHistoryCirclePlusIconThinSharpDuotone,
  },
};

export const RectangleHistoryCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
