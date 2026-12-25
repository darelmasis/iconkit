import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonWaningCrescentIconLight as MoonWaningCrescentIconLightClassic, MoonWaningCrescentIconRegular as MoonWaningCrescentIconRegularClassic, MoonWaningCrescentIconSolid as MoonWaningCrescentIconSolidClassic, MoonWaningCrescentIconThin as MoonWaningCrescentIconThinClassic } from "../static/classic/m.js";
import { MoonWaningCrescentIconDefault as MoonWaningCrescentIconDefaultDuotone, MoonWaningCrescentIconLight as MoonWaningCrescentIconLightDuotone, MoonWaningCrescentIconRegular as MoonWaningCrescentIconRegularDuotone, MoonWaningCrescentIconThin as MoonWaningCrescentIconThinDuotone } from "../static/duotone/m.js";
import { MoonWaningCrescentIconLight as MoonWaningCrescentIconLightSharp, MoonWaningCrescentIconRegular as MoonWaningCrescentIconRegularSharp, MoonWaningCrescentIconSolid as MoonWaningCrescentIconSolidSharp, MoonWaningCrescentIconThin as MoonWaningCrescentIconThinSharp } from "../static/sharp/m.js";
import { MoonWaningCrescentIconLight as MoonWaningCrescentIconLightSharpDuotone, MoonWaningCrescentIconRegular as MoonWaningCrescentIconRegularSharpDuotone, MoonWaningCrescentIconSolid as MoonWaningCrescentIconSolidSharpDuotone, MoonWaningCrescentIconThin as MoonWaningCrescentIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonWaningCrescentIconLightClassic,
    "regular": MoonWaningCrescentIconRegularClassic,
    "solid": MoonWaningCrescentIconSolidClassic,
    "thin": MoonWaningCrescentIconThinClassic,
  },
  "duotone": {
    "default": MoonWaningCrescentIconDefaultDuotone,
    "light": MoonWaningCrescentIconLightDuotone,
    "regular": MoonWaningCrescentIconRegularDuotone,
    "thin": MoonWaningCrescentIconThinDuotone,
  },
  "sharp": {
    "light": MoonWaningCrescentIconLightSharp,
    "regular": MoonWaningCrescentIconRegularSharp,
    "solid": MoonWaningCrescentIconSolidSharp,
    "thin": MoonWaningCrescentIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonWaningCrescentIconLightSharpDuotone,
    "regular": MoonWaningCrescentIconRegularSharpDuotone,
    "solid": MoonWaningCrescentIconSolidSharpDuotone,
    "thin": MoonWaningCrescentIconThinSharpDuotone,
  },
};

export const MoonWaningCrescentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
