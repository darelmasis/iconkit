import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleCodeIconLight as RectangleCodeIconLightClassic, RectangleCodeIconRegular as RectangleCodeIconRegularClassic, RectangleCodeIconSolid as RectangleCodeIconSolidClassic, RectangleCodeIconThin as RectangleCodeIconThinClassic } from "../static/classic/r.js";
import { RectangleCodeIconDefault as RectangleCodeIconDefaultDuotone, RectangleCodeIconLight as RectangleCodeIconLightDuotone, RectangleCodeIconRegular as RectangleCodeIconRegularDuotone, RectangleCodeIconThin as RectangleCodeIconThinDuotone } from "../static/duotone/r.js";
import { RectangleCodeIconLight as RectangleCodeIconLightSharp, RectangleCodeIconRegular as RectangleCodeIconRegularSharp, RectangleCodeIconSolid as RectangleCodeIconSolidSharp, RectangleCodeIconThin as RectangleCodeIconThinSharp } from "../static/sharp/r.js";
import { RectangleCodeIconLight as RectangleCodeIconLightSharpDuotone, RectangleCodeIconRegular as RectangleCodeIconRegularSharpDuotone, RectangleCodeIconSolid as RectangleCodeIconSolidSharpDuotone, RectangleCodeIconThin as RectangleCodeIconThinSharpDuotone } from "../static/sharp-duotone/r.js";
import { RectangleCodeIconDuoSemibold as RectangleCodeIconDuoSemiboldUtility, RectangleCodeIconFillSemibold as RectangleCodeIconFillSemiboldUtility, RectangleCodeIconSemibold as RectangleCodeIconSemiboldUtility } from "../static/utility/r.js";
import { RectangleCodeIconSemibold as RectangleCodeIconSemiboldWhiteboard } from "../static/whiteboard/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleCodeIconLightClassic,
    "regular": RectangleCodeIconRegularClassic,
    "solid": RectangleCodeIconSolidClassic,
    "thin": RectangleCodeIconThinClassic,
  },
  "duotone": {
    "default": RectangleCodeIconDefaultDuotone,
    "light": RectangleCodeIconLightDuotone,
    "regular": RectangleCodeIconRegularDuotone,
    "thin": RectangleCodeIconThinDuotone,
  },
  "sharp": {
    "light": RectangleCodeIconLightSharp,
    "regular": RectangleCodeIconRegularSharp,
    "solid": RectangleCodeIconSolidSharp,
    "thin": RectangleCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleCodeIconLightSharpDuotone,
    "regular": RectangleCodeIconRegularSharpDuotone,
    "solid": RectangleCodeIconSolidSharpDuotone,
    "thin": RectangleCodeIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": RectangleCodeIconDuoSemiboldUtility,
    "fill-semibold": RectangleCodeIconFillSemiboldUtility,
    "semibold": RectangleCodeIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": RectangleCodeIconSemiboldWhiteboard,
  },
};

export const RectangleCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
