import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockNineIconLight as ClockNineIconLightClassic, ClockNineIconRegular as ClockNineIconRegularClassic, ClockNineIconSolid as ClockNineIconSolidClassic, ClockNineIconThin as ClockNineIconThinClassic } from "../static/classic/c.js";
import { ClockNineIconDefault as ClockNineIconDefaultDuotone, ClockNineIconLight as ClockNineIconLightDuotone, ClockNineIconRegular as ClockNineIconRegularDuotone, ClockNineIconThin as ClockNineIconThinDuotone } from "../static/duotone/c.js";
import { ClockNineIconLight as ClockNineIconLightSharp, ClockNineIconRegular as ClockNineIconRegularSharp, ClockNineIconSolid as ClockNineIconSolidSharp, ClockNineIconThin as ClockNineIconThinSharp } from "../static/sharp/c.js";
import { ClockNineIconLight as ClockNineIconLightSharpDuotone, ClockNineIconRegular as ClockNineIconRegularSharpDuotone, ClockNineIconSolid as ClockNineIconSolidSharpDuotone, ClockNineIconThin as ClockNineIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockNineIconLightClassic,
    "regular": ClockNineIconRegularClassic,
    "solid": ClockNineIconSolidClassic,
    "thin": ClockNineIconThinClassic,
  },
  "duotone": {
    "default": ClockNineIconDefaultDuotone,
    "light": ClockNineIconLightDuotone,
    "regular": ClockNineIconRegularDuotone,
    "thin": ClockNineIconThinDuotone,
  },
  "sharp": {
    "light": ClockNineIconLightSharp,
    "regular": ClockNineIconRegularSharp,
    "solid": ClockNineIconSolidSharp,
    "thin": ClockNineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockNineIconLightSharpDuotone,
    "regular": ClockNineIconRegularSharpDuotone,
    "solid": ClockNineIconSolidSharpDuotone,
    "thin": ClockNineIconThinSharpDuotone,
  },
};

export const ClockNineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
