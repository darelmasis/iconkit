import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AmbulanceIconLight as AmbulanceIconLightClassic, AmbulanceIconRegular as AmbulanceIconRegularClassic, AmbulanceIconSolid as AmbulanceIconSolidClassic, AmbulanceIconThin as AmbulanceIconThinClassic } from "../static/classic/a.js";
import { AmbulanceIconDefault as AmbulanceIconDefaultDuotone, AmbulanceIconLight as AmbulanceIconLightDuotone, AmbulanceIconRegular as AmbulanceIconRegularDuotone, AmbulanceIconThin as AmbulanceIconThinDuotone } from "../static/duotone/a.js";
import { AmbulanceIconLight as AmbulanceIconLightSharp, AmbulanceIconRegular as AmbulanceIconRegularSharp, AmbulanceIconSolid as AmbulanceIconSolidSharp, AmbulanceIconThin as AmbulanceIconThinSharp } from "../static/sharp/a.js";
import { AmbulanceIconLight as AmbulanceIconLightSharpDuotone, AmbulanceIconRegular as AmbulanceIconRegularSharpDuotone, AmbulanceIconSolid as AmbulanceIconSolidSharpDuotone, AmbulanceIconThin as AmbulanceIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AmbulanceIconLightClassic,
    "regular": AmbulanceIconRegularClassic,
    "solid": AmbulanceIconSolidClassic,
    "thin": AmbulanceIconThinClassic,
  },
  "duotone": {
    "default": AmbulanceIconDefaultDuotone,
    "light": AmbulanceIconLightDuotone,
    "regular": AmbulanceIconRegularDuotone,
    "thin": AmbulanceIconThinDuotone,
  },
  "sharp": {
    "light": AmbulanceIconLightSharp,
    "regular": AmbulanceIconRegularSharp,
    "solid": AmbulanceIconSolidSharp,
    "thin": AmbulanceIconThinSharp,
  },
  "sharp-duotone": {
    "light": AmbulanceIconLightSharpDuotone,
    "regular": AmbulanceIconRegularSharpDuotone,
    "solid": AmbulanceIconSolidSharpDuotone,
    "thin": AmbulanceIconThinSharpDuotone,
  },
};

export const AmbulanceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
