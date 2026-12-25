import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SackDollarIconLight as SackDollarIconLightClassic, SackDollarIconRegular as SackDollarIconRegularClassic, SackDollarIconSolid as SackDollarIconSolidClassic, SackDollarIconThin as SackDollarIconThinClassic } from "../static/classic/s.js";
import { SackDollarIconDefault as SackDollarIconDefaultDuotone, SackDollarIconLight as SackDollarIconLightDuotone, SackDollarIconRegular as SackDollarIconRegularDuotone, SackDollarIconThin as SackDollarIconThinDuotone } from "../static/duotone/s.js";
import { SackDollarIconLight as SackDollarIconLightSharp, SackDollarIconRegular as SackDollarIconRegularSharp, SackDollarIconSolid as SackDollarIconSolidSharp, SackDollarIconThin as SackDollarIconThinSharp } from "../static/sharp/s.js";
import { SackDollarIconLight as SackDollarIconLightSharpDuotone, SackDollarIconRegular as SackDollarIconRegularSharpDuotone, SackDollarIconSolid as SackDollarIconSolidSharpDuotone, SackDollarIconThin as SackDollarIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SackDollarIconLightClassic,
    "regular": SackDollarIconRegularClassic,
    "solid": SackDollarIconSolidClassic,
    "thin": SackDollarIconThinClassic,
  },
  "duotone": {
    "default": SackDollarIconDefaultDuotone,
    "light": SackDollarIconLightDuotone,
    "regular": SackDollarIconRegularDuotone,
    "thin": SackDollarIconThinDuotone,
  },
  "sharp": {
    "light": SackDollarIconLightSharp,
    "regular": SackDollarIconRegularSharp,
    "solid": SackDollarIconSolidSharp,
    "thin": SackDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": SackDollarIconLightSharpDuotone,
    "regular": SackDollarIconRegularSharpDuotone,
    "solid": SackDollarIconSolidSharpDuotone,
    "thin": SackDollarIconThinSharpDuotone,
  },
};

export const SackDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
