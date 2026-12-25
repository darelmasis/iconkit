import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockThreeThirtyIconLight as ClockThreeThirtyIconLightClassic, ClockThreeThirtyIconRegular as ClockThreeThirtyIconRegularClassic, ClockThreeThirtyIconSolid as ClockThreeThirtyIconSolidClassic, ClockThreeThirtyIconThin as ClockThreeThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockThreeThirtyIconDefault as ClockThreeThirtyIconDefaultDuotone, ClockThreeThirtyIconLight as ClockThreeThirtyIconLightDuotone, ClockThreeThirtyIconRegular as ClockThreeThirtyIconRegularDuotone, ClockThreeThirtyIconThin as ClockThreeThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockThreeThirtyIconLight as ClockThreeThirtyIconLightSharp, ClockThreeThirtyIconRegular as ClockThreeThirtyIconRegularSharp, ClockThreeThirtyIconSolid as ClockThreeThirtyIconSolidSharp, ClockThreeThirtyIconThin as ClockThreeThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockThreeThirtyIconLight as ClockThreeThirtyIconLightSharpDuotone, ClockThreeThirtyIconRegular as ClockThreeThirtyIconRegularSharpDuotone, ClockThreeThirtyIconSolid as ClockThreeThirtyIconSolidSharpDuotone, ClockThreeThirtyIconThin as ClockThreeThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockThreeThirtyIconLightClassic,
    "regular": ClockThreeThirtyIconRegularClassic,
    "solid": ClockThreeThirtyIconSolidClassic,
    "thin": ClockThreeThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockThreeThirtyIconDefaultDuotone,
    "light": ClockThreeThirtyIconLightDuotone,
    "regular": ClockThreeThirtyIconRegularDuotone,
    "thin": ClockThreeThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockThreeThirtyIconLightSharp,
    "regular": ClockThreeThirtyIconRegularSharp,
    "solid": ClockThreeThirtyIconSolidSharp,
    "thin": ClockThreeThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockThreeThirtyIconLightSharpDuotone,
    "regular": ClockThreeThirtyIconRegularSharpDuotone,
    "solid": ClockThreeThirtyIconSolidSharpDuotone,
    "thin": ClockThreeThirtyIconThinSharpDuotone,
  },
};

export const ClockThreeThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
