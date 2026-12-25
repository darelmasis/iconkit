import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpFromWaterPumpIconLight as ArrowUpFromWaterPumpIconLightClassic, ArrowUpFromWaterPumpIconRegular as ArrowUpFromWaterPumpIconRegularClassic, ArrowUpFromWaterPumpIconSolid as ArrowUpFromWaterPumpIconSolidClassic, ArrowUpFromWaterPumpIconThin as ArrowUpFromWaterPumpIconThinClassic } from "../static/classic/a.js";
import { ArrowUpFromWaterPumpIconDefault as ArrowUpFromWaterPumpIconDefaultDuotone, ArrowUpFromWaterPumpIconLight as ArrowUpFromWaterPumpIconLightDuotone, ArrowUpFromWaterPumpIconRegular as ArrowUpFromWaterPumpIconRegularDuotone, ArrowUpFromWaterPumpIconThin as ArrowUpFromWaterPumpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpFromWaterPumpIconLight as ArrowUpFromWaterPumpIconLightSharp, ArrowUpFromWaterPumpIconRegular as ArrowUpFromWaterPumpIconRegularSharp, ArrowUpFromWaterPumpIconSolid as ArrowUpFromWaterPumpIconSolidSharp, ArrowUpFromWaterPumpIconThin as ArrowUpFromWaterPumpIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpFromWaterPumpIconLight as ArrowUpFromWaterPumpIconLightSharpDuotone, ArrowUpFromWaterPumpIconRegular as ArrowUpFromWaterPumpIconRegularSharpDuotone, ArrowUpFromWaterPumpIconSolid as ArrowUpFromWaterPumpIconSolidSharpDuotone, ArrowUpFromWaterPumpIconThin as ArrowUpFromWaterPumpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpFromWaterPumpIconLightClassic,
    "regular": ArrowUpFromWaterPumpIconRegularClassic,
    "solid": ArrowUpFromWaterPumpIconSolidClassic,
    "thin": ArrowUpFromWaterPumpIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpFromWaterPumpIconDefaultDuotone,
    "light": ArrowUpFromWaterPumpIconLightDuotone,
    "regular": ArrowUpFromWaterPumpIconRegularDuotone,
    "thin": ArrowUpFromWaterPumpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpFromWaterPumpIconLightSharp,
    "regular": ArrowUpFromWaterPumpIconRegularSharp,
    "solid": ArrowUpFromWaterPumpIconSolidSharp,
    "thin": ArrowUpFromWaterPumpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpFromWaterPumpIconLightSharpDuotone,
    "regular": ArrowUpFromWaterPumpIconRegularSharpDuotone,
    "solid": ArrowUpFromWaterPumpIconSolidSharpDuotone,
    "thin": ArrowUpFromWaterPumpIconThinSharpDuotone,
  },
};

export const ArrowUpFromWaterPumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
