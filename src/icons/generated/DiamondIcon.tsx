import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiamondIconLight as DiamondIconLightClassic, DiamondIconRegular as DiamondIconRegularClassic, DiamondIconSolid as DiamondIconSolidClassic, DiamondIconThin as DiamondIconThinClassic } from "../static/classic/d.js";
import { DiamondIconLight as DiamondIconLightDuotone, DiamondIconRegular as DiamondIconRegularDuotone, DiamondIconThin as DiamondIconThinDuotone } from "../static/duotone/d.js";
import { DiamondIconLight as DiamondIconLightSharp, DiamondIconRegular as DiamondIconRegularSharp, DiamondIconSolid as DiamondIconSolidSharp, DiamondIconThin as DiamondIconThinSharp } from "../static/sharp/d.js";
import { DiamondIconLight as DiamondIconLightSharpDuotone, DiamondIconRegular as DiamondIconRegularSharpDuotone, DiamondIconThin as DiamondIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DiamondIconDuoSemibold as DiamondIconDuoSemiboldUtility, DiamondIconFillSemibold as DiamondIconFillSemiboldUtility, DiamondIconSemibold as DiamondIconSemiboldUtility } from "../static/utility/d.js";
import { DiamondIconSemibold as DiamondIconSemiboldWhiteboard } from "../static/whiteboard/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiamondIconLightClassic,
    "regular": DiamondIconRegularClassic,
    "solid": DiamondIconSolidClassic,
    "thin": DiamondIconThinClassic,
  },
  "duotone": {
    "light": DiamondIconLightDuotone,
    "regular": DiamondIconRegularDuotone,
    "thin": DiamondIconThinDuotone,
  },
  "sharp": {
    "light": DiamondIconLightSharp,
    "regular": DiamondIconRegularSharp,
    "solid": DiamondIconSolidSharp,
    "thin": DiamondIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiamondIconLightSharpDuotone,
    "regular": DiamondIconRegularSharpDuotone,
    "thin": DiamondIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": DiamondIconDuoSemiboldUtility,
    "fill-semibold": DiamondIconFillSemiboldUtility,
    "semibold": DiamondIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": DiamondIconSemiboldWhiteboard,
  },
};

export const DiamondIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
