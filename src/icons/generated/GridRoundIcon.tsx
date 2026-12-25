import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridRoundIconLight as GridRoundIconLightClassic, GridRoundIconRegular as GridRoundIconRegularClassic, GridRoundIconSolid as GridRoundIconSolidClassic, GridRoundIconThin as GridRoundIconThinClassic } from "../static/classic/g.js";
import { GridRoundIconDefault as GridRoundIconDefaultDuotone, GridRoundIconLight as GridRoundIconLightDuotone, GridRoundIconRegular as GridRoundIconRegularDuotone, GridRoundIconThin as GridRoundIconThinDuotone } from "../static/duotone/g.js";
import { GridRoundIconLight as GridRoundIconLightSharp, GridRoundIconRegular as GridRoundIconRegularSharp, GridRoundIconSolid as GridRoundIconSolidSharp, GridRoundIconThin as GridRoundIconThinSharp } from "../static/sharp/g.js";
import { GridRoundIconLight as GridRoundIconLightSharpDuotone, GridRoundIconRegular as GridRoundIconRegularSharpDuotone, GridRoundIconSolid as GridRoundIconSolidSharpDuotone, GridRoundIconThin as GridRoundIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GridRoundIconDuoSemibold as GridRoundIconDuoSemiboldUtility, GridRoundIconFillSemibold as GridRoundIconFillSemiboldUtility, GridRoundIconSemibold as GridRoundIconSemiboldUtility } from "../static/utility/g.js";
import { GridRoundIconSemibold as GridRoundIconSemiboldWhiteboard } from "../static/whiteboard/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridRoundIconLightClassic,
    "regular": GridRoundIconRegularClassic,
    "solid": GridRoundIconSolidClassic,
    "thin": GridRoundIconThinClassic,
  },
  "duotone": {
    "default": GridRoundIconDefaultDuotone,
    "light": GridRoundIconLightDuotone,
    "regular": GridRoundIconRegularDuotone,
    "thin": GridRoundIconThinDuotone,
  },
  "sharp": {
    "light": GridRoundIconLightSharp,
    "regular": GridRoundIconRegularSharp,
    "solid": GridRoundIconSolidSharp,
    "thin": GridRoundIconThinSharp,
  },
  "sharp-duotone": {
    "light": GridRoundIconLightSharpDuotone,
    "regular": GridRoundIconRegularSharpDuotone,
    "solid": GridRoundIconSolidSharpDuotone,
    "thin": GridRoundIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": GridRoundIconDuoSemiboldUtility,
    "fill-semibold": GridRoundIconFillSemiboldUtility,
    "semibold": GridRoundIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": GridRoundIconSemiboldWhiteboard,
  },
};

export const GridRoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
