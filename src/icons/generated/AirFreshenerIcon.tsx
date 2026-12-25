import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AirFreshenerIconLight as AirFreshenerIconLightClassic, AirFreshenerIconRegular as AirFreshenerIconRegularClassic, AirFreshenerIconSolid as AirFreshenerIconSolidClassic, AirFreshenerIconThin as AirFreshenerIconThinClassic } from "../static/classic/a.js";
import { AirFreshenerIconDefault as AirFreshenerIconDefaultDuotone, AirFreshenerIconLight as AirFreshenerIconLightDuotone, AirFreshenerIconRegular as AirFreshenerIconRegularDuotone, AirFreshenerIconThin as AirFreshenerIconThinDuotone } from "../static/duotone/a.js";
import { AirFreshenerIconLight as AirFreshenerIconLightSharp, AirFreshenerIconRegular as AirFreshenerIconRegularSharp, AirFreshenerIconSolid as AirFreshenerIconSolidSharp, AirFreshenerIconThin as AirFreshenerIconThinSharp } from "../static/sharp/a.js";
import { AirFreshenerIconLight as AirFreshenerIconLightSharpDuotone, AirFreshenerIconRegular as AirFreshenerIconRegularSharpDuotone, AirFreshenerIconSolid as AirFreshenerIconSolidSharpDuotone, AirFreshenerIconThin as AirFreshenerIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AirFreshenerIconLightClassic,
    "regular": AirFreshenerIconRegularClassic,
    "solid": AirFreshenerIconSolidClassic,
    "thin": AirFreshenerIconThinClassic,
  },
  "duotone": {
    "default": AirFreshenerIconDefaultDuotone,
    "light": AirFreshenerIconLightDuotone,
    "regular": AirFreshenerIconRegularDuotone,
    "thin": AirFreshenerIconThinDuotone,
  },
  "sharp": {
    "light": AirFreshenerIconLightSharp,
    "regular": AirFreshenerIconRegularSharp,
    "solid": AirFreshenerIconSolidSharp,
    "thin": AirFreshenerIconThinSharp,
  },
  "sharp-duotone": {
    "light": AirFreshenerIconLightSharpDuotone,
    "regular": AirFreshenerIconRegularSharpDuotone,
    "solid": AirFreshenerIconSolidSharpDuotone,
    "thin": AirFreshenerIconThinSharpDuotone,
  },
};

export const AirFreshenerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
