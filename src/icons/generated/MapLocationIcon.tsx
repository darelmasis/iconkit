import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MapLocationIconLight as MapLocationIconLightClassic, MapLocationIconRegular as MapLocationIconRegularClassic, MapLocationIconSolid as MapLocationIconSolidClassic, MapLocationIconThin as MapLocationIconThinClassic } from "../static/classic/m.js";
import { MapLocationIconDefault as MapLocationIconDefaultDuotone, MapLocationIconLight as MapLocationIconLightDuotone, MapLocationIconRegular as MapLocationIconRegularDuotone, MapLocationIconThin as MapLocationIconThinDuotone } from "../static/duotone/m.js";
import { MapLocationIconLight as MapLocationIconLightSharp, MapLocationIconRegular as MapLocationIconRegularSharp, MapLocationIconSolid as MapLocationIconSolidSharp, MapLocationIconThin as MapLocationIconThinSharp } from "../static/sharp/m.js";
import { MapLocationIconLight as MapLocationIconLightSharpDuotone, MapLocationIconRegular as MapLocationIconRegularSharpDuotone, MapLocationIconSolid as MapLocationIconSolidSharpDuotone, MapLocationIconThin as MapLocationIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MapLocationIconLightClassic,
    "regular": MapLocationIconRegularClassic,
    "solid": MapLocationIconSolidClassic,
    "thin": MapLocationIconThinClassic,
  },
  "duotone": {
    "default": MapLocationIconDefaultDuotone,
    "light": MapLocationIconLightDuotone,
    "regular": MapLocationIconRegularDuotone,
    "thin": MapLocationIconThinDuotone,
  },
  "sharp": {
    "light": MapLocationIconLightSharp,
    "regular": MapLocationIconRegularSharp,
    "solid": MapLocationIconSolidSharp,
    "thin": MapLocationIconThinSharp,
  },
  "sharp-duotone": {
    "light": MapLocationIconLightSharpDuotone,
    "regular": MapLocationIconRegularSharpDuotone,
    "solid": MapLocationIconSolidSharpDuotone,
    "thin": MapLocationIconThinSharpDuotone,
  },
};

export const MapLocationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
