import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudMoonIconLight as CloudMoonIconLightClassic, CloudMoonIconRegular as CloudMoonIconRegularClassic, CloudMoonIconSolid as CloudMoonIconSolidClassic, CloudMoonIconThin as CloudMoonIconThinClassic } from "../static/classic/c.js";
import { CloudMoonIconDefault as CloudMoonIconDefaultDuotone, CloudMoonIconLight as CloudMoonIconLightDuotone, CloudMoonIconRegular as CloudMoonIconRegularDuotone, CloudMoonIconThin as CloudMoonIconThinDuotone } from "../static/duotone/c.js";
import { CloudMoonIconLight as CloudMoonIconLightSharp, CloudMoonIconRegular as CloudMoonIconRegularSharp, CloudMoonIconSolid as CloudMoonIconSolidSharp, CloudMoonIconThin as CloudMoonIconThinSharp } from "../static/sharp/c.js";
import { CloudMoonIconLight as CloudMoonIconLightSharpDuotone, CloudMoonIconRegular as CloudMoonIconRegularSharpDuotone, CloudMoonIconSolid as CloudMoonIconSolidSharpDuotone, CloudMoonIconThin as CloudMoonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudMoonIconDuoSemibold as CloudMoonIconDuoSemiboldUtility, CloudMoonIconFillSemibold as CloudMoonIconFillSemiboldUtility, CloudMoonIconSemibold as CloudMoonIconSemiboldUtility } from "../static/utility/c.js";
import { CloudMoonIconSemibold as CloudMoonIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudMoonIconLightClassic,
    "regular": CloudMoonIconRegularClassic,
    "solid": CloudMoonIconSolidClassic,
    "thin": CloudMoonIconThinClassic,
  },
  "duotone": {
    "default": CloudMoonIconDefaultDuotone,
    "light": CloudMoonIconLightDuotone,
    "regular": CloudMoonIconRegularDuotone,
    "thin": CloudMoonIconThinDuotone,
  },
  "sharp": {
    "light": CloudMoonIconLightSharp,
    "regular": CloudMoonIconRegularSharp,
    "solid": CloudMoonIconSolidSharp,
    "thin": CloudMoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudMoonIconLightSharpDuotone,
    "regular": CloudMoonIconRegularSharpDuotone,
    "solid": CloudMoonIconSolidSharpDuotone,
    "thin": CloudMoonIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudMoonIconDuoSemiboldUtility,
    "fill-semibold": CloudMoonIconFillSemiboldUtility,
    "semibold": CloudMoonIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CloudMoonIconSemiboldWhiteboard,
  },
};

export const CloudMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
