import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeachIconLight as PeachIconLightClassic, PeachIconRegular as PeachIconRegularClassic, PeachIconSolid as PeachIconSolidClassic, PeachIconThin as PeachIconThinClassic } from "../static/classic/p.js";
import { PeachIconDefault as PeachIconDefaultDuotone, PeachIconLight as PeachIconLightDuotone, PeachIconRegular as PeachIconRegularDuotone, PeachIconThin as PeachIconThinDuotone } from "../static/duotone/p.js";
import { PeachIconLight as PeachIconLightSharp, PeachIconRegular as PeachIconRegularSharp, PeachIconSolid as PeachIconSolidSharp, PeachIconThin as PeachIconThinSharp } from "../static/sharp/p.js";
import { PeachIconLight as PeachIconLightSharpDuotone, PeachIconRegular as PeachIconRegularSharpDuotone, PeachIconSolid as PeachIconSolidSharpDuotone, PeachIconThin as PeachIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeachIconLightClassic,
    "regular": PeachIconRegularClassic,
    "solid": PeachIconSolidClassic,
    "thin": PeachIconThinClassic,
  },
  "duotone": {
    "default": PeachIconDefaultDuotone,
    "light": PeachIconLightDuotone,
    "regular": PeachIconRegularDuotone,
    "thin": PeachIconThinDuotone,
  },
  "sharp": {
    "light": PeachIconLightSharp,
    "regular": PeachIconRegularSharp,
    "solid": PeachIconSolidSharp,
    "thin": PeachIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeachIconLightSharpDuotone,
    "regular": PeachIconRegularSharpDuotone,
    "solid": PeachIconSolidSharpDuotone,
    "thin": PeachIconThinSharpDuotone,
  },
};

export const PeachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
