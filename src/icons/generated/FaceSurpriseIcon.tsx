import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSurpriseIconLight as FaceSurpriseIconLightClassic, FaceSurpriseIconRegular as FaceSurpriseIconRegularClassic, FaceSurpriseIconSolid as FaceSurpriseIconSolidClassic, FaceSurpriseIconThin as FaceSurpriseIconThinClassic } from "../static/classic/f.js";
import { FaceSurpriseIconDefault as FaceSurpriseIconDefaultDuotone, FaceSurpriseIconLight as FaceSurpriseIconLightDuotone, FaceSurpriseIconRegular as FaceSurpriseIconRegularDuotone, FaceSurpriseIconThin as FaceSurpriseIconThinDuotone } from "../static/duotone/f.js";
import { FaceSurpriseIconLight as FaceSurpriseIconLightSharp, FaceSurpriseIconRegular as FaceSurpriseIconRegularSharp, FaceSurpriseIconSolid as FaceSurpriseIconSolidSharp, FaceSurpriseIconThin as FaceSurpriseIconThinSharp } from "../static/sharp/f.js";
import { FaceSurpriseIconLight as FaceSurpriseIconLightSharpDuotone, FaceSurpriseIconRegular as FaceSurpriseIconRegularSharpDuotone, FaceSurpriseIconSolid as FaceSurpriseIconSolidSharpDuotone, FaceSurpriseIconThin as FaceSurpriseIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSurpriseIconLightClassic,
    "regular": FaceSurpriseIconRegularClassic,
    "solid": FaceSurpriseIconSolidClassic,
    "thin": FaceSurpriseIconThinClassic,
  },
  "duotone": {
    "default": FaceSurpriseIconDefaultDuotone,
    "light": FaceSurpriseIconLightDuotone,
    "regular": FaceSurpriseIconRegularDuotone,
    "thin": FaceSurpriseIconThinDuotone,
  },
  "sharp": {
    "light": FaceSurpriseIconLightSharp,
    "regular": FaceSurpriseIconRegularSharp,
    "solid": FaceSurpriseIconSolidSharp,
    "thin": FaceSurpriseIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSurpriseIconLightSharpDuotone,
    "regular": FaceSurpriseIconRegularSharpDuotone,
    "solid": FaceSurpriseIconSolidSharpDuotone,
    "thin": FaceSurpriseIconThinSharpDuotone,
  },
};

export const FaceSurpriseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
