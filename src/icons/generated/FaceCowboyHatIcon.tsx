import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceCowboyHatIconLight as FaceCowboyHatIconLightClassic, FaceCowboyHatIconRegular as FaceCowboyHatIconRegularClassic, FaceCowboyHatIconSolid as FaceCowboyHatIconSolidClassic, FaceCowboyHatIconThin as FaceCowboyHatIconThinClassic } from "../static/classic/f.js";
import { FaceCowboyHatIconDefault as FaceCowboyHatIconDefaultDuotone, FaceCowboyHatIconLight as FaceCowboyHatIconLightDuotone, FaceCowboyHatIconRegular as FaceCowboyHatIconRegularDuotone, FaceCowboyHatIconThin as FaceCowboyHatIconThinDuotone } from "../static/duotone/f.js";
import { FaceCowboyHatIconLight as FaceCowboyHatIconLightSharp, FaceCowboyHatIconRegular as FaceCowboyHatIconRegularSharp, FaceCowboyHatIconSolid as FaceCowboyHatIconSolidSharp, FaceCowboyHatIconThin as FaceCowboyHatIconThinSharp } from "../static/sharp/f.js";
import { FaceCowboyHatIconLight as FaceCowboyHatIconLightSharpDuotone, FaceCowboyHatIconRegular as FaceCowboyHatIconRegularSharpDuotone, FaceCowboyHatIconSolid as FaceCowboyHatIconSolidSharpDuotone, FaceCowboyHatIconThin as FaceCowboyHatIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceCowboyHatIconLightClassic,
    "regular": FaceCowboyHatIconRegularClassic,
    "solid": FaceCowboyHatIconSolidClassic,
    "thin": FaceCowboyHatIconThinClassic,
  },
  "duotone": {
    "default": FaceCowboyHatIconDefaultDuotone,
    "light": FaceCowboyHatIconLightDuotone,
    "regular": FaceCowboyHatIconRegularDuotone,
    "thin": FaceCowboyHatIconThinDuotone,
  },
  "sharp": {
    "light": FaceCowboyHatIconLightSharp,
    "regular": FaceCowboyHatIconRegularSharp,
    "solid": FaceCowboyHatIconSolidSharp,
    "thin": FaceCowboyHatIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceCowboyHatIconLightSharpDuotone,
    "regular": FaceCowboyHatIconRegularSharpDuotone,
    "solid": FaceCowboyHatIconSolidSharpDuotone,
    "thin": FaceCowboyHatIconThinSharpDuotone,
  },
};

export const FaceCowboyHatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
