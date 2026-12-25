import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SteeringWheelIconLight as SteeringWheelIconLightClassic, SteeringWheelIconRegular as SteeringWheelIconRegularClassic, SteeringWheelIconSolid as SteeringWheelIconSolidClassic, SteeringWheelIconThin as SteeringWheelIconThinClassic } from "../static/classic/s.js";
import { SteeringWheelIconDefault as SteeringWheelIconDefaultDuotone, SteeringWheelIconLight as SteeringWheelIconLightDuotone, SteeringWheelIconRegular as SteeringWheelIconRegularDuotone, SteeringWheelIconThin as SteeringWheelIconThinDuotone } from "../static/duotone/s.js";
import { SteeringWheelIconLight as SteeringWheelIconLightSharp, SteeringWheelIconRegular as SteeringWheelIconRegularSharp, SteeringWheelIconSolid as SteeringWheelIconSolidSharp, SteeringWheelIconThin as SteeringWheelIconThinSharp } from "../static/sharp/s.js";
import { SteeringWheelIconLight as SteeringWheelIconLightSharpDuotone, SteeringWheelIconRegular as SteeringWheelIconRegularSharpDuotone, SteeringWheelIconSolid as SteeringWheelIconSolidSharpDuotone, SteeringWheelIconThin as SteeringWheelIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SteeringWheelIconLightClassic,
    "regular": SteeringWheelIconRegularClassic,
    "solid": SteeringWheelIconSolidClassic,
    "thin": SteeringWheelIconThinClassic,
  },
  "duotone": {
    "default": SteeringWheelIconDefaultDuotone,
    "light": SteeringWheelIconLightDuotone,
    "regular": SteeringWheelIconRegularDuotone,
    "thin": SteeringWheelIconThinDuotone,
  },
  "sharp": {
    "light": SteeringWheelIconLightSharp,
    "regular": SteeringWheelIconRegularSharp,
    "solid": SteeringWheelIconSolidSharp,
    "thin": SteeringWheelIconThinSharp,
  },
  "sharp-duotone": {
    "light": SteeringWheelIconLightSharpDuotone,
    "regular": SteeringWheelIconRegularSharpDuotone,
    "solid": SteeringWheelIconSolidSharpDuotone,
    "thin": SteeringWheelIconThinSharpDuotone,
  },
};

export const SteeringWheelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
