import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudSnowIconLight as CloudSnowIconLightClassic, CloudSnowIconRegular as CloudSnowIconRegularClassic, CloudSnowIconSolid as CloudSnowIconSolidClassic, CloudSnowIconThin as CloudSnowIconThinClassic } from "../static/classic/c.js";
import { CloudSnowIconDefault as CloudSnowIconDefaultDuotone, CloudSnowIconLight as CloudSnowIconLightDuotone, CloudSnowIconRegular as CloudSnowIconRegularDuotone, CloudSnowIconThin as CloudSnowIconThinDuotone } from "../static/duotone/c.js";
import { CloudSnowIconLight as CloudSnowIconLightSharp, CloudSnowIconRegular as CloudSnowIconRegularSharp, CloudSnowIconSolid as CloudSnowIconSolidSharp, CloudSnowIconThin as CloudSnowIconThinSharp } from "../static/sharp/c.js";
import { CloudSnowIconLight as CloudSnowIconLightSharpDuotone, CloudSnowIconRegular as CloudSnowIconRegularSharpDuotone, CloudSnowIconSolid as CloudSnowIconSolidSharpDuotone, CloudSnowIconThin as CloudSnowIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudSnowIconDuoSemibold as CloudSnowIconDuoSemiboldUtility, CloudSnowIconFillSemibold as CloudSnowIconFillSemiboldUtility, CloudSnowIconSemibold as CloudSnowIconSemiboldUtility } from "../static/utility/c.js";
import { CloudSnowIconSemibold as CloudSnowIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudSnowIconLightClassic,
    "regular": CloudSnowIconRegularClassic,
    "solid": CloudSnowIconSolidClassic,
    "thin": CloudSnowIconThinClassic,
  },
  "duotone": {
    "default": CloudSnowIconDefaultDuotone,
    "light": CloudSnowIconLightDuotone,
    "regular": CloudSnowIconRegularDuotone,
    "thin": CloudSnowIconThinDuotone,
  },
  "sharp": {
    "light": CloudSnowIconLightSharp,
    "regular": CloudSnowIconRegularSharp,
    "solid": CloudSnowIconSolidSharp,
    "thin": CloudSnowIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudSnowIconLightSharpDuotone,
    "regular": CloudSnowIconRegularSharpDuotone,
    "solid": CloudSnowIconSolidSharpDuotone,
    "thin": CloudSnowIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudSnowIconDuoSemiboldUtility,
    "fill-semibold": CloudSnowIconFillSemiboldUtility,
    "semibold": CloudSnowIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CloudSnowIconSemiboldWhiteboard,
  },
};

export const CloudSnowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
