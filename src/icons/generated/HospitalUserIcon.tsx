import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HospitalUserIconLight as HospitalUserIconLightClassic, HospitalUserIconRegular as HospitalUserIconRegularClassic, HospitalUserIconSolid as HospitalUserIconSolidClassic, HospitalUserIconThin as HospitalUserIconThinClassic } from "../static/classic/h.js";
import { HospitalUserIconDefault as HospitalUserIconDefaultDuotone, HospitalUserIconLight as HospitalUserIconLightDuotone, HospitalUserIconRegular as HospitalUserIconRegularDuotone, HospitalUserIconThin as HospitalUserIconThinDuotone } from "../static/duotone/h.js";
import { HospitalUserIconLight as HospitalUserIconLightSharp, HospitalUserIconRegular as HospitalUserIconRegularSharp, HospitalUserIconSolid as HospitalUserIconSolidSharp, HospitalUserIconThin as HospitalUserIconThinSharp } from "../static/sharp/h.js";
import { HospitalUserIconLight as HospitalUserIconLightSharpDuotone, HospitalUserIconRegular as HospitalUserIconRegularSharpDuotone, HospitalUserIconSolid as HospitalUserIconSolidSharpDuotone, HospitalUserIconThin as HospitalUserIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HospitalUserIconLightClassic,
    "regular": HospitalUserIconRegularClassic,
    "solid": HospitalUserIconSolidClassic,
    "thin": HospitalUserIconThinClassic,
  },
  "duotone": {
    "default": HospitalUserIconDefaultDuotone,
    "light": HospitalUserIconLightDuotone,
    "regular": HospitalUserIconRegularDuotone,
    "thin": HospitalUserIconThinDuotone,
  },
  "sharp": {
    "light": HospitalUserIconLightSharp,
    "regular": HospitalUserIconRegularSharp,
    "solid": HospitalUserIconSolidSharp,
    "thin": HospitalUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": HospitalUserIconLightSharpDuotone,
    "regular": HospitalUserIconRegularSharpDuotone,
    "solid": HospitalUserIconSolidSharpDuotone,
    "thin": HospitalUserIconThinSharpDuotone,
  },
};

export const HospitalUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
