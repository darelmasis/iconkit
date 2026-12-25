import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HospitalsIconLight as HospitalsIconLightClassic, HospitalsIconRegular as HospitalsIconRegularClassic, HospitalsIconSolid as HospitalsIconSolidClassic, HospitalsIconThin as HospitalsIconThinClassic } from "../static/classic/h.js";
import { HospitalsIconDefault as HospitalsIconDefaultDuotone, HospitalsIconLight as HospitalsIconLightDuotone, HospitalsIconRegular as HospitalsIconRegularDuotone, HospitalsIconThin as HospitalsIconThinDuotone } from "../static/duotone/h.js";
import { HospitalsIconLight as HospitalsIconLightSharp, HospitalsIconRegular as HospitalsIconRegularSharp, HospitalsIconSolid as HospitalsIconSolidSharp, HospitalsIconThin as HospitalsIconThinSharp } from "../static/sharp/h.js";
import { HospitalsIconLight as HospitalsIconLightSharpDuotone, HospitalsIconRegular as HospitalsIconRegularSharpDuotone, HospitalsIconSolid as HospitalsIconSolidSharpDuotone, HospitalsIconThin as HospitalsIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HospitalsIconLightClassic,
    "regular": HospitalsIconRegularClassic,
    "solid": HospitalsIconSolidClassic,
    "thin": HospitalsIconThinClassic,
  },
  "duotone": {
    "default": HospitalsIconDefaultDuotone,
    "light": HospitalsIconLightDuotone,
    "regular": HospitalsIconRegularDuotone,
    "thin": HospitalsIconThinDuotone,
  },
  "sharp": {
    "light": HospitalsIconLightSharp,
    "regular": HospitalsIconRegularSharp,
    "solid": HospitalsIconSolidSharp,
    "thin": HospitalsIconThinSharp,
  },
  "sharp-duotone": {
    "light": HospitalsIconLightSharpDuotone,
    "regular": HospitalsIconRegularSharpDuotone,
    "solid": HospitalsIconSolidSharpDuotone,
    "thin": HospitalsIconThinSharpDuotone,
  },
};

export const HospitalsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
