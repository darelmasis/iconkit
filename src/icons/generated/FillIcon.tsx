import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FillIconLight as FillIconLightClassic, FillIconRegular as FillIconRegularClassic, FillIconSolid as FillIconSolidClassic, FillIconThin as FillIconThinClassic } from "../static/classic/f.js";
import { FillIconDefault as FillIconDefaultDuotone, FillIconLight as FillIconLightDuotone, FillIconRegular as FillIconRegularDuotone, FillIconThin as FillIconThinDuotone } from "../static/duotone/f.js";
import { FillIconLight as FillIconLightSharp, FillIconRegular as FillIconRegularSharp, FillIconSolid as FillIconSolidSharp, FillIconThin as FillIconThinSharp } from "../static/sharp/f.js";
import { FillIconLight as FillIconLightSharpDuotone, FillIconRegular as FillIconRegularSharpDuotone, FillIconSolid as FillIconSolidSharpDuotone, FillIconThin as FillIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FillIconDuoSemibold as FillIconDuoSemiboldUtility, FillIconFillSemibold as FillIconFillSemiboldUtility, FillIconSemibold as FillIconSemiboldUtility } from "../static/utility/f.js";
import { FillIconSemibold as FillIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FillIconLightClassic,
    "regular": FillIconRegularClassic,
    "solid": FillIconSolidClassic,
    "thin": FillIconThinClassic,
  },
  "duotone": {
    "default": FillIconDefaultDuotone,
    "light": FillIconLightDuotone,
    "regular": FillIconRegularDuotone,
    "thin": FillIconThinDuotone,
  },
  "sharp": {
    "light": FillIconLightSharp,
    "regular": FillIconRegularSharp,
    "solid": FillIconSolidSharp,
    "thin": FillIconThinSharp,
  },
  "sharp-duotone": {
    "light": FillIconLightSharpDuotone,
    "regular": FillIconRegularSharpDuotone,
    "solid": FillIconSolidSharpDuotone,
    "thin": FillIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FillIconDuoSemiboldUtility,
    "fill-semibold": FillIconFillSemiboldUtility,
    "semibold": FillIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FillIconSemiboldWhiteboard,
  },
};

export const FillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
