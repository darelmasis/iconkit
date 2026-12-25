import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrainTunnelIconLight as TrainTunnelIconLightClassic, TrainTunnelIconRegular as TrainTunnelIconRegularClassic, TrainTunnelIconSolid as TrainTunnelIconSolidClassic, TrainTunnelIconThin as TrainTunnelIconThinClassic } from "../static/classic/t.js";
import { TrainTunnelIconDefault as TrainTunnelIconDefaultDuotone, TrainTunnelIconLight as TrainTunnelIconLightDuotone, TrainTunnelIconRegular as TrainTunnelIconRegularDuotone, TrainTunnelIconThin as TrainTunnelIconThinDuotone } from "../static/duotone/t.js";
import { TrainTunnelIconLight as TrainTunnelIconLightSharp, TrainTunnelIconRegular as TrainTunnelIconRegularSharp, TrainTunnelIconSolid as TrainTunnelIconSolidSharp, TrainTunnelIconThin as TrainTunnelIconThinSharp } from "../static/sharp/t.js";
import { TrainTunnelIconLight as TrainTunnelIconLightSharpDuotone, TrainTunnelIconRegular as TrainTunnelIconRegularSharpDuotone, TrainTunnelIconSolid as TrainTunnelIconSolidSharpDuotone, TrainTunnelIconThin as TrainTunnelIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrainTunnelIconLightClassic,
    "regular": TrainTunnelIconRegularClassic,
    "solid": TrainTunnelIconSolidClassic,
    "thin": TrainTunnelIconThinClassic,
  },
  "duotone": {
    "default": TrainTunnelIconDefaultDuotone,
    "light": TrainTunnelIconLightDuotone,
    "regular": TrainTunnelIconRegularDuotone,
    "thin": TrainTunnelIconThinDuotone,
  },
  "sharp": {
    "light": TrainTunnelIconLightSharp,
    "regular": TrainTunnelIconRegularSharp,
    "solid": TrainTunnelIconSolidSharp,
    "thin": TrainTunnelIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrainTunnelIconLightSharpDuotone,
    "regular": TrainTunnelIconRegularSharpDuotone,
    "solid": TrainTunnelIconSolidSharpDuotone,
    "thin": TrainTunnelIconThinSharpDuotone,
  },
};

export const TrainTunnelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
