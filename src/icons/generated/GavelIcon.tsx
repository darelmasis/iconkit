import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GavelIconLight as GavelIconLightClassic, GavelIconRegular as GavelIconRegularClassic, GavelIconSolid as GavelIconSolidClassic, GavelIconThin as GavelIconThinClassic } from "../static/classic/g.js";
import { GavelIconDefault as GavelIconDefaultDuotone, GavelIconLight as GavelIconLightDuotone, GavelIconRegular as GavelIconRegularDuotone, GavelIconThin as GavelIconThinDuotone } from "../static/duotone/g.js";
import { GavelIconLight as GavelIconLightSharp, GavelIconRegular as GavelIconRegularSharp, GavelIconSolid as GavelIconSolidSharp, GavelIconThin as GavelIconThinSharp } from "../static/sharp/g.js";
import { GavelIconLight as GavelIconLightSharpDuotone, GavelIconRegular as GavelIconRegularSharpDuotone, GavelIconSolid as GavelIconSolidSharpDuotone, GavelIconThin as GavelIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GavelIconLightClassic,
    "regular": GavelIconRegularClassic,
    "solid": GavelIconSolidClassic,
    "thin": GavelIconThinClassic,
  },
  "duotone": {
    "default": GavelIconDefaultDuotone,
    "light": GavelIconLightDuotone,
    "regular": GavelIconRegularDuotone,
    "thin": GavelIconThinDuotone,
  },
  "sharp": {
    "light": GavelIconLightSharp,
    "regular": GavelIconRegularSharp,
    "solid": GavelIconSolidSharp,
    "thin": GavelIconThinSharp,
  },
  "sharp-duotone": {
    "light": GavelIconLightSharpDuotone,
    "regular": GavelIconRegularSharpDuotone,
    "solid": GavelIconSolidSharpDuotone,
    "thin": GavelIconThinSharpDuotone,
  },
};

export const GavelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
