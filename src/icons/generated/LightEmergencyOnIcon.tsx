import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightEmergencyOnIconLight as LightEmergencyOnIconLightClassic, LightEmergencyOnIconRegular as LightEmergencyOnIconRegularClassic, LightEmergencyOnIconSolid as LightEmergencyOnIconSolidClassic, LightEmergencyOnIconThin as LightEmergencyOnIconThinClassic } from "../static/classic/l.js";
import { LightEmergencyOnIconDefault as LightEmergencyOnIconDefaultDuotone, LightEmergencyOnIconLight as LightEmergencyOnIconLightDuotone, LightEmergencyOnIconRegular as LightEmergencyOnIconRegularDuotone, LightEmergencyOnIconThin as LightEmergencyOnIconThinDuotone } from "../static/duotone/l.js";
import { LightEmergencyOnIconLight as LightEmergencyOnIconLightSharp, LightEmergencyOnIconRegular as LightEmergencyOnIconRegularSharp, LightEmergencyOnIconSolid as LightEmergencyOnIconSolidSharp, LightEmergencyOnIconThin as LightEmergencyOnIconThinSharp } from "../static/sharp/l.js";
import { LightEmergencyOnIconLight as LightEmergencyOnIconLightSharpDuotone, LightEmergencyOnIconRegular as LightEmergencyOnIconRegularSharpDuotone, LightEmergencyOnIconSolid as LightEmergencyOnIconSolidSharpDuotone, LightEmergencyOnIconThin as LightEmergencyOnIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightEmergencyOnIconLightClassic,
    "regular": LightEmergencyOnIconRegularClassic,
    "solid": LightEmergencyOnIconSolidClassic,
    "thin": LightEmergencyOnIconThinClassic,
  },
  "duotone": {
    "default": LightEmergencyOnIconDefaultDuotone,
    "light": LightEmergencyOnIconLightDuotone,
    "regular": LightEmergencyOnIconRegularDuotone,
    "thin": LightEmergencyOnIconThinDuotone,
  },
  "sharp": {
    "light": LightEmergencyOnIconLightSharp,
    "regular": LightEmergencyOnIconRegularSharp,
    "solid": LightEmergencyOnIconSolidSharp,
    "thin": LightEmergencyOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightEmergencyOnIconLightSharpDuotone,
    "regular": LightEmergencyOnIconRegularSharpDuotone,
    "solid": LightEmergencyOnIconSolidSharpDuotone,
    "thin": LightEmergencyOnIconThinSharpDuotone,
  },
};

export const LightEmergencyOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
