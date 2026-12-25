import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlateUtensilsIconLight as PlateUtensilsIconLightClassic, PlateUtensilsIconRegular as PlateUtensilsIconRegularClassic, PlateUtensilsIconSolid as PlateUtensilsIconSolidClassic, PlateUtensilsIconThin as PlateUtensilsIconThinClassic } from "../static/classic/p.js";
import { PlateUtensilsIconDefault as PlateUtensilsIconDefaultDuotone, PlateUtensilsIconLight as PlateUtensilsIconLightDuotone, PlateUtensilsIconRegular as PlateUtensilsIconRegularDuotone, PlateUtensilsIconThin as PlateUtensilsIconThinDuotone } from "../static/duotone/p.js";
import { PlateUtensilsIconLight as PlateUtensilsIconLightSharp, PlateUtensilsIconRegular as PlateUtensilsIconRegularSharp, PlateUtensilsIconSolid as PlateUtensilsIconSolidSharp, PlateUtensilsIconThin as PlateUtensilsIconThinSharp } from "../static/sharp/p.js";
import { PlateUtensilsIconLight as PlateUtensilsIconLightSharpDuotone, PlateUtensilsIconRegular as PlateUtensilsIconRegularSharpDuotone, PlateUtensilsIconSolid as PlateUtensilsIconSolidSharpDuotone, PlateUtensilsIconThin as PlateUtensilsIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlateUtensilsIconLightClassic,
    "regular": PlateUtensilsIconRegularClassic,
    "solid": PlateUtensilsIconSolidClassic,
    "thin": PlateUtensilsIconThinClassic,
  },
  "duotone": {
    "default": PlateUtensilsIconDefaultDuotone,
    "light": PlateUtensilsIconLightDuotone,
    "regular": PlateUtensilsIconRegularDuotone,
    "thin": PlateUtensilsIconThinDuotone,
  },
  "sharp": {
    "light": PlateUtensilsIconLightSharp,
    "regular": PlateUtensilsIconRegularSharp,
    "solid": PlateUtensilsIconSolidSharp,
    "thin": PlateUtensilsIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlateUtensilsIconLightSharpDuotone,
    "regular": PlateUtensilsIconRegularSharpDuotone,
    "solid": PlateUtensilsIconSolidSharpDuotone,
    "thin": PlateUtensilsIconThinSharpDuotone,
  },
};

export const PlateUtensilsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
