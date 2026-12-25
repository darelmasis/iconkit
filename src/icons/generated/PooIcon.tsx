import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PooIconLight as PooIconLightClassic, PooIconRegular as PooIconRegularClassic, PooIconSolid as PooIconSolidClassic, PooIconThin as PooIconThinClassic } from "../static/classic/p.js";
import { PooIconDefault as PooIconDefaultDuotone, PooIconLight as PooIconLightDuotone, PooIconRegular as PooIconRegularDuotone, PooIconThin as PooIconThinDuotone } from "../static/duotone/p.js";
import { PooIconLight as PooIconLightSharp, PooIconRegular as PooIconRegularSharp, PooIconSolid as PooIconSolidSharp, PooIconThin as PooIconThinSharp } from "../static/sharp/p.js";
import { PooIconLight as PooIconLightSharpDuotone, PooIconRegular as PooIconRegularSharpDuotone, PooIconSolid as PooIconSolidSharpDuotone, PooIconThin as PooIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PooIconLightClassic,
    "regular": PooIconRegularClassic,
    "solid": PooIconSolidClassic,
    "thin": PooIconThinClassic,
  },
  "duotone": {
    "default": PooIconDefaultDuotone,
    "light": PooIconLightDuotone,
    "regular": PooIconRegularDuotone,
    "thin": PooIconThinDuotone,
  },
  "sharp": {
    "light": PooIconLightSharp,
    "regular": PooIconRegularSharp,
    "solid": PooIconSolidSharp,
    "thin": PooIconThinSharp,
  },
  "sharp-duotone": {
    "light": PooIconLightSharpDuotone,
    "regular": PooIconRegularSharpDuotone,
    "solid": PooIconSolidSharpDuotone,
    "thin": PooIconThinSharpDuotone,
  },
};

export const PooIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
