import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockThreeIconLight as ClockThreeIconLightClassic, ClockThreeIconRegular as ClockThreeIconRegularClassic, ClockThreeIconSolid as ClockThreeIconSolidClassic, ClockThreeIconThin as ClockThreeIconThinClassic } from "../static/classic/c.js";
import { ClockThreeIconDefault as ClockThreeIconDefaultDuotone, ClockThreeIconLight as ClockThreeIconLightDuotone, ClockThreeIconRegular as ClockThreeIconRegularDuotone, ClockThreeIconThin as ClockThreeIconThinDuotone } from "../static/duotone/c.js";
import { ClockThreeIconLight as ClockThreeIconLightSharp, ClockThreeIconRegular as ClockThreeIconRegularSharp, ClockThreeIconSolid as ClockThreeIconSolidSharp, ClockThreeIconThin as ClockThreeIconThinSharp } from "../static/sharp/c.js";
import { ClockThreeIconLight as ClockThreeIconLightSharpDuotone, ClockThreeIconRegular as ClockThreeIconRegularSharpDuotone, ClockThreeIconSolid as ClockThreeIconSolidSharpDuotone, ClockThreeIconThin as ClockThreeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockThreeIconLightClassic,
    "regular": ClockThreeIconRegularClassic,
    "solid": ClockThreeIconSolidClassic,
    "thin": ClockThreeIconThinClassic,
  },
  "duotone": {
    "default": ClockThreeIconDefaultDuotone,
    "light": ClockThreeIconLightDuotone,
    "regular": ClockThreeIconRegularDuotone,
    "thin": ClockThreeIconThinDuotone,
  },
  "sharp": {
    "light": ClockThreeIconLightSharp,
    "regular": ClockThreeIconRegularSharp,
    "solid": ClockThreeIconSolidSharp,
    "thin": ClockThreeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockThreeIconLightSharpDuotone,
    "regular": ClockThreeIconRegularSharpDuotone,
    "solid": ClockThreeIconSolidSharpDuotone,
    "thin": ClockThreeIconThinSharpDuotone,
  },
};

export const ClockThreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
