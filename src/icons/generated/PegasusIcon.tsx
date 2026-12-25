import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PegasusIconLight as PegasusIconLightClassic, PegasusIconRegular as PegasusIconRegularClassic, PegasusIconSolid as PegasusIconSolidClassic, PegasusIconThin as PegasusIconThinClassic } from "../static/classic/p.js";
import { PegasusIconDefault as PegasusIconDefaultDuotone, PegasusIconLight as PegasusIconLightDuotone, PegasusIconRegular as PegasusIconRegularDuotone, PegasusIconThin as PegasusIconThinDuotone } from "../static/duotone/p.js";
import { PegasusIconLight as PegasusIconLightSharp, PegasusIconRegular as PegasusIconRegularSharp, PegasusIconSolid as PegasusIconSolidSharp, PegasusIconThin as PegasusIconThinSharp } from "../static/sharp/p.js";
import { PegasusIconLight as PegasusIconLightSharpDuotone, PegasusIconRegular as PegasusIconRegularSharpDuotone, PegasusIconSolid as PegasusIconSolidSharpDuotone, PegasusIconThin as PegasusIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PegasusIconLightClassic,
    "regular": PegasusIconRegularClassic,
    "solid": PegasusIconSolidClassic,
    "thin": PegasusIconThinClassic,
  },
  "duotone": {
    "default": PegasusIconDefaultDuotone,
    "light": PegasusIconLightDuotone,
    "regular": PegasusIconRegularDuotone,
    "thin": PegasusIconThinDuotone,
  },
  "sharp": {
    "light": PegasusIconLightSharp,
    "regular": PegasusIconRegularSharp,
    "solid": PegasusIconSolidSharp,
    "thin": PegasusIconThinSharp,
  },
  "sharp-duotone": {
    "light": PegasusIconLightSharpDuotone,
    "regular": PegasusIconRegularSharpDuotone,
    "solid": PegasusIconSolidSharpDuotone,
    "thin": PegasusIconThinSharpDuotone,
  },
};

export const PegasusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
