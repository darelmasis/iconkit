import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MapSignsIconLight as MapSignsIconLightClassic, MapSignsIconRegular as MapSignsIconRegularClassic, MapSignsIconSolid as MapSignsIconSolidClassic, MapSignsIconThin as MapSignsIconThinClassic } from "../static/classic/m.js";
import { MapSignsIconDefault as MapSignsIconDefaultDuotone, MapSignsIconLight as MapSignsIconLightDuotone, MapSignsIconRegular as MapSignsIconRegularDuotone, MapSignsIconThin as MapSignsIconThinDuotone } from "../static/duotone/m.js";
import { MapSignsIconLight as MapSignsIconLightSharp, MapSignsIconRegular as MapSignsIconRegularSharp, MapSignsIconSolid as MapSignsIconSolidSharp, MapSignsIconThin as MapSignsIconThinSharp } from "../static/sharp/m.js";
import { MapSignsIconLight as MapSignsIconLightSharpDuotone, MapSignsIconRegular as MapSignsIconRegularSharpDuotone, MapSignsIconSolid as MapSignsIconSolidSharpDuotone, MapSignsIconThin as MapSignsIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MapSignsIconLightClassic,
    "regular": MapSignsIconRegularClassic,
    "solid": MapSignsIconSolidClassic,
    "thin": MapSignsIconThinClassic,
  },
  "duotone": {
    "default": MapSignsIconDefaultDuotone,
    "light": MapSignsIconLightDuotone,
    "regular": MapSignsIconRegularDuotone,
    "thin": MapSignsIconThinDuotone,
  },
  "sharp": {
    "light": MapSignsIconLightSharp,
    "regular": MapSignsIconRegularSharp,
    "solid": MapSignsIconSolidSharp,
    "thin": MapSignsIconThinSharp,
  },
  "sharp-duotone": {
    "light": MapSignsIconLightSharpDuotone,
    "regular": MapSignsIconRegularSharpDuotone,
    "solid": MapSignsIconSolidSharpDuotone,
    "thin": MapSignsIconThinSharpDuotone,
  },
};

export const MapSignsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
