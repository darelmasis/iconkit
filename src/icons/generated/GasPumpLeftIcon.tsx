import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GasPumpLeftIconLight as GasPumpLeftIconLightClassic, GasPumpLeftIconRegular as GasPumpLeftIconRegularClassic, GasPumpLeftIconSolid as GasPumpLeftIconSolidClassic, GasPumpLeftIconThin as GasPumpLeftIconThinClassic } from "../static/classic/g.js";
import { GasPumpLeftIconDefault as GasPumpLeftIconDefaultDuotone, GasPumpLeftIconLight as GasPumpLeftIconLightDuotone, GasPumpLeftIconRegular as GasPumpLeftIconRegularDuotone, GasPumpLeftIconThin as GasPumpLeftIconThinDuotone } from "../static/duotone/g.js";
import { GasPumpLeftIconLight as GasPumpLeftIconLightSharp, GasPumpLeftIconRegular as GasPumpLeftIconRegularSharp, GasPumpLeftIconSolid as GasPumpLeftIconSolidSharp, GasPumpLeftIconThin as GasPumpLeftIconThinSharp } from "../static/sharp/g.js";
import { GasPumpLeftIconLight as GasPumpLeftIconLightSharpDuotone, GasPumpLeftIconRegular as GasPumpLeftIconRegularSharpDuotone, GasPumpLeftIconSolid as GasPumpLeftIconSolidSharpDuotone, GasPumpLeftIconThin as GasPumpLeftIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GasPumpLeftIconLightClassic,
    "regular": GasPumpLeftIconRegularClassic,
    "solid": GasPumpLeftIconSolidClassic,
    "thin": GasPumpLeftIconThinClassic,
  },
  "duotone": {
    "default": GasPumpLeftIconDefaultDuotone,
    "light": GasPumpLeftIconLightDuotone,
    "regular": GasPumpLeftIconRegularDuotone,
    "thin": GasPumpLeftIconThinDuotone,
  },
  "sharp": {
    "light": GasPumpLeftIconLightSharp,
    "regular": GasPumpLeftIconRegularSharp,
    "solid": GasPumpLeftIconSolidSharp,
    "thin": GasPumpLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": GasPumpLeftIconLightSharpDuotone,
    "regular": GasPumpLeftIconRegularSharpDuotone,
    "solid": GasPumpLeftIconSolidSharpDuotone,
    "thin": GasPumpLeftIconThinSharpDuotone,
  },
};

export const GasPumpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
