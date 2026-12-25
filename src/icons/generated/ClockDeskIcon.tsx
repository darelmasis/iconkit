import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockDeskIconLight as ClockDeskIconLightClassic, ClockDeskIconRegular as ClockDeskIconRegularClassic, ClockDeskIconSolid as ClockDeskIconSolidClassic, ClockDeskIconThin as ClockDeskIconThinClassic } from "../static/classic/c.js";
import { ClockDeskIconDefault as ClockDeskIconDefaultDuotone, ClockDeskIconLight as ClockDeskIconLightDuotone, ClockDeskIconRegular as ClockDeskIconRegularDuotone, ClockDeskIconThin as ClockDeskIconThinDuotone } from "../static/duotone/c.js";
import { ClockDeskIconLight as ClockDeskIconLightSharp, ClockDeskIconRegular as ClockDeskIconRegularSharp, ClockDeskIconSolid as ClockDeskIconSolidSharp, ClockDeskIconThin as ClockDeskIconThinSharp } from "../static/sharp/c.js";
import { ClockDeskIconLight as ClockDeskIconLightSharpDuotone, ClockDeskIconRegular as ClockDeskIconRegularSharpDuotone, ClockDeskIconSolid as ClockDeskIconSolidSharpDuotone, ClockDeskIconThin as ClockDeskIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockDeskIconLightClassic,
    "regular": ClockDeskIconRegularClassic,
    "solid": ClockDeskIconSolidClassic,
    "thin": ClockDeskIconThinClassic,
  },
  "duotone": {
    "default": ClockDeskIconDefaultDuotone,
    "light": ClockDeskIconLightDuotone,
    "regular": ClockDeskIconRegularDuotone,
    "thin": ClockDeskIconThinDuotone,
  },
  "sharp": {
    "light": ClockDeskIconLightSharp,
    "regular": ClockDeskIconRegularSharp,
    "solid": ClockDeskIconSolidSharp,
    "thin": ClockDeskIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockDeskIconLightSharpDuotone,
    "regular": ClockDeskIconRegularSharpDuotone,
    "solid": ClockDeskIconSolidSharpDuotone,
    "thin": ClockDeskIconThinSharpDuotone,
  },
};

export const ClockDeskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
