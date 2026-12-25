import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceDroolingIconLight as FaceDroolingIconLightClassic, FaceDroolingIconRegular as FaceDroolingIconRegularClassic, FaceDroolingIconSolid as FaceDroolingIconSolidClassic, FaceDroolingIconThin as FaceDroolingIconThinClassic } from "../static/classic/f.js";
import { FaceDroolingIconDefault as FaceDroolingIconDefaultDuotone, FaceDroolingIconLight as FaceDroolingIconLightDuotone, FaceDroolingIconRegular as FaceDroolingIconRegularDuotone, FaceDroolingIconThin as FaceDroolingIconThinDuotone } from "../static/duotone/f.js";
import { FaceDroolingIconLight as FaceDroolingIconLightSharp, FaceDroolingIconRegular as FaceDroolingIconRegularSharp, FaceDroolingIconSolid as FaceDroolingIconSolidSharp, FaceDroolingIconThin as FaceDroolingIconThinSharp } from "../static/sharp/f.js";
import { FaceDroolingIconLight as FaceDroolingIconLightSharpDuotone, FaceDroolingIconRegular as FaceDroolingIconRegularSharpDuotone, FaceDroolingIconSolid as FaceDroolingIconSolidSharpDuotone, FaceDroolingIconThin as FaceDroolingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceDroolingIconLightClassic,
    "regular": FaceDroolingIconRegularClassic,
    "solid": FaceDroolingIconSolidClassic,
    "thin": FaceDroolingIconThinClassic,
  },
  "duotone": {
    "default": FaceDroolingIconDefaultDuotone,
    "light": FaceDroolingIconLightDuotone,
    "regular": FaceDroolingIconRegularDuotone,
    "thin": FaceDroolingIconThinDuotone,
  },
  "sharp": {
    "light": FaceDroolingIconLightSharp,
    "regular": FaceDroolingIconRegularSharp,
    "solid": FaceDroolingIconSolidSharp,
    "thin": FaceDroolingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceDroolingIconLightSharpDuotone,
    "regular": FaceDroolingIconRegularSharpDuotone,
    "solid": FaceDroolingIconSolidSharpDuotone,
    "thin": FaceDroolingIconThinSharpDuotone,
  },
};

export const FaceDroolingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
