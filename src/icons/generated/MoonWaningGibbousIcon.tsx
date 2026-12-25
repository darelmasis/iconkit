import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonWaningGibbousIconLight as MoonWaningGibbousIconLightClassic, MoonWaningGibbousIconRegular as MoonWaningGibbousIconRegularClassic, MoonWaningGibbousIconSolid as MoonWaningGibbousIconSolidClassic, MoonWaningGibbousIconThin as MoonWaningGibbousIconThinClassic } from "../static/classic/m.js";
import { MoonWaningGibbousIconDefault as MoonWaningGibbousIconDefaultDuotone, MoonWaningGibbousIconLight as MoonWaningGibbousIconLightDuotone, MoonWaningGibbousIconRegular as MoonWaningGibbousIconRegularDuotone, MoonWaningGibbousIconThin as MoonWaningGibbousIconThinDuotone } from "../static/duotone/m.js";
import { MoonWaningGibbousIconLight as MoonWaningGibbousIconLightSharp, MoonWaningGibbousIconRegular as MoonWaningGibbousIconRegularSharp, MoonWaningGibbousIconSolid as MoonWaningGibbousIconSolidSharp, MoonWaningGibbousIconThin as MoonWaningGibbousIconThinSharp } from "../static/sharp/m.js";
import { MoonWaningGibbousIconLight as MoonWaningGibbousIconLightSharpDuotone, MoonWaningGibbousIconRegular as MoonWaningGibbousIconRegularSharpDuotone, MoonWaningGibbousIconSolid as MoonWaningGibbousIconSolidSharpDuotone, MoonWaningGibbousIconThin as MoonWaningGibbousIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonWaningGibbousIconLightClassic,
    "regular": MoonWaningGibbousIconRegularClassic,
    "solid": MoonWaningGibbousIconSolidClassic,
    "thin": MoonWaningGibbousIconThinClassic,
  },
  "duotone": {
    "default": MoonWaningGibbousIconDefaultDuotone,
    "light": MoonWaningGibbousIconLightDuotone,
    "regular": MoonWaningGibbousIconRegularDuotone,
    "thin": MoonWaningGibbousIconThinDuotone,
  },
  "sharp": {
    "light": MoonWaningGibbousIconLightSharp,
    "regular": MoonWaningGibbousIconRegularSharp,
    "solid": MoonWaningGibbousIconSolidSharp,
    "thin": MoonWaningGibbousIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonWaningGibbousIconLightSharpDuotone,
    "regular": MoonWaningGibbousIconRegularSharpDuotone,
    "solid": MoonWaningGibbousIconSolidSharpDuotone,
    "thin": MoonWaningGibbousIconThinSharpDuotone,
  },
};

export const MoonWaningGibbousIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
