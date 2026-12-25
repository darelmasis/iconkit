import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenLineIconLight as PenLineIconLightClassic, PenLineIconRegular as PenLineIconRegularClassic, PenLineIconSolid as PenLineIconSolidClassic, PenLineIconThin as PenLineIconThinClassic } from "../static/classic/p.js";
import { PenLineIconDefault as PenLineIconDefaultDuotone, PenLineIconLight as PenLineIconLightDuotone, PenLineIconRegular as PenLineIconRegularDuotone, PenLineIconThin as PenLineIconThinDuotone } from "../static/duotone/p.js";
import { PenLineIconLight as PenLineIconLightSharp, PenLineIconRegular as PenLineIconRegularSharp, PenLineIconSolid as PenLineIconSolidSharp, PenLineIconThin as PenLineIconThinSharp } from "../static/sharp/p.js";
import { PenLineIconLight as PenLineIconLightSharpDuotone, PenLineIconRegular as PenLineIconRegularSharpDuotone, PenLineIconSolid as PenLineIconSolidSharpDuotone, PenLineIconThin as PenLineIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PenLineIconDuoSemibold as PenLineIconDuoSemiboldUtility, PenLineIconFillSemibold as PenLineIconFillSemiboldUtility, PenLineIconSemibold as PenLineIconSemiboldUtility } from "../static/utility/p.js";
import { PenLineIconSemibold as PenLineIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenLineIconLightClassic,
    "regular": PenLineIconRegularClassic,
    "solid": PenLineIconSolidClassic,
    "thin": PenLineIconThinClassic,
  },
  "duotone": {
    "default": PenLineIconDefaultDuotone,
    "light": PenLineIconLightDuotone,
    "regular": PenLineIconRegularDuotone,
    "thin": PenLineIconThinDuotone,
  },
  "sharp": {
    "light": PenLineIconLightSharp,
    "regular": PenLineIconRegularSharp,
    "solid": PenLineIconSolidSharp,
    "thin": PenLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenLineIconLightSharpDuotone,
    "regular": PenLineIconRegularSharpDuotone,
    "solid": PenLineIconSolidSharpDuotone,
    "thin": PenLineIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PenLineIconDuoSemiboldUtility,
    "fill-semibold": PenLineIconFillSemiboldUtility,
    "semibold": PenLineIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PenLineIconSemiboldWhiteboard,
  },
};

export const PenLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
