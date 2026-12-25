import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindTurbineIconLight as WindTurbineIconLightClassic, WindTurbineIconRegular as WindTurbineIconRegularClassic, WindTurbineIconSolid as WindTurbineIconSolidClassic, WindTurbineIconThin as WindTurbineIconThinClassic } from "../static/classic/w.js";
import { WindTurbineIconDefault as WindTurbineIconDefaultDuotone, WindTurbineIconLight as WindTurbineIconLightDuotone, WindTurbineIconRegular as WindTurbineIconRegularDuotone, WindTurbineIconThin as WindTurbineIconThinDuotone } from "../static/duotone/w.js";
import { WindTurbineIconLight as WindTurbineIconLightSharp, WindTurbineIconRegular as WindTurbineIconRegularSharp, WindTurbineIconSolid as WindTurbineIconSolidSharp, WindTurbineIconThin as WindTurbineIconThinSharp } from "../static/sharp/w.js";
import { WindTurbineIconLight as WindTurbineIconLightSharpDuotone, WindTurbineIconRegular as WindTurbineIconRegularSharpDuotone, WindTurbineIconSolid as WindTurbineIconSolidSharpDuotone, WindTurbineIconThin as WindTurbineIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindTurbineIconLightClassic,
    "regular": WindTurbineIconRegularClassic,
    "solid": WindTurbineIconSolidClassic,
    "thin": WindTurbineIconThinClassic,
  },
  "duotone": {
    "default": WindTurbineIconDefaultDuotone,
    "light": WindTurbineIconLightDuotone,
    "regular": WindTurbineIconRegularDuotone,
    "thin": WindTurbineIconThinDuotone,
  },
  "sharp": {
    "light": WindTurbineIconLightSharp,
    "regular": WindTurbineIconRegularSharp,
    "solid": WindTurbineIconSolidSharp,
    "thin": WindTurbineIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindTurbineIconLightSharpDuotone,
    "regular": WindTurbineIconRegularSharpDuotone,
    "solid": WindTurbineIconSolidSharpDuotone,
    "thin": WindTurbineIconThinSharpDuotone,
  },
};

export const WindTurbineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
