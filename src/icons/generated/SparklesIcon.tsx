import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SparklesIconLight as SparklesIconLightClassic, SparklesIconRegular as SparklesIconRegularClassic, SparklesIconSolid as SparklesIconSolidClassic, SparklesIconThin as SparklesIconThinClassic } from "../static/classic/s.js";
import { SparklesIconDefault as SparklesIconDefaultDuotone, SparklesIconLight as SparklesIconLightDuotone, SparklesIconRegular as SparklesIconRegularDuotone, SparklesIconThin as SparklesIconThinDuotone } from "../static/duotone/s.js";
import { SparklesIconDuoRegular as SparklesIconDuoRegularJelly, SparklesIconFillRegular as SparklesIconFillRegularJelly, SparklesIconRegular as SparklesIconRegularJelly } from "../static/jelly/s.js";
import { SparklesIconLight as SparklesIconLightSharp, SparklesIconRegular as SparklesIconRegularSharp, SparklesIconSolid as SparklesIconSolidSharp, SparklesIconThin as SparklesIconThinSharp } from "../static/sharp/s.js";
import { SparklesIconLight as SparklesIconLightSharpDuotone, SparklesIconRegular as SparklesIconRegularSharpDuotone, SparklesIconSolid as SparklesIconSolidSharpDuotone, SparklesIconThin as SparklesIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SparklesIconDuoSemibold as SparklesIconDuoSemiboldUtility, SparklesIconFillSemibold as SparklesIconFillSemiboldUtility, SparklesIconSemibold as SparklesIconSemiboldUtility } from "../static/utility/s.js";
import { SparklesIconSemibold as SparklesIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SparklesIconLightClassic,
    "regular": SparklesIconRegularClassic,
    "solid": SparklesIconSolidClassic,
    "thin": SparklesIconThinClassic,
  },
  "duotone": {
    "default": SparklesIconDefaultDuotone,
    "light": SparklesIconLightDuotone,
    "regular": SparklesIconRegularDuotone,
    "thin": SparklesIconThinDuotone,
  },
  "jelly": {
    "duo-regular": SparklesIconDuoRegularJelly,
    "fill-regular": SparklesIconFillRegularJelly,
    "regular": SparklesIconRegularJelly,
  },
  "sharp": {
    "light": SparklesIconLightSharp,
    "regular": SparklesIconRegularSharp,
    "solid": SparklesIconSolidSharp,
    "thin": SparklesIconThinSharp,
  },
  "sharp-duotone": {
    "light": SparklesIconLightSharpDuotone,
    "regular": SparklesIconRegularSharpDuotone,
    "solid": SparklesIconSolidSharpDuotone,
    "thin": SparklesIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": SparklesIconDuoSemiboldUtility,
    "fill-semibold": SparklesIconFillSemiboldUtility,
    "semibold": SparklesIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": SparklesIconSemiboldWhiteboard,
  },
};

export const SparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
