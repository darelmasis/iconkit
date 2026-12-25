import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SubwayTunnelIconLight as SubwayTunnelIconLightClassic, SubwayTunnelIconRegular as SubwayTunnelIconRegularClassic, SubwayTunnelIconSolid as SubwayTunnelIconSolidClassic, SubwayTunnelIconThin as SubwayTunnelIconThinClassic } from "../static/classic/s.js";
import { SubwayTunnelIconDefault as SubwayTunnelIconDefaultDuotone, SubwayTunnelIconLight as SubwayTunnelIconLightDuotone, SubwayTunnelIconRegular as SubwayTunnelIconRegularDuotone, SubwayTunnelIconThin as SubwayTunnelIconThinDuotone } from "../static/duotone/s.js";
import { SubwayTunnelIconLight as SubwayTunnelIconLightSharp, SubwayTunnelIconRegular as SubwayTunnelIconRegularSharp, SubwayTunnelIconSolid as SubwayTunnelIconSolidSharp, SubwayTunnelIconThin as SubwayTunnelIconThinSharp } from "../static/sharp/s.js";
import { SubwayTunnelIconLight as SubwayTunnelIconLightSharpDuotone, SubwayTunnelIconRegular as SubwayTunnelIconRegularSharpDuotone, SubwayTunnelIconSolid as SubwayTunnelIconSolidSharpDuotone, SubwayTunnelIconThin as SubwayTunnelIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SubwayTunnelIconLightClassic,
    "regular": SubwayTunnelIconRegularClassic,
    "solid": SubwayTunnelIconSolidClassic,
    "thin": SubwayTunnelIconThinClassic,
  },
  "duotone": {
    "default": SubwayTunnelIconDefaultDuotone,
    "light": SubwayTunnelIconLightDuotone,
    "regular": SubwayTunnelIconRegularDuotone,
    "thin": SubwayTunnelIconThinDuotone,
  },
  "sharp": {
    "light": SubwayTunnelIconLightSharp,
    "regular": SubwayTunnelIconRegularSharp,
    "solid": SubwayTunnelIconSolidSharp,
    "thin": SubwayTunnelIconThinSharp,
  },
  "sharp-duotone": {
    "light": SubwayTunnelIconLightSharpDuotone,
    "regular": SubwayTunnelIconRegularSharpDuotone,
    "solid": SubwayTunnelIconSolidSharpDuotone,
    "thin": SubwayTunnelIconThinSharpDuotone,
  },
};

export const SubwayTunnelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
