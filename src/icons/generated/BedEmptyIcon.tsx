import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BedEmptyIconLight as BedEmptyIconLightClassic, BedEmptyIconRegular as BedEmptyIconRegularClassic, BedEmptyIconSolid as BedEmptyIconSolidClassic, BedEmptyIconThin as BedEmptyIconThinClassic } from "../static/classic/b.js";
import { BedEmptyIconDefault as BedEmptyIconDefaultDuotone, BedEmptyIconLight as BedEmptyIconLightDuotone, BedEmptyIconRegular as BedEmptyIconRegularDuotone, BedEmptyIconThin as BedEmptyIconThinDuotone } from "../static/duotone/b.js";
import { BedEmptyIconLight as BedEmptyIconLightSharp, BedEmptyIconRegular as BedEmptyIconRegularSharp, BedEmptyIconSolid as BedEmptyIconSolidSharp, BedEmptyIconThin as BedEmptyIconThinSharp } from "../static/sharp/b.js";
import { BedEmptyIconLight as BedEmptyIconLightSharpDuotone, BedEmptyIconRegular as BedEmptyIconRegularSharpDuotone, BedEmptyIconSolid as BedEmptyIconSolidSharpDuotone, BedEmptyIconThin as BedEmptyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BedEmptyIconDuoSemibold as BedEmptyIconDuoSemiboldUtility, BedEmptyIconFillSemibold as BedEmptyIconFillSemiboldUtility, BedEmptyIconSemibold as BedEmptyIconSemiboldUtility } from "../static/utility/b.js";
import { BedEmptyIconSemibold as BedEmptyIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BedEmptyIconLightClassic,
    "regular": BedEmptyIconRegularClassic,
    "solid": BedEmptyIconSolidClassic,
    "thin": BedEmptyIconThinClassic,
  },
  "duotone": {
    "default": BedEmptyIconDefaultDuotone,
    "light": BedEmptyIconLightDuotone,
    "regular": BedEmptyIconRegularDuotone,
    "thin": BedEmptyIconThinDuotone,
  },
  "sharp": {
    "light": BedEmptyIconLightSharp,
    "regular": BedEmptyIconRegularSharp,
    "solid": BedEmptyIconSolidSharp,
    "thin": BedEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BedEmptyIconLightSharpDuotone,
    "regular": BedEmptyIconRegularSharpDuotone,
    "solid": BedEmptyIconSolidSharpDuotone,
    "thin": BedEmptyIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": BedEmptyIconDuoSemiboldUtility,
    "fill-semibold": BedEmptyIconFillSemiboldUtility,
    "semibold": BedEmptyIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": BedEmptyIconSemiboldWhiteboard,
  },
};

export const BedEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
