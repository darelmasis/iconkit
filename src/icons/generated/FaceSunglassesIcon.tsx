import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSunglassesIconLight as FaceSunglassesIconLightClassic, FaceSunglassesIconRegular as FaceSunglassesIconRegularClassic, FaceSunglassesIconSolid as FaceSunglassesIconSolidClassic, FaceSunglassesIconThin as FaceSunglassesIconThinClassic } from "../static/classic/f.js";
import { FaceSunglassesIconDefault as FaceSunglassesIconDefaultDuotone, FaceSunglassesIconLight as FaceSunglassesIconLightDuotone, FaceSunglassesIconRegular as FaceSunglassesIconRegularDuotone, FaceSunglassesIconThin as FaceSunglassesIconThinDuotone } from "../static/duotone/f.js";
import { FaceSunglassesIconLight as FaceSunglassesIconLightSharp, FaceSunglassesIconRegular as FaceSunglassesIconRegularSharp, FaceSunglassesIconSolid as FaceSunglassesIconSolidSharp, FaceSunglassesIconThin as FaceSunglassesIconThinSharp } from "../static/sharp/f.js";
import { FaceSunglassesIconLight as FaceSunglassesIconLightSharpDuotone, FaceSunglassesIconRegular as FaceSunglassesIconRegularSharpDuotone, FaceSunglassesIconSolid as FaceSunglassesIconSolidSharpDuotone, FaceSunglassesIconThin as FaceSunglassesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSunglassesIconLightClassic,
    "regular": FaceSunglassesIconRegularClassic,
    "solid": FaceSunglassesIconSolidClassic,
    "thin": FaceSunglassesIconThinClassic,
  },
  "duotone": {
    "default": FaceSunglassesIconDefaultDuotone,
    "light": FaceSunglassesIconLightDuotone,
    "regular": FaceSunglassesIconRegularDuotone,
    "thin": FaceSunglassesIconThinDuotone,
  },
  "sharp": {
    "light": FaceSunglassesIconLightSharp,
    "regular": FaceSunglassesIconRegularSharp,
    "solid": FaceSunglassesIconSolidSharp,
    "thin": FaceSunglassesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSunglassesIconLightSharpDuotone,
    "regular": FaceSunglassesIconRegularSharpDuotone,
    "solid": FaceSunglassesIconSolidSharpDuotone,
    "thin": FaceSunglassesIconThinSharpDuotone,
  },
};

export const FaceSunglassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
