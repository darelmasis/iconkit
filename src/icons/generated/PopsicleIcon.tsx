import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PopsicleIconLight as PopsicleIconLightClassic, PopsicleIconRegular as PopsicleIconRegularClassic, PopsicleIconSolid as PopsicleIconSolidClassic, PopsicleIconThin as PopsicleIconThinClassic } from "../static/classic/p.js";
import { PopsicleIconDefault as PopsicleIconDefaultDuotone, PopsicleIconLight as PopsicleIconLightDuotone, PopsicleIconRegular as PopsicleIconRegularDuotone, PopsicleIconThin as PopsicleIconThinDuotone } from "../static/duotone/p.js";
import { PopsicleIconLight as PopsicleIconLightSharp, PopsicleIconRegular as PopsicleIconRegularSharp, PopsicleIconSolid as PopsicleIconSolidSharp, PopsicleIconThin as PopsicleIconThinSharp } from "../static/sharp/p.js";
import { PopsicleIconLight as PopsicleIconLightSharpDuotone, PopsicleIconRegular as PopsicleIconRegularSharpDuotone, PopsicleIconSolid as PopsicleIconSolidSharpDuotone, PopsicleIconThin as PopsicleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PopsicleIconLightClassic,
    "regular": PopsicleIconRegularClassic,
    "solid": PopsicleIconSolidClassic,
    "thin": PopsicleIconThinClassic,
  },
  "duotone": {
    "default": PopsicleIconDefaultDuotone,
    "light": PopsicleIconLightDuotone,
    "regular": PopsicleIconRegularDuotone,
    "thin": PopsicleIconThinDuotone,
  },
  "sharp": {
    "light": PopsicleIconLightSharp,
    "regular": PopsicleIconRegularSharp,
    "solid": PopsicleIconSolidSharp,
    "thin": PopsicleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PopsicleIconLightSharpDuotone,
    "regular": PopsicleIconRegularSharpDuotone,
    "solid": PopsicleIconSolidSharpDuotone,
    "thin": PopsicleIconThinSharpDuotone,
  },
};

export const PopsicleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
