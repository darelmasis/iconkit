import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MapPinIconLight as MapPinIconLightClassic, MapPinIconRegular as MapPinIconRegularClassic, MapPinIconSolid as MapPinIconSolidClassic, MapPinIconThin as MapPinIconThinClassic } from "../static/classic/m.js";
import { MapPinIconDefault as MapPinIconDefaultDuotone, MapPinIconLight as MapPinIconLightDuotone, MapPinIconRegular as MapPinIconRegularDuotone, MapPinIconThin as MapPinIconThinDuotone } from "../static/duotone/m.js";
import { MapPinIconLight as MapPinIconLightSharp, MapPinIconRegular as MapPinIconRegularSharp, MapPinIconSolid as MapPinIconSolidSharp, MapPinIconThin as MapPinIconThinSharp } from "../static/sharp/m.js";
import { MapPinIconLight as MapPinIconLightSharpDuotone, MapPinIconRegular as MapPinIconRegularSharpDuotone, MapPinIconSolid as MapPinIconSolidSharpDuotone, MapPinIconThin as MapPinIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MapPinIconLightClassic,
    "regular": MapPinIconRegularClassic,
    "solid": MapPinIconSolidClassic,
    "thin": MapPinIconThinClassic,
  },
  "duotone": {
    "default": MapPinIconDefaultDuotone,
    "light": MapPinIconLightDuotone,
    "regular": MapPinIconRegularDuotone,
    "thin": MapPinIconThinDuotone,
  },
  "sharp": {
    "light": MapPinIconLightSharp,
    "regular": MapPinIconRegularSharp,
    "solid": MapPinIconSolidSharp,
    "thin": MapPinIconThinSharp,
  },
  "sharp-duotone": {
    "light": MapPinIconLightSharpDuotone,
    "regular": MapPinIconRegularSharpDuotone,
    "solid": MapPinIconSolidSharpDuotone,
    "thin": MapPinIconThinSharpDuotone,
  },
};

export const MapPinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
