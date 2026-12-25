import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSalutingIconLight as FaceSalutingIconLightClassic, FaceSalutingIconRegular as FaceSalutingIconRegularClassic, FaceSalutingIconSolid as FaceSalutingIconSolidClassic, FaceSalutingIconThin as FaceSalutingIconThinClassic } from "../static/classic/f.js";
import { FaceSalutingIconDefault as FaceSalutingIconDefaultDuotone, FaceSalutingIconLight as FaceSalutingIconLightDuotone, FaceSalutingIconRegular as FaceSalutingIconRegularDuotone, FaceSalutingIconThin as FaceSalutingIconThinDuotone } from "../static/duotone/f.js";
import { FaceSalutingIconLight as FaceSalutingIconLightSharp, FaceSalutingIconRegular as FaceSalutingIconRegularSharp, FaceSalutingIconSolid as FaceSalutingIconSolidSharp, FaceSalutingIconThin as FaceSalutingIconThinSharp } from "../static/sharp/f.js";
import { FaceSalutingIconLight as FaceSalutingIconLightSharpDuotone, FaceSalutingIconRegular as FaceSalutingIconRegularSharpDuotone, FaceSalutingIconSolid as FaceSalutingIconSolidSharpDuotone, FaceSalutingIconThin as FaceSalutingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSalutingIconLightClassic,
    "regular": FaceSalutingIconRegularClassic,
    "solid": FaceSalutingIconSolidClassic,
    "thin": FaceSalutingIconThinClassic,
  },
  "duotone": {
    "default": FaceSalutingIconDefaultDuotone,
    "light": FaceSalutingIconLightDuotone,
    "regular": FaceSalutingIconRegularDuotone,
    "thin": FaceSalutingIconThinDuotone,
  },
  "sharp": {
    "light": FaceSalutingIconLightSharp,
    "regular": FaceSalutingIconRegularSharp,
    "solid": FaceSalutingIconSolidSharp,
    "thin": FaceSalutingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSalutingIconLightSharpDuotone,
    "regular": FaceSalutingIconRegularSharpDuotone,
    "solid": FaceSalutingIconSolidSharpDuotone,
    "thin": FaceSalutingIconThinSharpDuotone,
  },
};

export const FaceSalutingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
