import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ApertureIconLight as ApertureIconLightClassic, ApertureIconRegular as ApertureIconRegularClassic, ApertureIconSolid as ApertureIconSolidClassic, ApertureIconThin as ApertureIconThinClassic } from "../static/classic/a.js";
import { ApertureIconDefault as ApertureIconDefaultDuotone, ApertureIconLight as ApertureIconLightDuotone, ApertureIconRegular as ApertureIconRegularDuotone, ApertureIconThin as ApertureIconThinDuotone } from "../static/duotone/a.js";
import { ApertureIconLight as ApertureIconLightSharp, ApertureIconRegular as ApertureIconRegularSharp, ApertureIconSolid as ApertureIconSolidSharp, ApertureIconThin as ApertureIconThinSharp } from "../static/sharp/a.js";
import { ApertureIconLight as ApertureIconLightSharpDuotone, ApertureIconRegular as ApertureIconRegularSharpDuotone, ApertureIconSolid as ApertureIconSolidSharpDuotone, ApertureIconThin as ApertureIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ApertureIconDuoSemibold as ApertureIconDuoSemiboldUtility, ApertureIconFillSemibold as ApertureIconFillSemiboldUtility, ApertureIconSemibold as ApertureIconSemiboldUtility } from "../static/utility/a.js";
import { ApertureIconSemibold as ApertureIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ApertureIconLightClassic,
    "regular": ApertureIconRegularClassic,
    "solid": ApertureIconSolidClassic,
    "thin": ApertureIconThinClassic,
  },
  "duotone": {
    "default": ApertureIconDefaultDuotone,
    "light": ApertureIconLightDuotone,
    "regular": ApertureIconRegularDuotone,
    "thin": ApertureIconThinDuotone,
  },
  "sharp": {
    "light": ApertureIconLightSharp,
    "regular": ApertureIconRegularSharp,
    "solid": ApertureIconSolidSharp,
    "thin": ApertureIconThinSharp,
  },
  "sharp-duotone": {
    "light": ApertureIconLightSharpDuotone,
    "regular": ApertureIconRegularSharpDuotone,
    "solid": ApertureIconSolidSharpDuotone,
    "thin": ApertureIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ApertureIconDuoSemiboldUtility,
    "fill-semibold": ApertureIconFillSemiboldUtility,
    "semibold": ApertureIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ApertureIconSemiboldWhiteboard,
  },
};

export const ApertureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
