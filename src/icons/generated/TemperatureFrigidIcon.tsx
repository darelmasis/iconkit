import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TemperatureFrigidIconLight as TemperatureFrigidIconLightClassic, TemperatureFrigidIconRegular as TemperatureFrigidIconRegularClassic, TemperatureFrigidIconSolid as TemperatureFrigidIconSolidClassic, TemperatureFrigidIconThin as TemperatureFrigidIconThinClassic } from "../static/classic/t.js";
import { TemperatureFrigidIconDefault as TemperatureFrigidIconDefaultDuotone, TemperatureFrigidIconLight as TemperatureFrigidIconLightDuotone, TemperatureFrigidIconRegular as TemperatureFrigidIconRegularDuotone, TemperatureFrigidIconThin as TemperatureFrigidIconThinDuotone } from "../static/duotone/t.js";
import { TemperatureFrigidIconLight as TemperatureFrigidIconLightSharp, TemperatureFrigidIconRegular as TemperatureFrigidIconRegularSharp, TemperatureFrigidIconSolid as TemperatureFrigidIconSolidSharp, TemperatureFrigidIconThin as TemperatureFrigidIconThinSharp } from "../static/sharp/t.js";
import { TemperatureFrigidIconLight as TemperatureFrigidIconLightSharpDuotone, TemperatureFrigidIconRegular as TemperatureFrigidIconRegularSharpDuotone, TemperatureFrigidIconSolid as TemperatureFrigidIconSolidSharpDuotone, TemperatureFrigidIconThin as TemperatureFrigidIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TemperatureFrigidIconLightClassic,
    "regular": TemperatureFrigidIconRegularClassic,
    "solid": TemperatureFrigidIconSolidClassic,
    "thin": TemperatureFrigidIconThinClassic,
  },
  "duotone": {
    "default": TemperatureFrigidIconDefaultDuotone,
    "light": TemperatureFrigidIconLightDuotone,
    "regular": TemperatureFrigidIconRegularDuotone,
    "thin": TemperatureFrigidIconThinDuotone,
  },
  "sharp": {
    "light": TemperatureFrigidIconLightSharp,
    "regular": TemperatureFrigidIconRegularSharp,
    "solid": TemperatureFrigidIconSolidSharp,
    "thin": TemperatureFrigidIconThinSharp,
  },
  "sharp-duotone": {
    "light": TemperatureFrigidIconLightSharpDuotone,
    "regular": TemperatureFrigidIconRegularSharpDuotone,
    "solid": TemperatureFrigidIconSolidSharpDuotone,
    "thin": TemperatureFrigidIconThinSharpDuotone,
  },
};

export const TemperatureFrigidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
