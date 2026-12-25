import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GasPumpRightIconLight as GasPumpRightIconLightClassic, GasPumpRightIconRegular as GasPumpRightIconRegularClassic, GasPumpRightIconSolid as GasPumpRightIconSolidClassic, GasPumpRightIconThin as GasPumpRightIconThinClassic } from "../static/classic/g.js";
import { GasPumpRightIconDefault as GasPumpRightIconDefaultDuotone, GasPumpRightIconLight as GasPumpRightIconLightDuotone, GasPumpRightIconRegular as GasPumpRightIconRegularDuotone, GasPumpRightIconThin as GasPumpRightIconThinDuotone } from "../static/duotone/g.js";
import { GasPumpRightIconLight as GasPumpRightIconLightSharp, GasPumpRightIconRegular as GasPumpRightIconRegularSharp, GasPumpRightIconSolid as GasPumpRightIconSolidSharp, GasPumpRightIconThin as GasPumpRightIconThinSharp } from "../static/sharp/g.js";
import { GasPumpRightIconLight as GasPumpRightIconLightSharpDuotone, GasPumpRightIconRegular as GasPumpRightIconRegularSharpDuotone, GasPumpRightIconSolid as GasPumpRightIconSolidSharpDuotone, GasPumpRightIconThin as GasPumpRightIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GasPumpRightIconLightClassic,
    "regular": GasPumpRightIconRegularClassic,
    "solid": GasPumpRightIconSolidClassic,
    "thin": GasPumpRightIconThinClassic,
  },
  "duotone": {
    "default": GasPumpRightIconDefaultDuotone,
    "light": GasPumpRightIconLightDuotone,
    "regular": GasPumpRightIconRegularDuotone,
    "thin": GasPumpRightIconThinDuotone,
  },
  "sharp": {
    "light": GasPumpRightIconLightSharp,
    "regular": GasPumpRightIconRegularSharp,
    "solid": GasPumpRightIconSolidSharp,
    "thin": GasPumpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": GasPumpRightIconLightSharpDuotone,
    "regular": GasPumpRightIconRegularSharpDuotone,
    "solid": GasPumpRightIconSolidSharpDuotone,
    "thin": GasPumpRightIconThinSharpDuotone,
  },
};

export const GasPumpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
