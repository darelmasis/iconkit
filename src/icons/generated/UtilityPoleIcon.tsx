import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UtilityPoleIconLight as UtilityPoleIconLightClassic, UtilityPoleIconRegular as UtilityPoleIconRegularClassic, UtilityPoleIconSolid as UtilityPoleIconSolidClassic, UtilityPoleIconThin as UtilityPoleIconThinClassic } from "../static/classic/u.js";
import { UtilityPoleIconDefault as UtilityPoleIconDefaultDuotone, UtilityPoleIconLight as UtilityPoleIconLightDuotone, UtilityPoleIconRegular as UtilityPoleIconRegularDuotone, UtilityPoleIconThin as UtilityPoleIconThinDuotone } from "../static/duotone/u.js";
import { UtilityPoleIconLight as UtilityPoleIconLightSharp, UtilityPoleIconRegular as UtilityPoleIconRegularSharp, UtilityPoleIconSolid as UtilityPoleIconSolidSharp, UtilityPoleIconThin as UtilityPoleIconThinSharp } from "../static/sharp/u.js";
import { UtilityPoleIconLight as UtilityPoleIconLightSharpDuotone, UtilityPoleIconRegular as UtilityPoleIconRegularSharpDuotone, UtilityPoleIconSolid as UtilityPoleIconSolidSharpDuotone, UtilityPoleIconThin as UtilityPoleIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UtilityPoleIconLightClassic,
    "regular": UtilityPoleIconRegularClassic,
    "solid": UtilityPoleIconSolidClassic,
    "thin": UtilityPoleIconThinClassic,
  },
  "duotone": {
    "default": UtilityPoleIconDefaultDuotone,
    "light": UtilityPoleIconLightDuotone,
    "regular": UtilityPoleIconRegularDuotone,
    "thin": UtilityPoleIconThinDuotone,
  },
  "sharp": {
    "light": UtilityPoleIconLightSharp,
    "regular": UtilityPoleIconRegularSharp,
    "solid": UtilityPoleIconSolidSharp,
    "thin": UtilityPoleIconThinSharp,
  },
  "sharp-duotone": {
    "light": UtilityPoleIconLightSharpDuotone,
    "regular": UtilityPoleIconRegularSharpDuotone,
    "solid": UtilityPoleIconSolidSharpDuotone,
    "thin": UtilityPoleIconThinSharpDuotone,
  },
};

export const UtilityPoleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
