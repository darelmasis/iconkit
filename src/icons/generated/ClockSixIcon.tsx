import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockSixIconLight as ClockSixIconLightClassic, ClockSixIconRegular as ClockSixIconRegularClassic, ClockSixIconSolid as ClockSixIconSolidClassic, ClockSixIconThin as ClockSixIconThinClassic } from "../static/classic/c.js";
import { ClockSixIconDefault as ClockSixIconDefaultDuotone, ClockSixIconLight as ClockSixIconLightDuotone, ClockSixIconRegular as ClockSixIconRegularDuotone, ClockSixIconThin as ClockSixIconThinDuotone } from "../static/duotone/c.js";
import { ClockSixIconLight as ClockSixIconLightSharp, ClockSixIconRegular as ClockSixIconRegularSharp, ClockSixIconSolid as ClockSixIconSolidSharp, ClockSixIconThin as ClockSixIconThinSharp } from "../static/sharp/c.js";
import { ClockSixIconLight as ClockSixIconLightSharpDuotone, ClockSixIconRegular as ClockSixIconRegularSharpDuotone, ClockSixIconSolid as ClockSixIconSolidSharpDuotone, ClockSixIconThin as ClockSixIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockSixIconLightClassic,
    "regular": ClockSixIconRegularClassic,
    "solid": ClockSixIconSolidClassic,
    "thin": ClockSixIconThinClassic,
  },
  "duotone": {
    "default": ClockSixIconDefaultDuotone,
    "light": ClockSixIconLightDuotone,
    "regular": ClockSixIconRegularDuotone,
    "thin": ClockSixIconThinDuotone,
  },
  "sharp": {
    "light": ClockSixIconLightSharp,
    "regular": ClockSixIconRegularSharp,
    "solid": ClockSixIconSolidSharp,
    "thin": ClockSixIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockSixIconLightSharpDuotone,
    "regular": ClockSixIconRegularSharpDuotone,
    "solid": ClockSixIconSolidSharpDuotone,
    "thin": ClockSixIconThinSharpDuotone,
  },
};

export const ClockSixIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
