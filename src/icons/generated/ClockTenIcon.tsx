import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockTenIconLight as ClockTenIconLightClassic, ClockTenIconRegular as ClockTenIconRegularClassic, ClockTenIconSolid as ClockTenIconSolidClassic, ClockTenIconThin as ClockTenIconThinClassic } from "../static/classic/c.js";
import { ClockTenIconDefault as ClockTenIconDefaultDuotone, ClockTenIconLight as ClockTenIconLightDuotone, ClockTenIconRegular as ClockTenIconRegularDuotone, ClockTenIconThin as ClockTenIconThinDuotone } from "../static/duotone/c.js";
import { ClockTenIconLight as ClockTenIconLightSharp, ClockTenIconRegular as ClockTenIconRegularSharp, ClockTenIconSolid as ClockTenIconSolidSharp, ClockTenIconThin as ClockTenIconThinSharp } from "../static/sharp/c.js";
import { ClockTenIconLight as ClockTenIconLightSharpDuotone, ClockTenIconRegular as ClockTenIconRegularSharpDuotone, ClockTenIconSolid as ClockTenIconSolidSharpDuotone, ClockTenIconThin as ClockTenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockTenIconLightClassic,
    "regular": ClockTenIconRegularClassic,
    "solid": ClockTenIconSolidClassic,
    "thin": ClockTenIconThinClassic,
  },
  "duotone": {
    "default": ClockTenIconDefaultDuotone,
    "light": ClockTenIconLightDuotone,
    "regular": ClockTenIconRegularDuotone,
    "thin": ClockTenIconThinDuotone,
  },
  "sharp": {
    "light": ClockTenIconLightSharp,
    "regular": ClockTenIconRegularSharp,
    "solid": ClockTenIconSolidSharp,
    "thin": ClockTenIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockTenIconLightSharpDuotone,
    "regular": ClockTenIconRegularSharpDuotone,
    "solid": ClockTenIconSolidSharpDuotone,
    "thin": ClockTenIconThinSharpDuotone,
  },
};

export const ClockTenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
