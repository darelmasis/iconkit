import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePlusIconLight as CirclePlusIconLightClassic, CirclePlusIconRegular as CirclePlusIconRegularClassic, CirclePlusIconSolid as CirclePlusIconSolidClassic, CirclePlusIconThin as CirclePlusIconThinClassic } from "../static/classic/c.js";
import { CirclePlusIconDefault as CirclePlusIconDefaultDuotone, CirclePlusIconLight as CirclePlusIconLightDuotone, CirclePlusIconRegular as CirclePlusIconRegularDuotone, CirclePlusIconThin as CirclePlusIconThinDuotone } from "../static/duotone/c.js";
import { CirclePlusIconDuoRegular as CirclePlusIconDuoRegularJelly, CirclePlusIconFillRegular as CirclePlusIconFillRegularJelly, CirclePlusIconRegular as CirclePlusIconRegularJelly } from "../static/jelly/c.js";
import { CirclePlusIconLight as CirclePlusIconLightSharp, CirclePlusIconRegular as CirclePlusIconRegularSharp, CirclePlusIconSolid as CirclePlusIconSolidSharp, CirclePlusIconThin as CirclePlusIconThinSharp } from "../static/sharp/c.js";
import { CirclePlusIconLight as CirclePlusIconLightSharpDuotone, CirclePlusIconRegular as CirclePlusIconRegularSharpDuotone, CirclePlusIconSolid as CirclePlusIconSolidSharpDuotone, CirclePlusIconThin as CirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CirclePlusIconDuoSemibold as CirclePlusIconDuoSemiboldUtility, CirclePlusIconFillSemibold as CirclePlusIconFillSemiboldUtility, CirclePlusIconSemibold as CirclePlusIconSemiboldUtility } from "../static/utility/c.js";
import { CirclePlusIconSemibold as CirclePlusIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePlusIconLightClassic,
    "regular": CirclePlusIconRegularClassic,
    "solid": CirclePlusIconSolidClassic,
    "thin": CirclePlusIconThinClassic,
  },
  "duotone": {
    "default": CirclePlusIconDefaultDuotone,
    "light": CirclePlusIconLightDuotone,
    "regular": CirclePlusIconRegularDuotone,
    "thin": CirclePlusIconThinDuotone,
  },
  "jelly": {
    "duo-regular": CirclePlusIconDuoRegularJelly,
    "fill-regular": CirclePlusIconFillRegularJelly,
    "regular": CirclePlusIconRegularJelly,
  },
  "sharp": {
    "light": CirclePlusIconLightSharp,
    "regular": CirclePlusIconRegularSharp,
    "solid": CirclePlusIconSolidSharp,
    "thin": CirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePlusIconLightSharpDuotone,
    "regular": CirclePlusIconRegularSharpDuotone,
    "solid": CirclePlusIconSolidSharpDuotone,
    "thin": CirclePlusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CirclePlusIconDuoSemiboldUtility,
    "fill-semibold": CirclePlusIconFillSemiboldUtility,
    "semibold": CirclePlusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CirclePlusIconSemiboldWhiteboard,
  },
};

export const CirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
