import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SensorCloudIconLight as SensorCloudIconLightClassic, SensorCloudIconRegular as SensorCloudIconRegularClassic, SensorCloudIconSolid as SensorCloudIconSolidClassic, SensorCloudIconThin as SensorCloudIconThinClassic } from "../static/classic/s.js";
import { SensorCloudIconDefault as SensorCloudIconDefaultDuotone, SensorCloudIconLight as SensorCloudIconLightDuotone, SensorCloudIconRegular as SensorCloudIconRegularDuotone, SensorCloudIconThin as SensorCloudIconThinDuotone } from "../static/duotone/s.js";
import { SensorCloudIconLight as SensorCloudIconLightSharp, SensorCloudIconRegular as SensorCloudIconRegularSharp, SensorCloudIconSolid as SensorCloudIconSolidSharp, SensorCloudIconThin as SensorCloudIconThinSharp } from "../static/sharp/s.js";
import { SensorCloudIconLight as SensorCloudIconLightSharpDuotone, SensorCloudIconRegular as SensorCloudIconRegularSharpDuotone, SensorCloudIconSolid as SensorCloudIconSolidSharpDuotone, SensorCloudIconThin as SensorCloudIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SensorCloudIconLightClassic,
    "regular": SensorCloudIconRegularClassic,
    "solid": SensorCloudIconSolidClassic,
    "thin": SensorCloudIconThinClassic,
  },
  "duotone": {
    "default": SensorCloudIconDefaultDuotone,
    "light": SensorCloudIconLightDuotone,
    "regular": SensorCloudIconRegularDuotone,
    "thin": SensorCloudIconThinDuotone,
  },
  "sharp": {
    "light": SensorCloudIconLightSharp,
    "regular": SensorCloudIconRegularSharp,
    "solid": SensorCloudIconSolidSharp,
    "thin": SensorCloudIconThinSharp,
  },
  "sharp-duotone": {
    "light": SensorCloudIconLightSharpDuotone,
    "regular": SensorCloudIconRegularSharpDuotone,
    "solid": SensorCloudIconSolidSharpDuotone,
    "thin": SensorCloudIconThinSharpDuotone,
  },
};

export const SensorCloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
