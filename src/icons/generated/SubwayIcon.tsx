import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SubwayIconLight as SubwayIconLightClassic, SubwayIconRegular as SubwayIconRegularClassic, SubwayIconSolid as SubwayIconSolidClassic, SubwayIconThin as SubwayIconThinClassic } from "../static/classic/s.js";
import { SubwayIconDefault as SubwayIconDefaultDuotone, SubwayIconLight as SubwayIconLightDuotone, SubwayIconRegular as SubwayIconRegularDuotone, SubwayIconThin as SubwayIconThinDuotone } from "../static/duotone/s.js";
import { SubwayIconLight as SubwayIconLightSharp, SubwayIconRegular as SubwayIconRegularSharp, SubwayIconSolid as SubwayIconSolidSharp, SubwayIconThin as SubwayIconThinSharp } from "../static/sharp/s.js";
import { SubwayIconLight as SubwayIconLightSharpDuotone, SubwayIconRegular as SubwayIconRegularSharpDuotone, SubwayIconSolid as SubwayIconSolidSharpDuotone, SubwayIconThin as SubwayIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SubwayIconDuoSemibold as SubwayIconDuoSemiboldUtility, SubwayIconFillSemibold as SubwayIconFillSemiboldUtility, SubwayIconSemibold as SubwayIconSemiboldUtility } from "../static/utility/s.js";
import { SubwayIconSemibold as SubwayIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SubwayIconLightClassic,
    "regular": SubwayIconRegularClassic,
    "solid": SubwayIconSolidClassic,
    "thin": SubwayIconThinClassic,
  },
  "duotone": {
    "default": SubwayIconDefaultDuotone,
    "light": SubwayIconLightDuotone,
    "regular": SubwayIconRegularDuotone,
    "thin": SubwayIconThinDuotone,
  },
  "sharp": {
    "light": SubwayIconLightSharp,
    "regular": SubwayIconRegularSharp,
    "solid": SubwayIconSolidSharp,
    "thin": SubwayIconThinSharp,
  },
  "sharp-duotone": {
    "light": SubwayIconLightSharpDuotone,
    "regular": SubwayIconRegularSharpDuotone,
    "solid": SubwayIconSolidSharpDuotone,
    "thin": SubwayIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": SubwayIconDuoSemiboldUtility,
    "fill-semibold": SubwayIconFillSemiboldUtility,
    "semibold": SubwayIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": SubwayIconSemiboldWhiteboard,
  },
};

export const SubwayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
