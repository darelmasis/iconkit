import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GasPumpIconLight as GasPumpIconLightClassic, GasPumpIconRegular as GasPumpIconRegularClassic, GasPumpIconSolid as GasPumpIconSolidClassic, GasPumpIconThin as GasPumpIconThinClassic } from "../static/classic/g.js";
import { GasPumpIconDefault as GasPumpIconDefaultDuotone, GasPumpIconLight as GasPumpIconLightDuotone, GasPumpIconRegular as GasPumpIconRegularDuotone, GasPumpIconThin as GasPumpIconThinDuotone } from "../static/duotone/g.js";
import { GasPumpIconLight as GasPumpIconLightSharp, GasPumpIconRegular as GasPumpIconRegularSharp, GasPumpIconSolid as GasPumpIconSolidSharp, GasPumpIconThin as GasPumpIconThinSharp } from "../static/sharp/g.js";
import { GasPumpIconLight as GasPumpIconLightSharpDuotone, GasPumpIconRegular as GasPumpIconRegularSharpDuotone, GasPumpIconSolid as GasPumpIconSolidSharpDuotone, GasPumpIconThin as GasPumpIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GasPumpIconLightClassic,
    "regular": GasPumpIconRegularClassic,
    "solid": GasPumpIconSolidClassic,
    "thin": GasPumpIconThinClassic,
  },
  "duotone": {
    "default": GasPumpIconDefaultDuotone,
    "light": GasPumpIconLightDuotone,
    "regular": GasPumpIconRegularDuotone,
    "thin": GasPumpIconThinDuotone,
  },
  "sharp": {
    "light": GasPumpIconLightSharp,
    "regular": GasPumpIconRegularSharp,
    "solid": GasPumpIconSolidSharp,
    "thin": GasPumpIconThinSharp,
  },
  "sharp-duotone": {
    "light": GasPumpIconLightSharpDuotone,
    "regular": GasPumpIconRegularSharpDuotone,
    "solid": GasPumpIconSolidSharpDuotone,
    "thin": GasPumpIconThinSharpDuotone,
  },
};

export const GasPumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
