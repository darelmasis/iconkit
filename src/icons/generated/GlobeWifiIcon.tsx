import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlobeWifiIconLight as GlobeWifiIconLightClassic, GlobeWifiIconRegular as GlobeWifiIconRegularClassic, GlobeWifiIconSolid as GlobeWifiIconSolidClassic, GlobeWifiIconThin as GlobeWifiIconThinClassic } from "../static/classic/g.js";
import { GlobeWifiIconDefault as GlobeWifiIconDefaultDuotone, GlobeWifiIconLight as GlobeWifiIconLightDuotone, GlobeWifiIconRegular as GlobeWifiIconRegularDuotone, GlobeWifiIconThin as GlobeWifiIconThinDuotone } from "../static/duotone/g.js";
import { GlobeWifiIconLight as GlobeWifiIconLightSharp, GlobeWifiIconRegular as GlobeWifiIconRegularSharp, GlobeWifiIconSolid as GlobeWifiIconSolidSharp, GlobeWifiIconThin as GlobeWifiIconThinSharp } from "../static/sharp/g.js";
import { GlobeWifiIconLight as GlobeWifiIconLightSharpDuotone, GlobeWifiIconRegular as GlobeWifiIconRegularSharpDuotone, GlobeWifiIconSolid as GlobeWifiIconSolidSharpDuotone, GlobeWifiIconThin as GlobeWifiIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlobeWifiIconLightClassic,
    "regular": GlobeWifiIconRegularClassic,
    "solid": GlobeWifiIconSolidClassic,
    "thin": GlobeWifiIconThinClassic,
  },
  "duotone": {
    "default": GlobeWifiIconDefaultDuotone,
    "light": GlobeWifiIconLightDuotone,
    "regular": GlobeWifiIconRegularDuotone,
    "thin": GlobeWifiIconThinDuotone,
  },
  "sharp": {
    "light": GlobeWifiIconLightSharp,
    "regular": GlobeWifiIconRegularSharp,
    "solid": GlobeWifiIconSolidSharp,
    "thin": GlobeWifiIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlobeWifiIconLightSharpDuotone,
    "regular": GlobeWifiIconRegularSharpDuotone,
    "solid": GlobeWifiIconSolidSharpDuotone,
    "thin": GlobeWifiIconThinSharpDuotone,
  },
};

export const GlobeWifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
