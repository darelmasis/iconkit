import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonStarIconLight as MoonStarIconLightClassic, MoonStarIconRegular as MoonStarIconRegularClassic, MoonStarIconSolid as MoonStarIconSolidClassic, MoonStarIconThin as MoonStarIconThinClassic } from "../static/classic/m.js";
import { MoonStarIconDefault as MoonStarIconDefaultDuotone, MoonStarIconLight as MoonStarIconLightDuotone, MoonStarIconRegular as MoonStarIconRegularDuotone, MoonStarIconThin as MoonStarIconThinDuotone } from "../static/duotone/m.js";
import { MoonStarIconLight as MoonStarIconLightSharp, MoonStarIconRegular as MoonStarIconRegularSharp, MoonStarIconSolid as MoonStarIconSolidSharp, MoonStarIconThin as MoonStarIconThinSharp } from "../static/sharp/m.js";
import { MoonStarIconLight as MoonStarIconLightSharpDuotone, MoonStarIconRegular as MoonStarIconRegularSharpDuotone, MoonStarIconSolid as MoonStarIconSolidSharpDuotone, MoonStarIconThin as MoonStarIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MoonStarIconDuoSemibold as MoonStarIconDuoSemiboldUtility, MoonStarIconFillSemibold as MoonStarIconFillSemiboldUtility, MoonStarIconSemibold as MoonStarIconSemiboldUtility } from "../static/utility/m.js";
import { MoonStarIconSemibold as MoonStarIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonStarIconLightClassic,
    "regular": MoonStarIconRegularClassic,
    "solid": MoonStarIconSolidClassic,
    "thin": MoonStarIconThinClassic,
  },
  "duotone": {
    "default": MoonStarIconDefaultDuotone,
    "light": MoonStarIconLightDuotone,
    "regular": MoonStarIconRegularDuotone,
    "thin": MoonStarIconThinDuotone,
  },
  "sharp": {
    "light": MoonStarIconLightSharp,
    "regular": MoonStarIconRegularSharp,
    "solid": MoonStarIconSolidSharp,
    "thin": MoonStarIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonStarIconLightSharpDuotone,
    "regular": MoonStarIconRegularSharpDuotone,
    "solid": MoonStarIconSolidSharpDuotone,
    "thin": MoonStarIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": MoonStarIconDuoSemiboldUtility,
    "fill-semibold": MoonStarIconFillSemiboldUtility,
    "semibold": MoonStarIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": MoonStarIconSemiboldWhiteboard,
  },
};

export const MoonStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
