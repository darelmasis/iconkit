import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BatteryCarIconLight as BatteryCarIconLightClassic, BatteryCarIconRegular as BatteryCarIconRegularClassic, BatteryCarIconSolid as BatteryCarIconSolidClassic, BatteryCarIconThin as BatteryCarIconThinClassic } from "../static/classic/b.js";
import { BatteryCarIconDefault as BatteryCarIconDefaultDuotone, BatteryCarIconLight as BatteryCarIconLightDuotone, BatteryCarIconRegular as BatteryCarIconRegularDuotone, BatteryCarIconThin as BatteryCarIconThinDuotone } from "../static/duotone/b.js";
import { BatteryCarIconLight as BatteryCarIconLightSharp, BatteryCarIconRegular as BatteryCarIconRegularSharp, BatteryCarIconSolid as BatteryCarIconSolidSharp, BatteryCarIconThin as BatteryCarIconThinSharp } from "../static/sharp/b.js";
import { BatteryCarIconLight as BatteryCarIconLightSharpDuotone, BatteryCarIconRegular as BatteryCarIconRegularSharpDuotone, BatteryCarIconSolid as BatteryCarIconSolidSharpDuotone, BatteryCarIconThin as BatteryCarIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BatteryCarIconLightClassic,
    "regular": BatteryCarIconRegularClassic,
    "solid": BatteryCarIconSolidClassic,
    "thin": BatteryCarIconThinClassic,
  },
  "duotone": {
    "default": BatteryCarIconDefaultDuotone,
    "light": BatteryCarIconLightDuotone,
    "regular": BatteryCarIconRegularDuotone,
    "thin": BatteryCarIconThinDuotone,
  },
  "sharp": {
    "light": BatteryCarIconLightSharp,
    "regular": BatteryCarIconRegularSharp,
    "solid": BatteryCarIconSolidSharp,
    "thin": BatteryCarIconThinSharp,
  },
  "sharp-duotone": {
    "light": BatteryCarIconLightSharpDuotone,
    "regular": BatteryCarIconRegularSharpDuotone,
    "solid": BatteryCarIconSolidSharpDuotone,
    "thin": BatteryCarIconThinSharpDuotone,
  },
};

export const BatteryCarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
