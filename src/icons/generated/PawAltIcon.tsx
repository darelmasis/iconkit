import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PawAltIconLight as PawAltIconLightClassic, PawAltIconRegular as PawAltIconRegularClassic, PawAltIconSolid as PawAltIconSolidClassic, PawAltIconThin as PawAltIconThinClassic } from "../static/classic/p.js";
import { PawAltIconDefault as PawAltIconDefaultDuotone, PawAltIconLight as PawAltIconLightDuotone, PawAltIconRegular as PawAltIconRegularDuotone, PawAltIconThin as PawAltIconThinDuotone } from "../static/duotone/p.js";
import { PawAltIconLight as PawAltIconLightSharp, PawAltIconRegular as PawAltIconRegularSharp, PawAltIconSolid as PawAltIconSolidSharp, PawAltIconThin as PawAltIconThinSharp } from "../static/sharp/p.js";
import { PawAltIconLight as PawAltIconLightSharpDuotone, PawAltIconRegular as PawAltIconRegularSharpDuotone, PawAltIconSolid as PawAltIconSolidSharpDuotone, PawAltIconThin as PawAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PawAltIconLightClassic,
    "regular": PawAltIconRegularClassic,
    "solid": PawAltIconSolidClassic,
    "thin": PawAltIconThinClassic,
  },
  "duotone": {
    "default": PawAltIconDefaultDuotone,
    "light": PawAltIconLightDuotone,
    "regular": PawAltIconRegularDuotone,
    "thin": PawAltIconThinDuotone,
  },
  "sharp": {
    "light": PawAltIconLightSharp,
    "regular": PawAltIconRegularSharp,
    "solid": PawAltIconSolidSharp,
    "thin": PawAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PawAltIconLightSharpDuotone,
    "regular": PawAltIconRegularSharpDuotone,
    "solid": PawAltIconSolidSharpDuotone,
    "thin": PawAltIconThinSharpDuotone,
  },
};

export const PawAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
