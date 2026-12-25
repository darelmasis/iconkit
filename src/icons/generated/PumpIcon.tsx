import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PumpIconLight as PumpIconLightClassic, PumpIconRegular as PumpIconRegularClassic, PumpIconSolid as PumpIconSolidClassic, PumpIconThin as PumpIconThinClassic } from "../static/classic/p.js";
import { PumpIconDefault as PumpIconDefaultDuotone, PumpIconLight as PumpIconLightDuotone, PumpIconRegular as PumpIconRegularDuotone, PumpIconThin as PumpIconThinDuotone } from "../static/duotone/p.js";
import { PumpIconLight as PumpIconLightSharp, PumpIconRegular as PumpIconRegularSharp, PumpIconSolid as PumpIconSolidSharp, PumpIconThin as PumpIconThinSharp } from "../static/sharp/p.js";
import { PumpIconLight as PumpIconLightSharpDuotone, PumpIconRegular as PumpIconRegularSharpDuotone, PumpIconSolid as PumpIconSolidSharpDuotone, PumpIconThin as PumpIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PumpIconLightClassic,
    "regular": PumpIconRegularClassic,
    "solid": PumpIconSolidClassic,
    "thin": PumpIconThinClassic,
  },
  "duotone": {
    "default": PumpIconDefaultDuotone,
    "light": PumpIconLightDuotone,
    "regular": PumpIconRegularDuotone,
    "thin": PumpIconThinDuotone,
  },
  "sharp": {
    "light": PumpIconLightSharp,
    "regular": PumpIconRegularSharp,
    "solid": PumpIconSolidSharp,
    "thin": PumpIconThinSharp,
  },
  "sharp-duotone": {
    "light": PumpIconLightSharpDuotone,
    "regular": PumpIconRegularSharpDuotone,
    "solid": PumpIconSolidSharpDuotone,
    "thin": PumpIconThinSharpDuotone,
  },
};

export const PumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
