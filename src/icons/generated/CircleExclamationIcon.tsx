import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleExclamationIconLight as CircleExclamationIconLightClassic, CircleExclamationIconRegular as CircleExclamationIconRegularClassic, CircleExclamationIconSolid as CircleExclamationIconSolidClassic, CircleExclamationIconThin as CircleExclamationIconThinClassic } from "../static/classic/c.js";
import { CircleExclamationIconDefault as CircleExclamationIconDefaultDuotone, CircleExclamationIconLight as CircleExclamationIconLightDuotone, CircleExclamationIconRegular as CircleExclamationIconRegularDuotone, CircleExclamationIconThin as CircleExclamationIconThinDuotone } from "../static/duotone/c.js";
import { CircleExclamationIconSolid as CircleExclamationIconSolidEtch } from "../static/etch/c.js";
import { CircleExclamationIconLight as CircleExclamationIconLightSharp, CircleExclamationIconRegular as CircleExclamationIconRegularSharp, CircleExclamationIconSolid as CircleExclamationIconSolidSharp, CircleExclamationIconThin as CircleExclamationIconThinSharp } from "../static/sharp/c.js";
import { CircleExclamationIconLight as CircleExclamationIconLightSharpDuotone, CircleExclamationIconRegular as CircleExclamationIconRegularSharpDuotone, CircleExclamationIconSolid as CircleExclamationIconSolidSharpDuotone, CircleExclamationIconThin as CircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CircleExclamationIconDuoSemibold as CircleExclamationIconDuoSemiboldUtility, CircleExclamationIconFillSemibold as CircleExclamationIconFillSemiboldUtility, CircleExclamationIconSemibold as CircleExclamationIconSemiboldUtility } from "../static/utility/c.js";
import { CircleExclamationIconSemibold as CircleExclamationIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleExclamationIconLightClassic,
    "regular": CircleExclamationIconRegularClassic,
    "solid": CircleExclamationIconSolidClassic,
    "thin": CircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": CircleExclamationIconDefaultDuotone,
    "light": CircleExclamationIconLightDuotone,
    "regular": CircleExclamationIconRegularDuotone,
    "thin": CircleExclamationIconThinDuotone,
  },
  "etch": {
    "solid": CircleExclamationIconSolidEtch,
  },
  "sharp": {
    "light": CircleExclamationIconLightSharp,
    "regular": CircleExclamationIconRegularSharp,
    "solid": CircleExclamationIconSolidSharp,
    "thin": CircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleExclamationIconLightSharpDuotone,
    "regular": CircleExclamationIconRegularSharpDuotone,
    "solid": CircleExclamationIconSolidSharpDuotone,
    "thin": CircleExclamationIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CircleExclamationIconDuoSemiboldUtility,
    "fill-semibold": CircleExclamationIconFillSemiboldUtility,
    "semibold": CircleExclamationIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CircleExclamationIconSemiboldWhiteboard,
  },
};

export const CircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
