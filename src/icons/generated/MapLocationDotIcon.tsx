import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MapLocationDotIconLight as MapLocationDotIconLightClassic, MapLocationDotIconRegular as MapLocationDotIconRegularClassic, MapLocationDotIconSolid as MapLocationDotIconSolidClassic, MapLocationDotIconThin as MapLocationDotIconThinClassic } from "../static/classic/m.js";
import { MapLocationDotIconDefault as MapLocationDotIconDefaultDuotone, MapLocationDotIconLight as MapLocationDotIconLightDuotone, MapLocationDotIconRegular as MapLocationDotIconRegularDuotone, MapLocationDotIconThin as MapLocationDotIconThinDuotone } from "../static/duotone/m.js";
import { MapLocationDotIconLight as MapLocationDotIconLightSharp, MapLocationDotIconRegular as MapLocationDotIconRegularSharp, MapLocationDotIconSolid as MapLocationDotIconSolidSharp, MapLocationDotIconThin as MapLocationDotIconThinSharp } from "../static/sharp/m.js";
import { MapLocationDotIconLight as MapLocationDotIconLightSharpDuotone, MapLocationDotIconRegular as MapLocationDotIconRegularSharpDuotone, MapLocationDotIconSolid as MapLocationDotIconSolidSharpDuotone, MapLocationDotIconThin as MapLocationDotIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MapLocationDotIconLightClassic,
    "regular": MapLocationDotIconRegularClassic,
    "solid": MapLocationDotIconSolidClassic,
    "thin": MapLocationDotIconThinClassic,
  },
  "duotone": {
    "default": MapLocationDotIconDefaultDuotone,
    "light": MapLocationDotIconLightDuotone,
    "regular": MapLocationDotIconRegularDuotone,
    "thin": MapLocationDotIconThinDuotone,
  },
  "sharp": {
    "light": MapLocationDotIconLightSharp,
    "regular": MapLocationDotIconRegularSharp,
    "solid": MapLocationDotIconSolidSharp,
    "thin": MapLocationDotIconThinSharp,
  },
  "sharp-duotone": {
    "light": MapLocationDotIconLightSharpDuotone,
    "regular": MapLocationDotIconRegularSharpDuotone,
    "solid": MapLocationDotIconSolidSharpDuotone,
    "thin": MapLocationDotIconThinSharpDuotone,
  },
};

export const MapLocationDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
