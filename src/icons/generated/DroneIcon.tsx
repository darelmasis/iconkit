import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DroneIconLight as DroneIconLightClassic, DroneIconRegular as DroneIconRegularClassic, DroneIconSolid as DroneIconSolidClassic, DroneIconThin as DroneIconThinClassic } from "../static/classic/d.js";
import { DroneIconDefault as DroneIconDefaultDuotone, DroneIconLight as DroneIconLightDuotone, DroneIconRegular as DroneIconRegularDuotone, DroneIconThin as DroneIconThinDuotone } from "../static/duotone/d.js";
import { DroneIconLight as DroneIconLightSharp, DroneIconRegular as DroneIconRegularSharp, DroneIconSolid as DroneIconSolidSharp, DroneIconThin as DroneIconThinSharp } from "../static/sharp/d.js";
import { DroneIconLight as DroneIconLightSharpDuotone, DroneIconRegular as DroneIconRegularSharpDuotone, DroneIconSolid as DroneIconSolidSharpDuotone, DroneIconThin as DroneIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DroneIconLightClassic,
    "regular": DroneIconRegularClassic,
    "solid": DroneIconSolidClassic,
    "thin": DroneIconThinClassic,
  },
  "duotone": {
    "default": DroneIconDefaultDuotone,
    "light": DroneIconLightDuotone,
    "regular": DroneIconRegularDuotone,
    "thin": DroneIconThinDuotone,
  },
  "sharp": {
    "light": DroneIconLightSharp,
    "regular": DroneIconRegularSharp,
    "solid": DroneIconSolidSharp,
    "thin": DroneIconThinSharp,
  },
  "sharp-duotone": {
    "light": DroneIconLightSharpDuotone,
    "regular": DroneIconRegularSharpDuotone,
    "solid": DroneIconSolidSharpDuotone,
    "thin": DroneIconThinSharpDuotone,
  },
};

export const DroneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
