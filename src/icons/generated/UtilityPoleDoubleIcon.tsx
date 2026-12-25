import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UtilityPoleDoubleIconLight as UtilityPoleDoubleIconLightClassic, UtilityPoleDoubleIconRegular as UtilityPoleDoubleIconRegularClassic, UtilityPoleDoubleIconSolid as UtilityPoleDoubleIconSolidClassic, UtilityPoleDoubleIconThin as UtilityPoleDoubleIconThinClassic } from "../static/classic/u.js";
import { UtilityPoleDoubleIconDefault as UtilityPoleDoubleIconDefaultDuotone, UtilityPoleDoubleIconLight as UtilityPoleDoubleIconLightDuotone, UtilityPoleDoubleIconRegular as UtilityPoleDoubleIconRegularDuotone, UtilityPoleDoubleIconThin as UtilityPoleDoubleIconThinDuotone } from "../static/duotone/u.js";
import { UtilityPoleDoubleIconLight as UtilityPoleDoubleIconLightSharp, UtilityPoleDoubleIconRegular as UtilityPoleDoubleIconRegularSharp, UtilityPoleDoubleIconSolid as UtilityPoleDoubleIconSolidSharp, UtilityPoleDoubleIconThin as UtilityPoleDoubleIconThinSharp } from "../static/sharp/u.js";
import { UtilityPoleDoubleIconLight as UtilityPoleDoubleIconLightSharpDuotone, UtilityPoleDoubleIconRegular as UtilityPoleDoubleIconRegularSharpDuotone, UtilityPoleDoubleIconSolid as UtilityPoleDoubleIconSolidSharpDuotone, UtilityPoleDoubleIconThin as UtilityPoleDoubleIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UtilityPoleDoubleIconLightClassic,
    "regular": UtilityPoleDoubleIconRegularClassic,
    "solid": UtilityPoleDoubleIconSolidClassic,
    "thin": UtilityPoleDoubleIconThinClassic,
  },
  "duotone": {
    "default": UtilityPoleDoubleIconDefaultDuotone,
    "light": UtilityPoleDoubleIconLightDuotone,
    "regular": UtilityPoleDoubleIconRegularDuotone,
    "thin": UtilityPoleDoubleIconThinDuotone,
  },
  "sharp": {
    "light": UtilityPoleDoubleIconLightSharp,
    "regular": UtilityPoleDoubleIconRegularSharp,
    "solid": UtilityPoleDoubleIconSolidSharp,
    "thin": UtilityPoleDoubleIconThinSharp,
  },
  "sharp-duotone": {
    "light": UtilityPoleDoubleIconLightSharpDuotone,
    "regular": UtilityPoleDoubleIconRegularSharpDuotone,
    "solid": UtilityPoleDoubleIconSolidSharpDuotone,
    "thin": UtilityPoleDoubleIconThinSharpDuotone,
  },
};

export const UtilityPoleDoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
