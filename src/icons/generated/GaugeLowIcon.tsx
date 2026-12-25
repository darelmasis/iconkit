import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeLowIconLight as GaugeLowIconLightClassic, GaugeLowIconRegular as GaugeLowIconRegularClassic, GaugeLowIconSolid as GaugeLowIconSolidClassic, GaugeLowIconThin as GaugeLowIconThinClassic } from "../static/classic/g.js";
import { GaugeLowIconDefault as GaugeLowIconDefaultDuotone, GaugeLowIconLight as GaugeLowIconLightDuotone, GaugeLowIconRegular as GaugeLowIconRegularDuotone, GaugeLowIconThin as GaugeLowIconThinDuotone } from "../static/duotone/g.js";
import { GaugeLowIconLight as GaugeLowIconLightSharp, GaugeLowIconRegular as GaugeLowIconRegularSharp, GaugeLowIconSolid as GaugeLowIconSolidSharp, GaugeLowIconThin as GaugeLowIconThinSharp } from "../static/sharp/g.js";
import { GaugeLowIconLight as GaugeLowIconLightSharpDuotone, GaugeLowIconRegular as GaugeLowIconRegularSharpDuotone, GaugeLowIconSolid as GaugeLowIconSolidSharpDuotone, GaugeLowIconThin as GaugeLowIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GaugeLowIconDuoSemibold as GaugeLowIconDuoSemiboldUtility, GaugeLowIconFillSemibold as GaugeLowIconFillSemiboldUtility, GaugeLowIconSemibold as GaugeLowIconSemiboldUtility } from "../static/utility/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeLowIconLightClassic,
    "regular": GaugeLowIconRegularClassic,
    "solid": GaugeLowIconSolidClassic,
    "thin": GaugeLowIconThinClassic,
  },
  "duotone": {
    "default": GaugeLowIconDefaultDuotone,
    "light": GaugeLowIconLightDuotone,
    "regular": GaugeLowIconRegularDuotone,
    "thin": GaugeLowIconThinDuotone,
  },
  "sharp": {
    "light": GaugeLowIconLightSharp,
    "regular": GaugeLowIconRegularSharp,
    "solid": GaugeLowIconSolidSharp,
    "thin": GaugeLowIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeLowIconLightSharpDuotone,
    "regular": GaugeLowIconRegularSharpDuotone,
    "solid": GaugeLowIconSolidSharpDuotone,
    "thin": GaugeLowIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": GaugeLowIconDuoSemiboldUtility,
    "fill-semibold": GaugeLowIconFillSemiboldUtility,
    "semibold": GaugeLowIconSemiboldUtility,
  },
};

export const GaugeLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
