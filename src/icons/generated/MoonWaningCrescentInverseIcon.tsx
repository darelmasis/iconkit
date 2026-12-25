import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonWaningCrescentInverseIconLight as MoonWaningCrescentInverseIconLightClassic, MoonWaningCrescentInverseIconRegular as MoonWaningCrescentInverseIconRegularClassic, MoonWaningCrescentInverseIconSolid as MoonWaningCrescentInverseIconSolidClassic, MoonWaningCrescentInverseIconThin as MoonWaningCrescentInverseIconThinClassic } from "../static/classic/m.js";
import { MoonWaningCrescentInverseIconDefault as MoonWaningCrescentInverseIconDefaultDuotone, MoonWaningCrescentInverseIconLight as MoonWaningCrescentInverseIconLightDuotone, MoonWaningCrescentInverseIconRegular as MoonWaningCrescentInverseIconRegularDuotone, MoonWaningCrescentInverseIconThin as MoonWaningCrescentInverseIconThinDuotone } from "../static/duotone/m.js";
import { MoonWaningCrescentInverseIconLight as MoonWaningCrescentInverseIconLightSharp, MoonWaningCrescentInverseIconRegular as MoonWaningCrescentInverseIconRegularSharp, MoonWaningCrescentInverseIconSolid as MoonWaningCrescentInverseIconSolidSharp, MoonWaningCrescentInverseIconThin as MoonWaningCrescentInverseIconThinSharp } from "../static/sharp/m.js";
import { MoonWaningCrescentInverseIconLight as MoonWaningCrescentInverseIconLightSharpDuotone, MoonWaningCrescentInverseIconRegular as MoonWaningCrescentInverseIconRegularSharpDuotone, MoonWaningCrescentInverseIconSolid as MoonWaningCrescentInverseIconSolidSharpDuotone, MoonWaningCrescentInverseIconThin as MoonWaningCrescentInverseIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonWaningCrescentInverseIconLightClassic,
    "regular": MoonWaningCrescentInverseIconRegularClassic,
    "solid": MoonWaningCrescentInverseIconSolidClassic,
    "thin": MoonWaningCrescentInverseIconThinClassic,
  },
  "duotone": {
    "default": MoonWaningCrescentInverseIconDefaultDuotone,
    "light": MoonWaningCrescentInverseIconLightDuotone,
    "regular": MoonWaningCrescentInverseIconRegularDuotone,
    "thin": MoonWaningCrescentInverseIconThinDuotone,
  },
  "sharp": {
    "light": MoonWaningCrescentInverseIconLightSharp,
    "regular": MoonWaningCrescentInverseIconRegularSharp,
    "solid": MoonWaningCrescentInverseIconSolidSharp,
    "thin": MoonWaningCrescentInverseIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonWaningCrescentInverseIconLightSharpDuotone,
    "regular": MoonWaningCrescentInverseIconRegularSharpDuotone,
    "solid": MoonWaningCrescentInverseIconSolidSharpDuotone,
    "thin": MoonWaningCrescentInverseIconThinSharpDuotone,
  },
};

export const MoonWaningCrescentInverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
