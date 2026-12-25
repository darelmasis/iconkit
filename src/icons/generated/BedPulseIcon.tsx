import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BedPulseIconLight as BedPulseIconLightClassic, BedPulseIconRegular as BedPulseIconRegularClassic, BedPulseIconSolid as BedPulseIconSolidClassic, BedPulseIconThin as BedPulseIconThinClassic } from "../static/classic/b.js";
import { BedPulseIconDefault as BedPulseIconDefaultDuotone, BedPulseIconLight as BedPulseIconLightDuotone, BedPulseIconRegular as BedPulseIconRegularDuotone, BedPulseIconThin as BedPulseIconThinDuotone } from "../static/duotone/b.js";
import { BedPulseIconLight as BedPulseIconLightSharp, BedPulseIconRegular as BedPulseIconRegularSharp, BedPulseIconSolid as BedPulseIconSolidSharp, BedPulseIconThin as BedPulseIconThinSharp } from "../static/sharp/b.js";
import { BedPulseIconLight as BedPulseIconLightSharpDuotone, BedPulseIconRegular as BedPulseIconRegularSharpDuotone, BedPulseIconSolid as BedPulseIconSolidSharpDuotone, BedPulseIconThin as BedPulseIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BedPulseIconLightClassic,
    "regular": BedPulseIconRegularClassic,
    "solid": BedPulseIconSolidClassic,
    "thin": BedPulseIconThinClassic,
  },
  "duotone": {
    "default": BedPulseIconDefaultDuotone,
    "light": BedPulseIconLightDuotone,
    "regular": BedPulseIconRegularDuotone,
    "thin": BedPulseIconThinDuotone,
  },
  "sharp": {
    "light": BedPulseIconLightSharp,
    "regular": BedPulseIconRegularSharp,
    "solid": BedPulseIconSolidSharp,
    "thin": BedPulseIconThinSharp,
  },
  "sharp-duotone": {
    "light": BedPulseIconLightSharpDuotone,
    "regular": BedPulseIconRegularSharpDuotone,
    "solid": BedPulseIconSolidSharpDuotone,
    "thin": BedPulseIconThinSharpDuotone,
  },
};

export const BedPulseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
