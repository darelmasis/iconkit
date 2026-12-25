import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlateWheatIconLight as PlateWheatIconLightClassic, PlateWheatIconRegular as PlateWheatIconRegularClassic, PlateWheatIconSolid as PlateWheatIconSolidClassic, PlateWheatIconThin as PlateWheatIconThinClassic } from "../static/classic/p.js";
import { PlateWheatIconDefault as PlateWheatIconDefaultDuotone, PlateWheatIconLight as PlateWheatIconLightDuotone, PlateWheatIconRegular as PlateWheatIconRegularDuotone, PlateWheatIconThin as PlateWheatIconThinDuotone } from "../static/duotone/p.js";
import { PlateWheatIconLight as PlateWheatIconLightSharp, PlateWheatIconRegular as PlateWheatIconRegularSharp, PlateWheatIconSolid as PlateWheatIconSolidSharp, PlateWheatIconThin as PlateWheatIconThinSharp } from "../static/sharp/p.js";
import { PlateWheatIconLight as PlateWheatIconLightSharpDuotone, PlateWheatIconRegular as PlateWheatIconRegularSharpDuotone, PlateWheatIconSolid as PlateWheatIconSolidSharpDuotone, PlateWheatIconThin as PlateWheatIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlateWheatIconLightClassic,
    "regular": PlateWheatIconRegularClassic,
    "solid": PlateWheatIconSolidClassic,
    "thin": PlateWheatIconThinClassic,
  },
  "duotone": {
    "default": PlateWheatIconDefaultDuotone,
    "light": PlateWheatIconLightDuotone,
    "regular": PlateWheatIconRegularDuotone,
    "thin": PlateWheatIconThinDuotone,
  },
  "sharp": {
    "light": PlateWheatIconLightSharp,
    "regular": PlateWheatIconRegularSharp,
    "solid": PlateWheatIconSolidSharp,
    "thin": PlateWheatIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlateWheatIconLightSharpDuotone,
    "regular": PlateWheatIconRegularSharpDuotone,
    "solid": PlateWheatIconSolidSharpDuotone,
    "thin": PlateWheatIconThinSharpDuotone,
  },
};

export const PlateWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
