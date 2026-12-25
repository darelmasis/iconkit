import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TireRuggedIconLight as TireRuggedIconLightClassic, TireRuggedIconRegular as TireRuggedIconRegularClassic, TireRuggedIconSolid as TireRuggedIconSolidClassic, TireRuggedIconThin as TireRuggedIconThinClassic } from "../static/classic/t.js";
import { TireRuggedIconDefault as TireRuggedIconDefaultDuotone, TireRuggedIconLight as TireRuggedIconLightDuotone, TireRuggedIconRegular as TireRuggedIconRegularDuotone, TireRuggedIconThin as TireRuggedIconThinDuotone } from "../static/duotone/t.js";
import { TireRuggedIconLight as TireRuggedIconLightSharp, TireRuggedIconRegular as TireRuggedIconRegularSharp, TireRuggedIconSolid as TireRuggedIconSolidSharp, TireRuggedIconThin as TireRuggedIconThinSharp } from "../static/sharp/t.js";
import { TireRuggedIconLight as TireRuggedIconLightSharpDuotone, TireRuggedIconRegular as TireRuggedIconRegularSharpDuotone, TireRuggedIconSolid as TireRuggedIconSolidSharpDuotone, TireRuggedIconThin as TireRuggedIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TireRuggedIconLightClassic,
    "regular": TireRuggedIconRegularClassic,
    "solid": TireRuggedIconSolidClassic,
    "thin": TireRuggedIconThinClassic,
  },
  "duotone": {
    "default": TireRuggedIconDefaultDuotone,
    "light": TireRuggedIconLightDuotone,
    "regular": TireRuggedIconRegularDuotone,
    "thin": TireRuggedIconThinDuotone,
  },
  "sharp": {
    "light": TireRuggedIconLightSharp,
    "regular": TireRuggedIconRegularSharp,
    "solid": TireRuggedIconSolidSharp,
    "thin": TireRuggedIconThinSharp,
  },
  "sharp-duotone": {
    "light": TireRuggedIconLightSharpDuotone,
    "regular": TireRuggedIconRegularSharpDuotone,
    "solid": TireRuggedIconSolidSharpDuotone,
    "thin": TireRuggedIconThinSharpDuotone,
  },
};

export const TireRuggedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
