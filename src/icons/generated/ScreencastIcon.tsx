import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScreencastIconLight as ScreencastIconLightClassic, ScreencastIconRegular as ScreencastIconRegularClassic, ScreencastIconSolid as ScreencastIconSolidClassic, ScreencastIconThin as ScreencastIconThinClassic } from "../static/classic/s.js";
import { ScreencastIconDefault as ScreencastIconDefaultDuotone, ScreencastIconLight as ScreencastIconLightDuotone, ScreencastIconRegular as ScreencastIconRegularDuotone, ScreencastIconThin as ScreencastIconThinDuotone } from "../static/duotone/s.js";
import { ScreencastIconLight as ScreencastIconLightSharp, ScreencastIconRegular as ScreencastIconRegularSharp, ScreencastIconSolid as ScreencastIconSolidSharp, ScreencastIconThin as ScreencastIconThinSharp } from "../static/sharp/s.js";
import { ScreencastIconLight as ScreencastIconLightSharpDuotone, ScreencastIconRegular as ScreencastIconRegularSharpDuotone, ScreencastIconSolid as ScreencastIconSolidSharpDuotone, ScreencastIconThin as ScreencastIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ScreencastIconDuoSemibold as ScreencastIconDuoSemiboldUtility, ScreencastIconFillSemibold as ScreencastIconFillSemiboldUtility, ScreencastIconSemibold as ScreencastIconSemiboldUtility } from "../static/utility/s.js";
import { ScreencastIconSemibold as ScreencastIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScreencastIconLightClassic,
    "regular": ScreencastIconRegularClassic,
    "solid": ScreencastIconSolidClassic,
    "thin": ScreencastIconThinClassic,
  },
  "duotone": {
    "default": ScreencastIconDefaultDuotone,
    "light": ScreencastIconLightDuotone,
    "regular": ScreencastIconRegularDuotone,
    "thin": ScreencastIconThinDuotone,
  },
  "sharp": {
    "light": ScreencastIconLightSharp,
    "regular": ScreencastIconRegularSharp,
    "solid": ScreencastIconSolidSharp,
    "thin": ScreencastIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScreencastIconLightSharpDuotone,
    "regular": ScreencastIconRegularSharpDuotone,
    "solid": ScreencastIconSolidSharpDuotone,
    "thin": ScreencastIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ScreencastIconDuoSemiboldUtility,
    "fill-semibold": ScreencastIconFillSemiboldUtility,
    "semibold": ScreencastIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ScreencastIconSemiboldWhiteboard,
  },
};

export const ScreencastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
