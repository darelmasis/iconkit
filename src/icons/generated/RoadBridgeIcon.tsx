import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RoadBridgeIconLight as RoadBridgeIconLightClassic, RoadBridgeIconRegular as RoadBridgeIconRegularClassic, RoadBridgeIconSolid as RoadBridgeIconSolidClassic, RoadBridgeIconThin as RoadBridgeIconThinClassic } from "../static/classic/r.js";
import { RoadBridgeIconDefault as RoadBridgeIconDefaultDuotone, RoadBridgeIconLight as RoadBridgeIconLightDuotone, RoadBridgeIconRegular as RoadBridgeIconRegularDuotone, RoadBridgeIconThin as RoadBridgeIconThinDuotone } from "../static/duotone/r.js";
import { RoadBridgeIconLight as RoadBridgeIconLightSharp, RoadBridgeIconRegular as RoadBridgeIconRegularSharp, RoadBridgeIconSolid as RoadBridgeIconSolidSharp, RoadBridgeIconThin as RoadBridgeIconThinSharp } from "../static/sharp/r.js";
import { RoadBridgeIconLight as RoadBridgeIconLightSharpDuotone, RoadBridgeIconRegular as RoadBridgeIconRegularSharpDuotone, RoadBridgeIconSolid as RoadBridgeIconSolidSharpDuotone, RoadBridgeIconThin as RoadBridgeIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RoadBridgeIconLightClassic,
    "regular": RoadBridgeIconRegularClassic,
    "solid": RoadBridgeIconSolidClassic,
    "thin": RoadBridgeIconThinClassic,
  },
  "duotone": {
    "default": RoadBridgeIconDefaultDuotone,
    "light": RoadBridgeIconLightDuotone,
    "regular": RoadBridgeIconRegularDuotone,
    "thin": RoadBridgeIconThinDuotone,
  },
  "sharp": {
    "light": RoadBridgeIconLightSharp,
    "regular": RoadBridgeIconRegularSharp,
    "solid": RoadBridgeIconSolidSharp,
    "thin": RoadBridgeIconThinSharp,
  },
  "sharp-duotone": {
    "light": RoadBridgeIconLightSharpDuotone,
    "regular": RoadBridgeIconRegularSharpDuotone,
    "solid": RoadBridgeIconSolidSharpDuotone,
    "thin": RoadBridgeIconThinSharpDuotone,
  },
};

export const RoadBridgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
