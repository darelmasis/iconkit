import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeaceIconLight as PeaceIconLightClassic, PeaceIconRegular as PeaceIconRegularClassic, PeaceIconSolid as PeaceIconSolidClassic, PeaceIconThin as PeaceIconThinClassic } from "../static/classic/p.js";
import { PeaceIconDefault as PeaceIconDefaultDuotone, PeaceIconLight as PeaceIconLightDuotone, PeaceIconRegular as PeaceIconRegularDuotone, PeaceIconThin as PeaceIconThinDuotone } from "../static/duotone/p.js";
import { PeaceIconLight as PeaceIconLightSharp, PeaceIconRegular as PeaceIconRegularSharp, PeaceIconSolid as PeaceIconSolidSharp, PeaceIconThin as PeaceIconThinSharp } from "../static/sharp/p.js";
import { PeaceIconLight as PeaceIconLightSharpDuotone, PeaceIconRegular as PeaceIconRegularSharpDuotone, PeaceIconSolid as PeaceIconSolidSharpDuotone, PeaceIconThin as PeaceIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeaceIconLightClassic,
    "regular": PeaceIconRegularClassic,
    "solid": PeaceIconSolidClassic,
    "thin": PeaceIconThinClassic,
  },
  "duotone": {
    "default": PeaceIconDefaultDuotone,
    "light": PeaceIconLightDuotone,
    "regular": PeaceIconRegularDuotone,
    "thin": PeaceIconThinDuotone,
  },
  "sharp": {
    "light": PeaceIconLightSharp,
    "regular": PeaceIconRegularSharp,
    "solid": PeaceIconSolidSharp,
    "thin": PeaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeaceIconLightSharpDuotone,
    "regular": PeaceIconRegularSharpDuotone,
    "solid": PeaceIconSolidSharpDuotone,
    "thin": PeaceIconThinSharpDuotone,
  },
};

export const PeaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
