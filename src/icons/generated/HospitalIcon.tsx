import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HospitalIconLight as HospitalIconLightClassic, HospitalIconRegular as HospitalIconRegularClassic, HospitalIconSolid as HospitalIconSolidClassic, HospitalIconThin as HospitalIconThinClassic } from "../static/classic/h.js";
import { HospitalIconDefault as HospitalIconDefaultDuotone, HospitalIconLight as HospitalIconLightDuotone, HospitalIconRegular as HospitalIconRegularDuotone, HospitalIconThin as HospitalIconThinDuotone } from "../static/duotone/h.js";
import { HospitalIconLight as HospitalIconLightSharp, HospitalIconRegular as HospitalIconRegularSharp, HospitalIconSolid as HospitalIconSolidSharp, HospitalIconThin as HospitalIconThinSharp } from "../static/sharp/h.js";
import { HospitalIconLight as HospitalIconLightSharpDuotone, HospitalIconRegular as HospitalIconRegularSharpDuotone, HospitalIconSolid as HospitalIconSolidSharpDuotone, HospitalIconThin as HospitalIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HospitalIconLightClassic,
    "regular": HospitalIconRegularClassic,
    "solid": HospitalIconSolidClassic,
    "thin": HospitalIconThinClassic,
  },
  "duotone": {
    "default": HospitalIconDefaultDuotone,
    "light": HospitalIconLightDuotone,
    "regular": HospitalIconRegularDuotone,
    "thin": HospitalIconThinDuotone,
  },
  "sharp": {
    "light": HospitalIconLightSharp,
    "regular": HospitalIconRegularSharp,
    "solid": HospitalIconSolidSharp,
    "thin": HospitalIconThinSharp,
  },
  "sharp-duotone": {
    "light": HospitalIconLightSharpDuotone,
    "regular": HospitalIconRegularSharpDuotone,
    "solid": HospitalIconSolidSharpDuotone,
    "thin": HospitalIconThinSharpDuotone,
  },
};

export const HospitalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
