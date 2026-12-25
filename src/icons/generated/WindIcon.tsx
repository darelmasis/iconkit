import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindIconLight as WindIconLightClassic, WindIconRegular as WindIconRegularClassic, WindIconSolid as WindIconSolidClassic, WindIconThin as WindIconThinClassic } from "../static/classic/w.js";
import { WindIconDefault as WindIconDefaultDuotone, WindIconLight as WindIconLightDuotone, WindIconRegular as WindIconRegularDuotone, WindIconThin as WindIconThinDuotone } from "../static/duotone/w.js";
import { WindIconLight as WindIconLightSharp, WindIconRegular as WindIconRegularSharp, WindIconSolid as WindIconSolidSharp, WindIconThin as WindIconThinSharp } from "../static/sharp/w.js";
import { WindIconLight as WindIconLightSharpDuotone, WindIconRegular as WindIconRegularSharpDuotone, WindIconSolid as WindIconSolidSharpDuotone, WindIconThin as WindIconThinSharpDuotone } from "../static/sharp-duotone/w.js";
import { WindIconDuoSemibold as WindIconDuoSemiboldUtility, WindIconFillSemibold as WindIconFillSemiboldUtility, WindIconSemibold as WindIconSemiboldUtility } from "../static/utility/w.js";
import { WindIconSemibold as WindIconSemiboldWhiteboard } from "../static/whiteboard/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindIconLightClassic,
    "regular": WindIconRegularClassic,
    "solid": WindIconSolidClassic,
    "thin": WindIconThinClassic,
  },
  "duotone": {
    "default": WindIconDefaultDuotone,
    "light": WindIconLightDuotone,
    "regular": WindIconRegularDuotone,
    "thin": WindIconThinDuotone,
  },
  "sharp": {
    "light": WindIconLightSharp,
    "regular": WindIconRegularSharp,
    "solid": WindIconSolidSharp,
    "thin": WindIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindIconLightSharpDuotone,
    "regular": WindIconRegularSharpDuotone,
    "solid": WindIconSolidSharpDuotone,
    "thin": WindIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": WindIconDuoSemiboldUtility,
    "fill-semibold": WindIconFillSemiboldUtility,
    "semibold": WindIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": WindIconSemiboldWhiteboard,
  },
};

export const WindIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
