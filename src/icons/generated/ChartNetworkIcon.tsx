import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartNetworkIconLight as ChartNetworkIconLightClassic, ChartNetworkIconRegular as ChartNetworkIconRegularClassic, ChartNetworkIconSolid as ChartNetworkIconSolidClassic, ChartNetworkIconThin as ChartNetworkIconThinClassic } from "../static/classic/c.js";
import { ChartNetworkIconDefault as ChartNetworkIconDefaultDuotone, ChartNetworkIconLight as ChartNetworkIconLightDuotone, ChartNetworkIconRegular as ChartNetworkIconRegularDuotone, ChartNetworkIconThin as ChartNetworkIconThinDuotone } from "../static/duotone/c.js";
import { ChartNetworkIconLight as ChartNetworkIconLightSharp, ChartNetworkIconRegular as ChartNetworkIconRegularSharp, ChartNetworkIconSolid as ChartNetworkIconSolidSharp, ChartNetworkIconThin as ChartNetworkIconThinSharp } from "../static/sharp/c.js";
import { ChartNetworkIconLight as ChartNetworkIconLightSharpDuotone, ChartNetworkIconRegular as ChartNetworkIconRegularSharpDuotone, ChartNetworkIconSolid as ChartNetworkIconSolidSharpDuotone, ChartNetworkIconThin as ChartNetworkIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartNetworkIconLightClassic,
    "regular": ChartNetworkIconRegularClassic,
    "solid": ChartNetworkIconSolidClassic,
    "thin": ChartNetworkIconThinClassic,
  },
  "duotone": {
    "default": ChartNetworkIconDefaultDuotone,
    "light": ChartNetworkIconLightDuotone,
    "regular": ChartNetworkIconRegularDuotone,
    "thin": ChartNetworkIconThinDuotone,
  },
  "sharp": {
    "light": ChartNetworkIconLightSharp,
    "regular": ChartNetworkIconRegularSharp,
    "solid": ChartNetworkIconSolidSharp,
    "thin": ChartNetworkIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartNetworkIconLightSharpDuotone,
    "regular": ChartNetworkIconRegularSharpDuotone,
    "solid": ChartNetworkIconSolidSharpDuotone,
    "thin": ChartNetworkIconThinSharpDuotone,
  },
};

export const ChartNetworkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
