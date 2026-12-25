import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartHalfIconLight as HeartHalfIconLightClassic, HeartHalfIconRegular as HeartHalfIconRegularClassic, HeartHalfIconSolid as HeartHalfIconSolidClassic, HeartHalfIconThin as HeartHalfIconThinClassic } from "../static/classic/h.js";
import { HeartHalfIconDefault as HeartHalfIconDefaultDuotone, HeartHalfIconLight as HeartHalfIconLightDuotone, HeartHalfIconRegular as HeartHalfIconRegularDuotone, HeartHalfIconThin as HeartHalfIconThinDuotone } from "../static/duotone/h.js";
import { HeartHalfIconDuoRegular as HeartHalfIconDuoRegularJelly, HeartHalfIconFillRegular as HeartHalfIconFillRegularJelly, HeartHalfIconRegular as HeartHalfIconRegularJelly } from "../static/jelly/h.js";
import { HeartHalfIconDuoSolid as HeartHalfIconDuoSolidNotdog, HeartHalfIconSolid as HeartHalfIconSolidNotdog } from "../static/notdog/h.js";
import { HeartHalfIconRegular as HeartHalfIconRegularPixel } from "../static/pixel/h.js";
import { HeartHalfIconLight as HeartHalfIconLightSharp, HeartHalfIconRegular as HeartHalfIconRegularSharp, HeartHalfIconSolid as HeartHalfIconSolidSharp, HeartHalfIconThin as HeartHalfIconThinSharp } from "../static/sharp/h.js";
import { HeartHalfIconLight as HeartHalfIconLightSharpDuotone, HeartHalfIconRegular as HeartHalfIconRegularSharpDuotone, HeartHalfIconSolid as HeartHalfIconSolidSharpDuotone, HeartHalfIconThin as HeartHalfIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HeartHalfIconDuoSemibold as HeartHalfIconDuoSemiboldUtility, HeartHalfIconFillSemibold as HeartHalfIconFillSemiboldUtility, HeartHalfIconSemibold as HeartHalfIconSemiboldUtility } from "../static/utility/h.js";
import { HeartHalfIconSemibold as HeartHalfIconSemiboldWhiteboard } from "../static/whiteboard/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartHalfIconLightClassic,
    "regular": HeartHalfIconRegularClassic,
    "solid": HeartHalfIconSolidClassic,
    "thin": HeartHalfIconThinClassic,
  },
  "duotone": {
    "default": HeartHalfIconDefaultDuotone,
    "light": HeartHalfIconLightDuotone,
    "regular": HeartHalfIconRegularDuotone,
    "thin": HeartHalfIconThinDuotone,
  },
  "jelly": {
    "duo-regular": HeartHalfIconDuoRegularJelly,
    "fill-regular": HeartHalfIconFillRegularJelly,
    "regular": HeartHalfIconRegularJelly,
  },
  "notdog": {
    "duo-solid": HeartHalfIconDuoSolidNotdog,
    "solid": HeartHalfIconSolidNotdog,
  },
  "pixel": {
    "regular": HeartHalfIconRegularPixel,
  },
  "sharp": {
    "light": HeartHalfIconLightSharp,
    "regular": HeartHalfIconRegularSharp,
    "solid": HeartHalfIconSolidSharp,
    "thin": HeartHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartHalfIconLightSharpDuotone,
    "regular": HeartHalfIconRegularSharpDuotone,
    "solid": HeartHalfIconSolidSharpDuotone,
    "thin": HeartHalfIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": HeartHalfIconDuoSemiboldUtility,
    "fill-semibold": HeartHalfIconFillSemiboldUtility,
    "semibold": HeartHalfIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": HeartHalfIconSemiboldWhiteboard,
  },
};

export const HeartHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
