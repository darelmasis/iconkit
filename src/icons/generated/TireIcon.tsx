import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TireIconLight as TireIconLightClassic, TireIconRegular as TireIconRegularClassic, TireIconSolid as TireIconSolidClassic, TireIconThin as TireIconThinClassic } from "../static/classic/t.js";
import { TireIconDefault as TireIconDefaultDuotone, TireIconLight as TireIconLightDuotone, TireIconRegular as TireIconRegularDuotone, TireIconThin as TireIconThinDuotone } from "../static/duotone/t.js";
import { TireIconLight as TireIconLightSharp, TireIconRegular as TireIconRegularSharp, TireIconSolid as TireIconSolidSharp, TireIconThin as TireIconThinSharp } from "../static/sharp/t.js";
import { TireIconLight as TireIconLightSharpDuotone, TireIconRegular as TireIconRegularSharpDuotone, TireIconSolid as TireIconSolidSharpDuotone, TireIconThin as TireIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TireIconLightClassic,
    "regular": TireIconRegularClassic,
    "solid": TireIconSolidClassic,
    "thin": TireIconThinClassic,
  },
  "duotone": {
    "default": TireIconDefaultDuotone,
    "light": TireIconLightDuotone,
    "regular": TireIconRegularDuotone,
    "thin": TireIconThinDuotone,
  },
  "sharp": {
    "light": TireIconLightSharp,
    "regular": TireIconRegularSharp,
    "solid": TireIconSolidSharp,
    "thin": TireIconThinSharp,
  },
  "sharp-duotone": {
    "light": TireIconLightSharpDuotone,
    "regular": TireIconRegularSharpDuotone,
    "solid": TireIconSolidSharpDuotone,
    "thin": TireIconThinSharpDuotone,
  },
};

export const TireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
