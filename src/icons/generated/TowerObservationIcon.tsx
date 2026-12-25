import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TowerObservationIconLight as TowerObservationIconLightClassic, TowerObservationIconRegular as TowerObservationIconRegularClassic, TowerObservationIconSolid as TowerObservationIconSolidClassic, TowerObservationIconThin as TowerObservationIconThinClassic } from "../static/classic/t.js";
import { TowerObservationIconDefault as TowerObservationIconDefaultDuotone, TowerObservationIconLight as TowerObservationIconLightDuotone, TowerObservationIconRegular as TowerObservationIconRegularDuotone, TowerObservationIconThin as TowerObservationIconThinDuotone } from "../static/duotone/t.js";
import { TowerObservationIconLight as TowerObservationIconLightSharp, TowerObservationIconRegular as TowerObservationIconRegularSharp, TowerObservationIconSolid as TowerObservationIconSolidSharp, TowerObservationIconThin as TowerObservationIconThinSharp } from "../static/sharp/t.js";
import { TowerObservationIconLight as TowerObservationIconLightSharpDuotone, TowerObservationIconRegular as TowerObservationIconRegularSharpDuotone, TowerObservationIconSolid as TowerObservationIconSolidSharpDuotone, TowerObservationIconThin as TowerObservationIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TowerObservationIconLightClassic,
    "regular": TowerObservationIconRegularClassic,
    "solid": TowerObservationIconSolidClassic,
    "thin": TowerObservationIconThinClassic,
  },
  "duotone": {
    "default": TowerObservationIconDefaultDuotone,
    "light": TowerObservationIconLightDuotone,
    "regular": TowerObservationIconRegularDuotone,
    "thin": TowerObservationIconThinDuotone,
  },
  "sharp": {
    "light": TowerObservationIconLightSharp,
    "regular": TowerObservationIconRegularSharp,
    "solid": TowerObservationIconSolidSharp,
    "thin": TowerObservationIconThinSharp,
  },
  "sharp-duotone": {
    "light": TowerObservationIconLightSharpDuotone,
    "regular": TowerObservationIconRegularSharpDuotone,
    "solid": TowerObservationIconSolidSharpDuotone,
    "thin": TowerObservationIconThinSharpDuotone,
  },
};

export const TowerObservationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
