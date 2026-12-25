import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlantWiltIconLight as PlantWiltIconLightClassic, PlantWiltIconRegular as PlantWiltIconRegularClassic, PlantWiltIconSolid as PlantWiltIconSolidClassic, PlantWiltIconThin as PlantWiltIconThinClassic } from "../static/classic/p.js";
import { PlantWiltIconDefault as PlantWiltIconDefaultDuotone, PlantWiltIconLight as PlantWiltIconLightDuotone, PlantWiltIconRegular as PlantWiltIconRegularDuotone, PlantWiltIconThin as PlantWiltIconThinDuotone } from "../static/duotone/p.js";
import { PlantWiltIconLight as PlantWiltIconLightSharp, PlantWiltIconRegular as PlantWiltIconRegularSharp, PlantWiltIconSolid as PlantWiltIconSolidSharp, PlantWiltIconThin as PlantWiltIconThinSharp } from "../static/sharp/p.js";
import { PlantWiltIconLight as PlantWiltIconLightSharpDuotone, PlantWiltIconRegular as PlantWiltIconRegularSharpDuotone, PlantWiltIconSolid as PlantWiltIconSolidSharpDuotone, PlantWiltIconThin as PlantWiltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlantWiltIconLightClassic,
    "regular": PlantWiltIconRegularClassic,
    "solid": PlantWiltIconSolidClassic,
    "thin": PlantWiltIconThinClassic,
  },
  "duotone": {
    "default": PlantWiltIconDefaultDuotone,
    "light": PlantWiltIconLightDuotone,
    "regular": PlantWiltIconRegularDuotone,
    "thin": PlantWiltIconThinDuotone,
  },
  "sharp": {
    "light": PlantWiltIconLightSharp,
    "regular": PlantWiltIconRegularSharp,
    "solid": PlantWiltIconSolidSharp,
    "thin": PlantWiltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlantWiltIconLightSharpDuotone,
    "regular": PlantWiltIconRegularSharpDuotone,
    "solid": PlantWiltIconSolidSharpDuotone,
    "thin": PlantWiltIconThinSharpDuotone,
  },
};

export const PlantWiltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
