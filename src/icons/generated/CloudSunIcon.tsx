import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudSunIconLight as CloudSunIconLightClassic, CloudSunIconRegular as CloudSunIconRegularClassic, CloudSunIconSolid as CloudSunIconSolidClassic, CloudSunIconThin as CloudSunIconThinClassic } from "../static/classic/c.js";
import { CloudSunIconDefault as CloudSunIconDefaultDuotone, CloudSunIconLight as CloudSunIconLightDuotone, CloudSunIconRegular as CloudSunIconRegularDuotone, CloudSunIconThin as CloudSunIconThinDuotone } from "../static/duotone/c.js";
import { CloudSunIconLight as CloudSunIconLightSharp, CloudSunIconRegular as CloudSunIconRegularSharp, CloudSunIconSolid as CloudSunIconSolidSharp, CloudSunIconThin as CloudSunIconThinSharp } from "../static/sharp/c.js";
import { CloudSunIconLight as CloudSunIconLightSharpDuotone, CloudSunIconRegular as CloudSunIconRegularSharpDuotone, CloudSunIconSolid as CloudSunIconSolidSharpDuotone, CloudSunIconThin as CloudSunIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudSunIconDuoSemibold as CloudSunIconDuoSemiboldUtility, CloudSunIconFillSemibold as CloudSunIconFillSemiboldUtility, CloudSunIconSemibold as CloudSunIconSemiboldUtility } from "../static/utility/c.js";
import { CloudSunIconSemibold as CloudSunIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudSunIconLightClassic,
    "regular": CloudSunIconRegularClassic,
    "solid": CloudSunIconSolidClassic,
    "thin": CloudSunIconThinClassic,
  },
  "duotone": {
    "default": CloudSunIconDefaultDuotone,
    "light": CloudSunIconLightDuotone,
    "regular": CloudSunIconRegularDuotone,
    "thin": CloudSunIconThinDuotone,
  },
  "sharp": {
    "light": CloudSunIconLightSharp,
    "regular": CloudSunIconRegularSharp,
    "solid": CloudSunIconSolidSharp,
    "thin": CloudSunIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudSunIconLightSharpDuotone,
    "regular": CloudSunIconRegularSharpDuotone,
    "solid": CloudSunIconSolidSharpDuotone,
    "thin": CloudSunIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudSunIconDuoSemiboldUtility,
    "fill-semibold": CloudSunIconFillSemiboldUtility,
    "semibold": CloudSunIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CloudSunIconSemiboldWhiteboard,
  },
};

export const CloudSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
