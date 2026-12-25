import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PencilLineIconLight as PencilLineIconLightClassic, PencilLineIconRegular as PencilLineIconRegularClassic, PencilLineIconSolid as PencilLineIconSolidClassic, PencilLineIconThin as PencilLineIconThinClassic } from "../static/classic/p.js";
import { PencilLineIconDefault as PencilLineIconDefaultDuotone, PencilLineIconLight as PencilLineIconLightDuotone, PencilLineIconRegular as PencilLineIconRegularDuotone, PencilLineIconThin as PencilLineIconThinDuotone } from "../static/duotone/p.js";
import { PencilLineIconLight as PencilLineIconLightSharp, PencilLineIconRegular as PencilLineIconRegularSharp, PencilLineIconSolid as PencilLineIconSolidSharp, PencilLineIconThin as PencilLineIconThinSharp } from "../static/sharp/p.js";
import { PencilLineIconLight as PencilLineIconLightSharpDuotone, PencilLineIconRegular as PencilLineIconRegularSharpDuotone, PencilLineIconSolid as PencilLineIconSolidSharpDuotone, PencilLineIconThin as PencilLineIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PencilLineIconDuoSemibold as PencilLineIconDuoSemiboldUtility, PencilLineIconFillSemibold as PencilLineIconFillSemiboldUtility, PencilLineIconSemibold as PencilLineIconSemiboldUtility } from "../static/utility/p.js";
import { PencilLineIconSemibold as PencilLineIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PencilLineIconLightClassic,
    "regular": PencilLineIconRegularClassic,
    "solid": PencilLineIconSolidClassic,
    "thin": PencilLineIconThinClassic,
  },
  "duotone": {
    "default": PencilLineIconDefaultDuotone,
    "light": PencilLineIconLightDuotone,
    "regular": PencilLineIconRegularDuotone,
    "thin": PencilLineIconThinDuotone,
  },
  "sharp": {
    "light": PencilLineIconLightSharp,
    "regular": PencilLineIconRegularSharp,
    "solid": PencilLineIconSolidSharp,
    "thin": PencilLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": PencilLineIconLightSharpDuotone,
    "regular": PencilLineIconRegularSharpDuotone,
    "solid": PencilLineIconSolidSharpDuotone,
    "thin": PencilLineIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PencilLineIconDuoSemiboldUtility,
    "fill-semibold": PencilLineIconFillSemiboldUtility,
    "semibold": PencilLineIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PencilLineIconSemiboldWhiteboard,
  },
};

export const PencilLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
