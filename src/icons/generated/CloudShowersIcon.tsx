import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudShowersIconLight as CloudShowersIconLightClassic, CloudShowersIconRegular as CloudShowersIconRegularClassic, CloudShowersIconSolid as CloudShowersIconSolidClassic, CloudShowersIconThin as CloudShowersIconThinClassic } from "../static/classic/c.js";
import { CloudShowersIconDefault as CloudShowersIconDefaultDuotone, CloudShowersIconLight as CloudShowersIconLightDuotone, CloudShowersIconRegular as CloudShowersIconRegularDuotone, CloudShowersIconThin as CloudShowersIconThinDuotone } from "../static/duotone/c.js";
import { CloudShowersIconLight as CloudShowersIconLightSharp, CloudShowersIconRegular as CloudShowersIconRegularSharp, CloudShowersIconSolid as CloudShowersIconSolidSharp, CloudShowersIconThin as CloudShowersIconThinSharp } from "../static/sharp/c.js";
import { CloudShowersIconLight as CloudShowersIconLightSharpDuotone, CloudShowersIconRegular as CloudShowersIconRegularSharpDuotone, CloudShowersIconSolid as CloudShowersIconSolidSharpDuotone, CloudShowersIconThin as CloudShowersIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloudShowersIconDuoSemibold as CloudShowersIconDuoSemiboldUtility, CloudShowersIconFillSemibold as CloudShowersIconFillSemiboldUtility, CloudShowersIconSemibold as CloudShowersIconSemiboldUtility } from "../static/utility/c.js";
import { CloudShowersIconSemibold as CloudShowersIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudShowersIconLightClassic,
    "regular": CloudShowersIconRegularClassic,
    "solid": CloudShowersIconSolidClassic,
    "thin": CloudShowersIconThinClassic,
  },
  "duotone": {
    "default": CloudShowersIconDefaultDuotone,
    "light": CloudShowersIconLightDuotone,
    "regular": CloudShowersIconRegularDuotone,
    "thin": CloudShowersIconThinDuotone,
  },
  "sharp": {
    "light": CloudShowersIconLightSharp,
    "regular": CloudShowersIconRegularSharp,
    "solid": CloudShowersIconSolidSharp,
    "thin": CloudShowersIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudShowersIconLightSharpDuotone,
    "regular": CloudShowersIconRegularSharpDuotone,
    "solid": CloudShowersIconSolidSharpDuotone,
    "thin": CloudShowersIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CloudShowersIconDuoSemiboldUtility,
    "fill-semibold": CloudShowersIconFillSemiboldUtility,
    "semibold": CloudShowersIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CloudShowersIconSemiboldWhiteboard,
  },
};

export const CloudShowersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
