import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UtilityCanIconLight as UtilityCanIconLightClassic, UtilityCanIconRegular as UtilityCanIconRegularClassic, UtilityCanIconSolid as UtilityCanIconSolidClassic, UtilityCanIconThin as UtilityCanIconThinClassic } from "../static/classic/u.js";
import { UtilityCanIconDefault as UtilityCanIconDefaultDuotone, UtilityCanIconLight as UtilityCanIconLightDuotone, UtilityCanIconRegular as UtilityCanIconRegularDuotone, UtilityCanIconThin as UtilityCanIconThinDuotone } from "../static/duotone/u.js";
import { UtilityCanIconLight as UtilityCanIconLightSharp, UtilityCanIconRegular as UtilityCanIconRegularSharp, UtilityCanIconSolid as UtilityCanIconSolidSharp, UtilityCanIconThin as UtilityCanIconThinSharp } from "../static/sharp/u.js";
import { UtilityCanIconLight as UtilityCanIconLightSharpDuotone, UtilityCanIconRegular as UtilityCanIconRegularSharpDuotone, UtilityCanIconSolid as UtilityCanIconSolidSharpDuotone, UtilityCanIconThin as UtilityCanIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UtilityCanIconLightClassic,
    "regular": UtilityCanIconRegularClassic,
    "solid": UtilityCanIconSolidClassic,
    "thin": UtilityCanIconThinClassic,
  },
  "duotone": {
    "default": UtilityCanIconDefaultDuotone,
    "light": UtilityCanIconLightDuotone,
    "regular": UtilityCanIconRegularDuotone,
    "thin": UtilityCanIconThinDuotone,
  },
  "sharp": {
    "light": UtilityCanIconLightSharp,
    "regular": UtilityCanIconRegularSharp,
    "solid": UtilityCanIconSolidSharp,
    "thin": UtilityCanIconThinSharp,
  },
  "sharp-duotone": {
    "light": UtilityCanIconLightSharpDuotone,
    "regular": UtilityCanIconRegularSharpDuotone,
    "solid": UtilityCanIconSolidSharpDuotone,
    "thin": UtilityCanIconThinSharpDuotone,
  },
};

export const UtilityCanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
