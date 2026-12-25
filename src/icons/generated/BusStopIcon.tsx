import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BusStopIconLight as BusStopIconLightClassic, BusStopIconRegular as BusStopIconRegularClassic, BusStopIconSolid as BusStopIconSolidClassic, BusStopIconThin as BusStopIconThinClassic } from "../static/classic/b.js";
import { BusStopIconDefault as BusStopIconDefaultDuotone, BusStopIconLight as BusStopIconLightDuotone, BusStopIconRegular as BusStopIconRegularDuotone, BusStopIconThin as BusStopIconThinDuotone } from "../static/duotone/b.js";
import { BusStopIconLight as BusStopIconLightSharp, BusStopIconRegular as BusStopIconRegularSharp, BusStopIconSolid as BusStopIconSolidSharp, BusStopIconThin as BusStopIconThinSharp } from "../static/sharp/b.js";
import { BusStopIconLight as BusStopIconLightSharpDuotone, BusStopIconRegular as BusStopIconRegularSharpDuotone, BusStopIconSolid as BusStopIconSolidSharpDuotone, BusStopIconThin as BusStopIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BusStopIconLightClassic,
    "regular": BusStopIconRegularClassic,
    "solid": BusStopIconSolidClassic,
    "thin": BusStopIconThinClassic,
  },
  "duotone": {
    "default": BusStopIconDefaultDuotone,
    "light": BusStopIconLightDuotone,
    "regular": BusStopIconRegularDuotone,
    "thin": BusStopIconThinDuotone,
  },
  "sharp": {
    "light": BusStopIconLightSharp,
    "regular": BusStopIconRegularSharp,
    "solid": BusStopIconSolidSharp,
    "thin": BusStopIconThinSharp,
  },
  "sharp-duotone": {
    "light": BusStopIconLightSharpDuotone,
    "regular": BusStopIconRegularSharpDuotone,
    "solid": BusStopIconSolidSharpDuotone,
    "thin": BusStopIconThinSharpDuotone,
  },
};

export const BusStopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
