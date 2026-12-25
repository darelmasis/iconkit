import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonWaningGibbousInverseIconLight as MoonWaningGibbousInverseIconLightClassic, MoonWaningGibbousInverseIconRegular as MoonWaningGibbousInverseIconRegularClassic, MoonWaningGibbousInverseIconSolid as MoonWaningGibbousInverseIconSolidClassic, MoonWaningGibbousInverseIconThin as MoonWaningGibbousInverseIconThinClassic } from "../static/classic/m.js";
import { MoonWaningGibbousInverseIconDefault as MoonWaningGibbousInverseIconDefaultDuotone, MoonWaningGibbousInverseIconLight as MoonWaningGibbousInverseIconLightDuotone, MoonWaningGibbousInverseIconRegular as MoonWaningGibbousInverseIconRegularDuotone, MoonWaningGibbousInverseIconThin as MoonWaningGibbousInverseIconThinDuotone } from "../static/duotone/m.js";
import { MoonWaningGibbousInverseIconLight as MoonWaningGibbousInverseIconLightSharp, MoonWaningGibbousInverseIconRegular as MoonWaningGibbousInverseIconRegularSharp, MoonWaningGibbousInverseIconSolid as MoonWaningGibbousInverseIconSolidSharp, MoonWaningGibbousInverseIconThin as MoonWaningGibbousInverseIconThinSharp } from "../static/sharp/m.js";
import { MoonWaningGibbousInverseIconLight as MoonWaningGibbousInverseIconLightSharpDuotone, MoonWaningGibbousInverseIconRegular as MoonWaningGibbousInverseIconRegularSharpDuotone, MoonWaningGibbousInverseIconSolid as MoonWaningGibbousInverseIconSolidSharpDuotone, MoonWaningGibbousInverseIconThin as MoonWaningGibbousInverseIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonWaningGibbousInverseIconLightClassic,
    "regular": MoonWaningGibbousInverseIconRegularClassic,
    "solid": MoonWaningGibbousInverseIconSolidClassic,
    "thin": MoonWaningGibbousInverseIconThinClassic,
  },
  "duotone": {
    "default": MoonWaningGibbousInverseIconDefaultDuotone,
    "light": MoonWaningGibbousInverseIconLightDuotone,
    "regular": MoonWaningGibbousInverseIconRegularDuotone,
    "thin": MoonWaningGibbousInverseIconThinDuotone,
  },
  "sharp": {
    "light": MoonWaningGibbousInverseIconLightSharp,
    "regular": MoonWaningGibbousInverseIconRegularSharp,
    "solid": MoonWaningGibbousInverseIconSolidSharp,
    "thin": MoonWaningGibbousInverseIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonWaningGibbousInverseIconLightSharpDuotone,
    "regular": MoonWaningGibbousInverseIconRegularSharpDuotone,
    "solid": MoonWaningGibbousInverseIconSolidSharpDuotone,
    "thin": MoonWaningGibbousInverseIconThinSharpDuotone,
  },
};

export const MoonWaningGibbousInverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
