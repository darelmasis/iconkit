import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PumpkinIconLight as PumpkinIconLightClassic, PumpkinIconRegular as PumpkinIconRegularClassic, PumpkinIconSolid as PumpkinIconSolidClassic, PumpkinIconThin as PumpkinIconThinClassic } from "../static/classic/p.js";
import { PumpkinIconDefault as PumpkinIconDefaultDuotone, PumpkinIconLight as PumpkinIconLightDuotone, PumpkinIconRegular as PumpkinIconRegularDuotone, PumpkinIconThin as PumpkinIconThinDuotone } from "../static/duotone/p.js";
import { PumpkinIconLight as PumpkinIconLightSharp, PumpkinIconRegular as PumpkinIconRegularSharp, PumpkinIconSolid as PumpkinIconSolidSharp, PumpkinIconThin as PumpkinIconThinSharp } from "../static/sharp/p.js";
import { PumpkinIconLight as PumpkinIconLightSharpDuotone, PumpkinIconRegular as PumpkinIconRegularSharpDuotone, PumpkinIconSolid as PumpkinIconSolidSharpDuotone, PumpkinIconThin as PumpkinIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PumpkinIconLightClassic,
    "regular": PumpkinIconRegularClassic,
    "solid": PumpkinIconSolidClassic,
    "thin": PumpkinIconThinClassic,
  },
  "duotone": {
    "default": PumpkinIconDefaultDuotone,
    "light": PumpkinIconLightDuotone,
    "regular": PumpkinIconRegularDuotone,
    "thin": PumpkinIconThinDuotone,
  },
  "sharp": {
    "light": PumpkinIconLightSharp,
    "regular": PumpkinIconRegularSharp,
    "solid": PumpkinIconSolidSharp,
    "thin": PumpkinIconThinSharp,
  },
  "sharp-duotone": {
    "light": PumpkinIconLightSharpDuotone,
    "regular": PumpkinIconRegularSharpDuotone,
    "solid": PumpkinIconSolidSharpDuotone,
    "thin": PumpkinIconThinSharpDuotone,
  },
};

export const PumpkinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
