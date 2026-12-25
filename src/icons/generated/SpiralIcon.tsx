import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpiralIconLight as SpiralIconLightClassic, SpiralIconRegular as SpiralIconRegularClassic, SpiralIconSolid as SpiralIconSolidClassic, SpiralIconThin as SpiralIconThinClassic } from "../static/classic/s.js";
import { SpiralIconDefault as SpiralIconDefaultDuotone, SpiralIconLight as SpiralIconLightDuotone, SpiralIconRegular as SpiralIconRegularDuotone, SpiralIconThin as SpiralIconThinDuotone } from "../static/duotone/s.js";
import { SpiralIconLight as SpiralIconLightSharp, SpiralIconRegular as SpiralIconRegularSharp, SpiralIconSolid as SpiralIconSolidSharp, SpiralIconThin as SpiralIconThinSharp } from "../static/sharp/s.js";
import { SpiralIconLight as SpiralIconLightSharpDuotone, SpiralIconRegular as SpiralIconRegularSharpDuotone, SpiralIconSolid as SpiralIconSolidSharpDuotone, SpiralIconThin as SpiralIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpiralIconLightClassic,
    "regular": SpiralIconRegularClassic,
    "solid": SpiralIconSolidClassic,
    "thin": SpiralIconThinClassic,
  },
  "duotone": {
    "default": SpiralIconDefaultDuotone,
    "light": SpiralIconLightDuotone,
    "regular": SpiralIconRegularDuotone,
    "thin": SpiralIconThinDuotone,
  },
  "sharp": {
    "light": SpiralIconLightSharp,
    "regular": SpiralIconRegularSharp,
    "solid": SpiralIconSolidSharp,
    "thin": SpiralIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpiralIconLightSharpDuotone,
    "regular": SpiralIconRegularSharpDuotone,
    "solid": SpiralIconSolidSharpDuotone,
    "thin": SpiralIconThinSharpDuotone,
  },
};

export const SpiralIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
