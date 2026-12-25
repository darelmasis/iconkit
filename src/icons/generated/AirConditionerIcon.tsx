import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AirConditionerIconLight as AirConditionerIconLightClassic, AirConditionerIconRegular as AirConditionerIconRegularClassic, AirConditionerIconSolid as AirConditionerIconSolidClassic, AirConditionerIconThin as AirConditionerIconThinClassic } from "../static/classic/a.js";
import { AirConditionerIconDefault as AirConditionerIconDefaultDuotone, AirConditionerIconLight as AirConditionerIconLightDuotone, AirConditionerIconRegular as AirConditionerIconRegularDuotone, AirConditionerIconThin as AirConditionerIconThinDuotone } from "../static/duotone/a.js";
import { AirConditionerIconLight as AirConditionerIconLightSharp, AirConditionerIconRegular as AirConditionerIconRegularSharp, AirConditionerIconSolid as AirConditionerIconSolidSharp, AirConditionerIconThin as AirConditionerIconThinSharp } from "../static/sharp/a.js";
import { AirConditionerIconLight as AirConditionerIconLightSharpDuotone, AirConditionerIconRegular as AirConditionerIconRegularSharpDuotone, AirConditionerIconSolid as AirConditionerIconSolidSharpDuotone, AirConditionerIconThin as AirConditionerIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AirConditionerIconLightClassic,
    "regular": AirConditionerIconRegularClassic,
    "solid": AirConditionerIconSolidClassic,
    "thin": AirConditionerIconThinClassic,
  },
  "duotone": {
    "default": AirConditionerIconDefaultDuotone,
    "light": AirConditionerIconLightDuotone,
    "regular": AirConditionerIconRegularDuotone,
    "thin": AirConditionerIconThinDuotone,
  },
  "sharp": {
    "light": AirConditionerIconLightSharp,
    "regular": AirConditionerIconRegularSharp,
    "solid": AirConditionerIconSolidSharp,
    "thin": AirConditionerIconThinSharp,
  },
  "sharp-duotone": {
    "light": AirConditionerIconLightSharpDuotone,
    "regular": AirConditionerIconRegularSharpDuotone,
    "solid": AirConditionerIconSolidSharpDuotone,
    "thin": AirConditionerIconThinSharpDuotone,
  },
};

export const AirConditionerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
