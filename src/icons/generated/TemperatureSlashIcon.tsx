import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TemperatureSlashIconLight as TemperatureSlashIconLightClassic, TemperatureSlashIconRegular as TemperatureSlashIconRegularClassic, TemperatureSlashIconSolid as TemperatureSlashIconSolidClassic, TemperatureSlashIconThin as TemperatureSlashIconThinClassic } from "../static/classic/t.js";
import { TemperatureSlashIconDefault as TemperatureSlashIconDefaultDuotone, TemperatureSlashIconLight as TemperatureSlashIconLightDuotone, TemperatureSlashIconRegular as TemperatureSlashIconRegularDuotone, TemperatureSlashIconThin as TemperatureSlashIconThinDuotone } from "../static/duotone/t.js";
import { TemperatureSlashIconLight as TemperatureSlashIconLightSharp, TemperatureSlashIconRegular as TemperatureSlashIconRegularSharp, TemperatureSlashIconSolid as TemperatureSlashIconSolidSharp, TemperatureSlashIconThin as TemperatureSlashIconThinSharp } from "../static/sharp/t.js";
import { TemperatureSlashIconLight as TemperatureSlashIconLightSharpDuotone, TemperatureSlashIconRegular as TemperatureSlashIconRegularSharpDuotone, TemperatureSlashIconSolid as TemperatureSlashIconSolidSharpDuotone, TemperatureSlashIconThin as TemperatureSlashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TemperatureSlashIconLightClassic,
    "regular": TemperatureSlashIconRegularClassic,
    "solid": TemperatureSlashIconSolidClassic,
    "thin": TemperatureSlashIconThinClassic,
  },
  "duotone": {
    "default": TemperatureSlashIconDefaultDuotone,
    "light": TemperatureSlashIconLightDuotone,
    "regular": TemperatureSlashIconRegularDuotone,
    "thin": TemperatureSlashIconThinDuotone,
  },
  "sharp": {
    "light": TemperatureSlashIconLightSharp,
    "regular": TemperatureSlashIconRegularSharp,
    "solid": TemperatureSlashIconSolidSharp,
    "thin": TemperatureSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": TemperatureSlashIconLightSharpDuotone,
    "regular": TemperatureSlashIconRegularSharpDuotone,
    "solid": TemperatureSlashIconSolidSharpDuotone,
    "thin": TemperatureSlashIconThinSharpDuotone,
  },
};

export const TemperatureSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
