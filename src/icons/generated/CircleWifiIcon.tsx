import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleWifiIconLight as CircleWifiIconLightClassic, CircleWifiIconRegular as CircleWifiIconRegularClassic, CircleWifiIconSolid as CircleWifiIconSolidClassic, CircleWifiIconThin as CircleWifiIconThinClassic } from "../static/classic/c.js";
import { CircleWifiIconDefault as CircleWifiIconDefaultDuotone, CircleWifiIconLight as CircleWifiIconLightDuotone, CircleWifiIconRegular as CircleWifiIconRegularDuotone, CircleWifiIconThin as CircleWifiIconThinDuotone } from "../static/duotone/c.js";
import { CircleWifiIconLight as CircleWifiIconLightSharp, CircleWifiIconRegular as CircleWifiIconRegularSharp, CircleWifiIconSolid as CircleWifiIconSolidSharp, CircleWifiIconThin as CircleWifiIconThinSharp } from "../static/sharp/c.js";
import { CircleWifiIconLight as CircleWifiIconLightSharpDuotone, CircleWifiIconRegular as CircleWifiIconRegularSharpDuotone, CircleWifiIconSolid as CircleWifiIconSolidSharpDuotone, CircleWifiIconThin as CircleWifiIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleWifiIconLightClassic,
    "regular": CircleWifiIconRegularClassic,
    "solid": CircleWifiIconSolidClassic,
    "thin": CircleWifiIconThinClassic,
  },
  "duotone": {
    "default": CircleWifiIconDefaultDuotone,
    "light": CircleWifiIconLightDuotone,
    "regular": CircleWifiIconRegularDuotone,
    "thin": CircleWifiIconThinDuotone,
  },
  "sharp": {
    "light": CircleWifiIconLightSharp,
    "regular": CircleWifiIconRegularSharp,
    "solid": CircleWifiIconSolidSharp,
    "thin": CircleWifiIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleWifiIconLightSharpDuotone,
    "regular": CircleWifiIconRegularSharpDuotone,
    "solid": CircleWifiIconSolidSharpDuotone,
    "thin": CircleWifiIconThinSharpDuotone,
  },
};

export const CircleWifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
