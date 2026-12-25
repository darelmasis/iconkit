import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneArrivalIconLight as PlaneArrivalIconLightClassic, PlaneArrivalIconRegular as PlaneArrivalIconRegularClassic, PlaneArrivalIconSolid as PlaneArrivalIconSolidClassic, PlaneArrivalIconThin as PlaneArrivalIconThinClassic } from "../static/classic/p.js";
import { PlaneArrivalIconDefault as PlaneArrivalIconDefaultDuotone, PlaneArrivalIconLight as PlaneArrivalIconLightDuotone, PlaneArrivalIconRegular as PlaneArrivalIconRegularDuotone, PlaneArrivalIconThin as PlaneArrivalIconThinDuotone } from "../static/duotone/p.js";
import { PlaneArrivalIconLight as PlaneArrivalIconLightSharp, PlaneArrivalIconRegular as PlaneArrivalIconRegularSharp, PlaneArrivalIconSolid as PlaneArrivalIconSolidSharp, PlaneArrivalIconThin as PlaneArrivalIconThinSharp } from "../static/sharp/p.js";
import { PlaneArrivalIconLight as PlaneArrivalIconLightSharpDuotone, PlaneArrivalIconRegular as PlaneArrivalIconRegularSharpDuotone, PlaneArrivalIconSolid as PlaneArrivalIconSolidSharpDuotone, PlaneArrivalIconThin as PlaneArrivalIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneArrivalIconLightClassic,
    "regular": PlaneArrivalIconRegularClassic,
    "solid": PlaneArrivalIconSolidClassic,
    "thin": PlaneArrivalIconThinClassic,
  },
  "duotone": {
    "default": PlaneArrivalIconDefaultDuotone,
    "light": PlaneArrivalIconLightDuotone,
    "regular": PlaneArrivalIconRegularDuotone,
    "thin": PlaneArrivalIconThinDuotone,
  },
  "sharp": {
    "light": PlaneArrivalIconLightSharp,
    "regular": PlaneArrivalIconRegularSharp,
    "solid": PlaneArrivalIconSolidSharp,
    "thin": PlaneArrivalIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneArrivalIconLightSharpDuotone,
    "regular": PlaneArrivalIconRegularSharpDuotone,
    "solid": PlaneArrivalIconSolidSharpDuotone,
    "thin": PlaneArrivalIconThinSharpDuotone,
  },
};

export const PlaneArrivalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
