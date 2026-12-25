import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MonitorHeartRateIconLight as MonitorHeartRateIconLightClassic, MonitorHeartRateIconRegular as MonitorHeartRateIconRegularClassic, MonitorHeartRateIconSolid as MonitorHeartRateIconSolidClassic, MonitorHeartRateIconThin as MonitorHeartRateIconThinClassic } from "../static/classic/m.js";
import { MonitorHeartRateIconDefault as MonitorHeartRateIconDefaultDuotone, MonitorHeartRateIconLight as MonitorHeartRateIconLightDuotone, MonitorHeartRateIconRegular as MonitorHeartRateIconRegularDuotone, MonitorHeartRateIconThin as MonitorHeartRateIconThinDuotone } from "../static/duotone/m.js";
import { MonitorHeartRateIconLight as MonitorHeartRateIconLightSharp, MonitorHeartRateIconRegular as MonitorHeartRateIconRegularSharp, MonitorHeartRateIconSolid as MonitorHeartRateIconSolidSharp, MonitorHeartRateIconThin as MonitorHeartRateIconThinSharp } from "../static/sharp/m.js";
import { MonitorHeartRateIconLight as MonitorHeartRateIconLightSharpDuotone, MonitorHeartRateIconRegular as MonitorHeartRateIconRegularSharpDuotone, MonitorHeartRateIconSolid as MonitorHeartRateIconSolidSharpDuotone, MonitorHeartRateIconThin as MonitorHeartRateIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MonitorHeartRateIconLightClassic,
    "regular": MonitorHeartRateIconRegularClassic,
    "solid": MonitorHeartRateIconSolidClassic,
    "thin": MonitorHeartRateIconThinClassic,
  },
  "duotone": {
    "default": MonitorHeartRateIconDefaultDuotone,
    "light": MonitorHeartRateIconLightDuotone,
    "regular": MonitorHeartRateIconRegularDuotone,
    "thin": MonitorHeartRateIconThinDuotone,
  },
  "sharp": {
    "light": MonitorHeartRateIconLightSharp,
    "regular": MonitorHeartRateIconRegularSharp,
    "solid": MonitorHeartRateIconSolidSharp,
    "thin": MonitorHeartRateIconThinSharp,
  },
  "sharp-duotone": {
    "light": MonitorHeartRateIconLightSharpDuotone,
    "regular": MonitorHeartRateIconRegularSharpDuotone,
    "solid": MonitorHeartRateIconSolidSharpDuotone,
    "thin": MonitorHeartRateIconThinSharpDuotone,
  },
};

export const MonitorHeartRateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
