import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleWifiCircleWifiIconLight as CircleWifiCircleWifiIconLightClassic, CircleWifiCircleWifiIconRegular as CircleWifiCircleWifiIconRegularClassic, CircleWifiCircleWifiIconSolid as CircleWifiCircleWifiIconSolidClassic, CircleWifiCircleWifiIconThin as CircleWifiCircleWifiIconThinClassic } from "../static/classic/c.js";
import { CircleWifiCircleWifiIconDefault as CircleWifiCircleWifiIconDefaultDuotone, CircleWifiCircleWifiIconLight as CircleWifiCircleWifiIconLightDuotone, CircleWifiCircleWifiIconRegular as CircleWifiCircleWifiIconRegularDuotone, CircleWifiCircleWifiIconThin as CircleWifiCircleWifiIconThinDuotone } from "../static/duotone/c.js";
import { CircleWifiCircleWifiIconLight as CircleWifiCircleWifiIconLightSharp, CircleWifiCircleWifiIconRegular as CircleWifiCircleWifiIconRegularSharp, CircleWifiCircleWifiIconSolid as CircleWifiCircleWifiIconSolidSharp, CircleWifiCircleWifiIconThin as CircleWifiCircleWifiIconThinSharp } from "../static/sharp/c.js";
import { CircleWifiCircleWifiIconLight as CircleWifiCircleWifiIconLightSharpDuotone, CircleWifiCircleWifiIconRegular as CircleWifiCircleWifiIconRegularSharpDuotone, CircleWifiCircleWifiIconSolid as CircleWifiCircleWifiIconSolidSharpDuotone, CircleWifiCircleWifiIconThin as CircleWifiCircleWifiIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleWifiCircleWifiIconLightClassic,
    "regular": CircleWifiCircleWifiIconRegularClassic,
    "solid": CircleWifiCircleWifiIconSolidClassic,
    "thin": CircleWifiCircleWifiIconThinClassic,
  },
  "duotone": {
    "default": CircleWifiCircleWifiIconDefaultDuotone,
    "light": CircleWifiCircleWifiIconLightDuotone,
    "regular": CircleWifiCircleWifiIconRegularDuotone,
    "thin": CircleWifiCircleWifiIconThinDuotone,
  },
  "sharp": {
    "light": CircleWifiCircleWifiIconLightSharp,
    "regular": CircleWifiCircleWifiIconRegularSharp,
    "solid": CircleWifiCircleWifiIconSolidSharp,
    "thin": CircleWifiCircleWifiIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleWifiCircleWifiIconLightSharpDuotone,
    "regular": CircleWifiCircleWifiIconRegularSharpDuotone,
    "solid": CircleWifiCircleWifiIconSolidSharpDuotone,
    "thin": CircleWifiCircleWifiIconThinSharpDuotone,
  },
};

export const CircleWifiCircleWifiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
