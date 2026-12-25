import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FacePensiveIconLight as FacePensiveIconLightClassic, FacePensiveIconRegular as FacePensiveIconRegularClassic, FacePensiveIconSolid as FacePensiveIconSolidClassic, FacePensiveIconThin as FacePensiveIconThinClassic } from "../static/classic/f.js";
import { FacePensiveIconDefault as FacePensiveIconDefaultDuotone, FacePensiveIconLight as FacePensiveIconLightDuotone, FacePensiveIconRegular as FacePensiveIconRegularDuotone, FacePensiveIconThin as FacePensiveIconThinDuotone } from "../static/duotone/f.js";
import { FacePensiveIconLight as FacePensiveIconLightSharp, FacePensiveIconRegular as FacePensiveIconRegularSharp, FacePensiveIconSolid as FacePensiveIconSolidSharp, FacePensiveIconThin as FacePensiveIconThinSharp } from "../static/sharp/f.js";
import { FacePensiveIconLight as FacePensiveIconLightSharpDuotone, FacePensiveIconRegular as FacePensiveIconRegularSharpDuotone, FacePensiveIconSolid as FacePensiveIconSolidSharpDuotone, FacePensiveIconThin as FacePensiveIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FacePensiveIconLightClassic,
    "regular": FacePensiveIconRegularClassic,
    "solid": FacePensiveIconSolidClassic,
    "thin": FacePensiveIconThinClassic,
  },
  "duotone": {
    "default": FacePensiveIconDefaultDuotone,
    "light": FacePensiveIconLightDuotone,
    "regular": FacePensiveIconRegularDuotone,
    "thin": FacePensiveIconThinDuotone,
  },
  "sharp": {
    "light": FacePensiveIconLightSharp,
    "regular": FacePensiveIconRegularSharp,
    "solid": FacePensiveIconSolidSharp,
    "thin": FacePensiveIconThinSharp,
  },
  "sharp-duotone": {
    "light": FacePensiveIconLightSharpDuotone,
    "regular": FacePensiveIconRegularSharpDuotone,
    "solid": FacePensiveIconSolidSharpDuotone,
    "thin": FacePensiveIconThinSharpDuotone,
  },
};

export const FacePensiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
