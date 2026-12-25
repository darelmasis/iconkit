import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DroneAltIconLight as DroneAltIconLightClassic, DroneAltIconRegular as DroneAltIconRegularClassic, DroneAltIconSolid as DroneAltIconSolidClassic, DroneAltIconThin as DroneAltIconThinClassic } from "../static/classic/d.js";
import { DroneAltIconDefault as DroneAltIconDefaultDuotone, DroneAltIconLight as DroneAltIconLightDuotone, DroneAltIconRegular as DroneAltIconRegularDuotone, DroneAltIconThin as DroneAltIconThinDuotone } from "../static/duotone/d.js";
import { DroneAltIconLight as DroneAltIconLightSharp, DroneAltIconRegular as DroneAltIconRegularSharp, DroneAltIconSolid as DroneAltIconSolidSharp, DroneAltIconThin as DroneAltIconThinSharp } from "../static/sharp/d.js";
import { DroneAltIconLight as DroneAltIconLightSharpDuotone, DroneAltIconRegular as DroneAltIconRegularSharpDuotone, DroneAltIconSolid as DroneAltIconSolidSharpDuotone, DroneAltIconThin as DroneAltIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DroneAltIconLightClassic,
    "regular": DroneAltIconRegularClassic,
    "solid": DroneAltIconSolidClassic,
    "thin": DroneAltIconThinClassic,
  },
  "duotone": {
    "default": DroneAltIconDefaultDuotone,
    "light": DroneAltIconLightDuotone,
    "regular": DroneAltIconRegularDuotone,
    "thin": DroneAltIconThinDuotone,
  },
  "sharp": {
    "light": DroneAltIconLightSharp,
    "regular": DroneAltIconRegularSharp,
    "solid": DroneAltIconSolidSharp,
    "thin": DroneAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": DroneAltIconLightSharpDuotone,
    "regular": DroneAltIconRegularSharpDuotone,
    "solid": DroneAltIconSolidSharpDuotone,
    "thin": DroneAltIconThinSharpDuotone,
  },
};

export const DroneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
