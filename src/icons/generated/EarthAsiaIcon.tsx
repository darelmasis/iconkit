import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarthAsiaIconLight as EarthAsiaIconLightClassic, EarthAsiaIconRegular as EarthAsiaIconRegularClassic, EarthAsiaIconSolid as EarthAsiaIconSolidClassic, EarthAsiaIconThin as EarthAsiaIconThinClassic } from "../static/classic/e.js";
import { EarthAsiaIconDefault as EarthAsiaIconDefaultDuotone, EarthAsiaIconLight as EarthAsiaIconLightDuotone, EarthAsiaIconRegular as EarthAsiaIconRegularDuotone, EarthAsiaIconThin as EarthAsiaIconThinDuotone } from "../static/duotone/e.js";
import { EarthAsiaIconLight as EarthAsiaIconLightSharp, EarthAsiaIconRegular as EarthAsiaIconRegularSharp, EarthAsiaIconSolid as EarthAsiaIconSolidSharp, EarthAsiaIconThin as EarthAsiaIconThinSharp } from "../static/sharp/e.js";
import { EarthAsiaIconLight as EarthAsiaIconLightSharpDuotone, EarthAsiaIconRegular as EarthAsiaIconRegularSharpDuotone, EarthAsiaIconSolid as EarthAsiaIconSolidSharpDuotone, EarthAsiaIconThin as EarthAsiaIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarthAsiaIconLightClassic,
    "regular": EarthAsiaIconRegularClassic,
    "solid": EarthAsiaIconSolidClassic,
    "thin": EarthAsiaIconThinClassic,
  },
  "duotone": {
    "default": EarthAsiaIconDefaultDuotone,
    "light": EarthAsiaIconLightDuotone,
    "regular": EarthAsiaIconRegularDuotone,
    "thin": EarthAsiaIconThinDuotone,
  },
  "sharp": {
    "light": EarthAsiaIconLightSharp,
    "regular": EarthAsiaIconRegularSharp,
    "solid": EarthAsiaIconSolidSharp,
    "thin": EarthAsiaIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarthAsiaIconLightSharpDuotone,
    "regular": EarthAsiaIconRegularSharpDuotone,
    "solid": EarthAsiaIconSolidSharpDuotone,
    "thin": EarthAsiaIconThinSharpDuotone,
  },
};

export const EarthAsiaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
