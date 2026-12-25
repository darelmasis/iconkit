import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldCheckIconLight as ShieldCheckIconLightClassic, ShieldCheckIconRegular as ShieldCheckIconRegularClassic, ShieldCheckIconSolid as ShieldCheckIconSolidClassic, ShieldCheckIconThin as ShieldCheckIconThinClassic } from "../static/classic/s.js";
import { ShieldCheckIconDefault as ShieldCheckIconDefaultDuotone, ShieldCheckIconLight as ShieldCheckIconLightDuotone, ShieldCheckIconRegular as ShieldCheckIconRegularDuotone, ShieldCheckIconThin as ShieldCheckIconThinDuotone } from "../static/duotone/s.js";
import { ShieldCheckIconLight as ShieldCheckIconLightSharp, ShieldCheckIconRegular as ShieldCheckIconRegularSharp, ShieldCheckIconSolid as ShieldCheckIconSolidSharp, ShieldCheckIconThin as ShieldCheckIconThinSharp } from "../static/sharp/s.js";
import { ShieldCheckIconLight as ShieldCheckIconLightSharpDuotone, ShieldCheckIconRegular as ShieldCheckIconRegularSharpDuotone, ShieldCheckIconSolid as ShieldCheckIconSolidSharpDuotone, ShieldCheckIconThin as ShieldCheckIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShieldCheckIconDuoSemibold as ShieldCheckIconDuoSemiboldUtility, ShieldCheckIconFillSemibold as ShieldCheckIconFillSemiboldUtility, ShieldCheckIconSemibold as ShieldCheckIconSemiboldUtility } from "../static/utility/s.js";
import { ShieldCheckIconSemibold as ShieldCheckIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldCheckIconLightClassic,
    "regular": ShieldCheckIconRegularClassic,
    "solid": ShieldCheckIconSolidClassic,
    "thin": ShieldCheckIconThinClassic,
  },
  "duotone": {
    "default": ShieldCheckIconDefaultDuotone,
    "light": ShieldCheckIconLightDuotone,
    "regular": ShieldCheckIconRegularDuotone,
    "thin": ShieldCheckIconThinDuotone,
  },
  "sharp": {
    "light": ShieldCheckIconLightSharp,
    "regular": ShieldCheckIconRegularSharp,
    "solid": ShieldCheckIconSolidSharp,
    "thin": ShieldCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldCheckIconLightSharpDuotone,
    "regular": ShieldCheckIconRegularSharpDuotone,
    "solid": ShieldCheckIconSolidSharpDuotone,
    "thin": ShieldCheckIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ShieldCheckIconDuoSemiboldUtility,
    "fill-semibold": ShieldCheckIconFillSemiboldUtility,
    "semibold": ShieldCheckIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ShieldCheckIconSemiboldWhiteboard,
  },
};

export const ShieldCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
