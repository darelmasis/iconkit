import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightEmergencyIconLight as LightEmergencyIconLightClassic, LightEmergencyIconRegular as LightEmergencyIconRegularClassic, LightEmergencyIconSolid as LightEmergencyIconSolidClassic, LightEmergencyIconThin as LightEmergencyIconThinClassic } from "../static/classic/l.js";
import { LightEmergencyIconDefault as LightEmergencyIconDefaultDuotone, LightEmergencyIconLight as LightEmergencyIconLightDuotone, LightEmergencyIconRegular as LightEmergencyIconRegularDuotone, LightEmergencyIconThin as LightEmergencyIconThinDuotone } from "../static/duotone/l.js";
import { LightEmergencyIconLight as LightEmergencyIconLightSharp, LightEmergencyIconRegular as LightEmergencyIconRegularSharp, LightEmergencyIconSolid as LightEmergencyIconSolidSharp, LightEmergencyIconThin as LightEmergencyIconThinSharp } from "../static/sharp/l.js";
import { LightEmergencyIconLight as LightEmergencyIconLightSharpDuotone, LightEmergencyIconRegular as LightEmergencyIconRegularSharpDuotone, LightEmergencyIconSolid as LightEmergencyIconSolidSharpDuotone, LightEmergencyIconThin as LightEmergencyIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightEmergencyIconLightClassic,
    "regular": LightEmergencyIconRegularClassic,
    "solid": LightEmergencyIconSolidClassic,
    "thin": LightEmergencyIconThinClassic,
  },
  "duotone": {
    "default": LightEmergencyIconDefaultDuotone,
    "light": LightEmergencyIconLightDuotone,
    "regular": LightEmergencyIconRegularDuotone,
    "thin": LightEmergencyIconThinDuotone,
  },
  "sharp": {
    "light": LightEmergencyIconLightSharp,
    "regular": LightEmergencyIconRegularSharp,
    "solid": LightEmergencyIconSolidSharp,
    "thin": LightEmergencyIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightEmergencyIconLightSharpDuotone,
    "regular": LightEmergencyIconRegularSharpDuotone,
    "solid": LightEmergencyIconSolidSharpDuotone,
    "thin": LightEmergencyIconThinSharpDuotone,
  },
};

export const LightEmergencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
