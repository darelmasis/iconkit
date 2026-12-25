import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CheckCircleIconLight as CheckCircleIconLightClassic, CheckCircleIconRegular as CheckCircleIconRegularClassic, CheckCircleIconSolid as CheckCircleIconSolidClassic, CheckCircleIconThin as CheckCircleIconThinClassic } from "../static/classic/c.js";
import { CheckCircleIconDefault as CheckCircleIconDefaultDuotone, CheckCircleIconLight as CheckCircleIconLightDuotone, CheckCircleIconRegular as CheckCircleIconRegularDuotone, CheckCircleIconThin as CheckCircleIconThinDuotone } from "../static/duotone/c.js";
import { CheckCircleIconDuoRegular as CheckCircleIconDuoRegularJelly, CheckCircleIconFillRegular as CheckCircleIconFillRegularJelly, CheckCircleIconRegular as CheckCircleIconRegularJelly } from "../static/jelly/c.js";
import { CheckCircleIconRegular as CheckCircleIconRegularPixel } from "../static/pixel/c.js";
import { CheckCircleIconLight as CheckCircleIconLightSharp, CheckCircleIconRegular as CheckCircleIconRegularSharp, CheckCircleIconSolid as CheckCircleIconSolidSharp, CheckCircleIconThin as CheckCircleIconThinSharp } from "../static/sharp/c.js";
import { CheckCircleIconLight as CheckCircleIconLightSharpDuotone, CheckCircleIconRegular as CheckCircleIconRegularSharpDuotone, CheckCircleIconSolid as CheckCircleIconSolidSharpDuotone, CheckCircleIconThin as CheckCircleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CheckCircleIconDuoSemibold as CheckCircleIconDuoSemiboldUtility, CheckCircleIconFillSemibold as CheckCircleIconFillSemiboldUtility, CheckCircleIconSemibold as CheckCircleIconSemiboldUtility } from "../static/utility/c.js";
import { CheckCircleIconSemibold as CheckCircleIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CheckCircleIconLightClassic,
    "regular": CheckCircleIconRegularClassic,
    "solid": CheckCircleIconSolidClassic,
    "thin": CheckCircleIconThinClassic,
  },
  "duotone": {
    "default": CheckCircleIconDefaultDuotone,
    "light": CheckCircleIconLightDuotone,
    "regular": CheckCircleIconRegularDuotone,
    "thin": CheckCircleIconThinDuotone,
  },
  "jelly": {
    "duo-regular": CheckCircleIconDuoRegularJelly,
    "fill-regular": CheckCircleIconFillRegularJelly,
    "regular": CheckCircleIconRegularJelly,
  },
  "pixel": {
    "regular": CheckCircleIconRegularPixel,
  },
  "sharp": {
    "light": CheckCircleIconLightSharp,
    "regular": CheckCircleIconRegularSharp,
    "solid": CheckCircleIconSolidSharp,
    "thin": CheckCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CheckCircleIconLightSharpDuotone,
    "regular": CheckCircleIconRegularSharpDuotone,
    "solid": CheckCircleIconSolidSharpDuotone,
    "thin": CheckCircleIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CheckCircleIconDuoSemiboldUtility,
    "fill-semibold": CheckCircleIconFillSemiboldUtility,
    "semibold": CheckCircleIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CheckCircleIconSemiboldWhiteboard,
  },
};

export const CheckCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
