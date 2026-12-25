import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ElevatorIconLight as ElevatorIconLightClassic, ElevatorIconRegular as ElevatorIconRegularClassic, ElevatorIconSolid as ElevatorIconSolidClassic, ElevatorIconThin as ElevatorIconThinClassic } from "../static/classic/e.js";
import { ElevatorIconDefault as ElevatorIconDefaultDuotone, ElevatorIconLight as ElevatorIconLightDuotone, ElevatorIconRegular as ElevatorIconRegularDuotone, ElevatorIconThin as ElevatorIconThinDuotone } from "../static/duotone/e.js";
import { ElevatorIconLight as ElevatorIconLightSharp, ElevatorIconRegular as ElevatorIconRegularSharp, ElevatorIconSolid as ElevatorIconSolidSharp, ElevatorIconThin as ElevatorIconThinSharp } from "../static/sharp/e.js";
import { ElevatorIconLight as ElevatorIconLightSharpDuotone, ElevatorIconRegular as ElevatorIconRegularSharpDuotone, ElevatorIconSolid as ElevatorIconSolidSharpDuotone, ElevatorIconThin as ElevatorIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ElevatorIconLightClassic,
    "regular": ElevatorIconRegularClassic,
    "solid": ElevatorIconSolidClassic,
    "thin": ElevatorIconThinClassic,
  },
  "duotone": {
    "default": ElevatorIconDefaultDuotone,
    "light": ElevatorIconLightDuotone,
    "regular": ElevatorIconRegularDuotone,
    "thin": ElevatorIconThinDuotone,
  },
  "sharp": {
    "light": ElevatorIconLightSharp,
    "regular": ElevatorIconRegularSharp,
    "solid": ElevatorIconSolidSharp,
    "thin": ElevatorIconThinSharp,
  },
  "sharp-duotone": {
    "light": ElevatorIconLightSharpDuotone,
    "regular": ElevatorIconRegularSharpDuotone,
    "solid": ElevatorIconSolidSharpDuotone,
    "thin": ElevatorIconThinSharpDuotone,
  },
};

export const ElevatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
