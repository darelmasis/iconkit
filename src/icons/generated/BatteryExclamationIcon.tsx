import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BatteryExclamationIconLight as BatteryExclamationIconLightClassic, BatteryExclamationIconRegular as BatteryExclamationIconRegularClassic, BatteryExclamationIconSolid as BatteryExclamationIconSolidClassic, BatteryExclamationIconThin as BatteryExclamationIconThinClassic } from "../static/classic/b.js";
import { BatteryExclamationIconDefault as BatteryExclamationIconDefaultDuotone, BatteryExclamationIconLight as BatteryExclamationIconLightDuotone, BatteryExclamationIconRegular as BatteryExclamationIconRegularDuotone, BatteryExclamationIconThin as BatteryExclamationIconThinDuotone } from "../static/duotone/b.js";
import { BatteryExclamationIconRegular as BatteryExclamationIconRegularPixel } from "../static/pixel/b.js";
import { BatteryExclamationIconLight as BatteryExclamationIconLightSharp, BatteryExclamationIconRegular as BatteryExclamationIconRegularSharp, BatteryExclamationIconSolid as BatteryExclamationIconSolidSharp, BatteryExclamationIconThin as BatteryExclamationIconThinSharp } from "../static/sharp/b.js";
import { BatteryExclamationIconLight as BatteryExclamationIconLightSharpDuotone, BatteryExclamationIconRegular as BatteryExclamationIconRegularSharpDuotone, BatteryExclamationIconSolid as BatteryExclamationIconSolidSharpDuotone, BatteryExclamationIconThin as BatteryExclamationIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BatteryExclamationIconLightClassic,
    "regular": BatteryExclamationIconRegularClassic,
    "solid": BatteryExclamationIconSolidClassic,
    "thin": BatteryExclamationIconThinClassic,
  },
  "duotone": {
    "default": BatteryExclamationIconDefaultDuotone,
    "light": BatteryExclamationIconLightDuotone,
    "regular": BatteryExclamationIconRegularDuotone,
    "thin": BatteryExclamationIconThinDuotone,
  },
  "pixel": {
    "regular": BatteryExclamationIconRegularPixel,
  },
  "sharp": {
    "light": BatteryExclamationIconLightSharp,
    "regular": BatteryExclamationIconRegularSharp,
    "solid": BatteryExclamationIconSolidSharp,
    "thin": BatteryExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": BatteryExclamationIconLightSharpDuotone,
    "regular": BatteryExclamationIconRegularSharpDuotone,
    "solid": BatteryExclamationIconSolidSharpDuotone,
    "thin": BatteryExclamationIconThinSharpDuotone,
  },
};

export const BatteryExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
