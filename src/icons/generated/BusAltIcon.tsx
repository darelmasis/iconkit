import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BusAltIconLight as BusAltIconLightClassic, BusAltIconRegular as BusAltIconRegularClassic, BusAltIconSolid as BusAltIconSolidClassic, BusAltIconThin as BusAltIconThinClassic } from "../static/classic/b.js";
import { BusAltIconDefault as BusAltIconDefaultDuotone, BusAltIconLight as BusAltIconLightDuotone, BusAltIconRegular as BusAltIconRegularDuotone, BusAltIconThin as BusAltIconThinDuotone } from "../static/duotone/b.js";
import { BusAltIconLight as BusAltIconLightSharp, BusAltIconRegular as BusAltIconRegularSharp, BusAltIconSolid as BusAltIconSolidSharp, BusAltIconThin as BusAltIconThinSharp } from "../static/sharp/b.js";
import { BusAltIconLight as BusAltIconLightSharpDuotone, BusAltIconRegular as BusAltIconRegularSharpDuotone, BusAltIconSolid as BusAltIconSolidSharpDuotone, BusAltIconThin as BusAltIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BusAltIconLightClassic,
    "regular": BusAltIconRegularClassic,
    "solid": BusAltIconSolidClassic,
    "thin": BusAltIconThinClassic,
  },
  "duotone": {
    "default": BusAltIconDefaultDuotone,
    "light": BusAltIconLightDuotone,
    "regular": BusAltIconRegularDuotone,
    "thin": BusAltIconThinDuotone,
  },
  "sharp": {
    "light": BusAltIconLightSharp,
    "regular": BusAltIconRegularSharp,
    "solid": BusAltIconSolidSharp,
    "thin": BusAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": BusAltIconLightSharpDuotone,
    "regular": BusAltIconRegularSharpDuotone,
    "solid": BusAltIconSolidSharpDuotone,
    "thin": BusAltIconThinSharpDuotone,
  },
};

export const BusAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
