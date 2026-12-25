import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceLaughIconLight as FaceLaughIconLightClassic, FaceLaughIconRegular as FaceLaughIconRegularClassic, FaceLaughIconSolid as FaceLaughIconSolidClassic, FaceLaughIconThin as FaceLaughIconThinClassic } from "../static/classic/f.js";
import { FaceLaughIconDefault as FaceLaughIconDefaultDuotone, FaceLaughIconLight as FaceLaughIconLightDuotone, FaceLaughIconRegular as FaceLaughIconRegularDuotone, FaceLaughIconThin as FaceLaughIconThinDuotone } from "../static/duotone/f.js";
import { FaceLaughIconLight as FaceLaughIconLightSharp, FaceLaughIconRegular as FaceLaughIconRegularSharp, FaceLaughIconSolid as FaceLaughIconSolidSharp, FaceLaughIconThin as FaceLaughIconThinSharp } from "../static/sharp/f.js";
import { FaceLaughIconLight as FaceLaughIconLightSharpDuotone, FaceLaughIconRegular as FaceLaughIconRegularSharpDuotone, FaceLaughIconSolid as FaceLaughIconSolidSharpDuotone, FaceLaughIconThin as FaceLaughIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FaceLaughIconDuoSemibold as FaceLaughIconDuoSemiboldUtility, FaceLaughIconFillSemibold as FaceLaughIconFillSemiboldUtility, FaceLaughIconSemibold as FaceLaughIconSemiboldUtility } from "../static/utility/f.js";
import { FaceLaughIconSemibold as FaceLaughIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceLaughIconLightClassic,
    "regular": FaceLaughIconRegularClassic,
    "solid": FaceLaughIconSolidClassic,
    "thin": FaceLaughIconThinClassic,
  },
  "duotone": {
    "default": FaceLaughIconDefaultDuotone,
    "light": FaceLaughIconLightDuotone,
    "regular": FaceLaughIconRegularDuotone,
    "thin": FaceLaughIconThinDuotone,
  },
  "sharp": {
    "light": FaceLaughIconLightSharp,
    "regular": FaceLaughIconRegularSharp,
    "solid": FaceLaughIconSolidSharp,
    "thin": FaceLaughIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceLaughIconLightSharpDuotone,
    "regular": FaceLaughIconRegularSharpDuotone,
    "solid": FaceLaughIconSolidSharpDuotone,
    "thin": FaceLaughIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FaceLaughIconDuoSemiboldUtility,
    "fill-semibold": FaceLaughIconFillSemiboldUtility,
    "semibold": FaceLaughIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FaceLaughIconSemiboldWhiteboard,
  },
};

export const FaceLaughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
