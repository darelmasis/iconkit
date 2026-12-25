import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaceOfWorshipIconLight as PlaceOfWorshipIconLightClassic, PlaceOfWorshipIconRegular as PlaceOfWorshipIconRegularClassic, PlaceOfWorshipIconSolid as PlaceOfWorshipIconSolidClassic, PlaceOfWorshipIconThin as PlaceOfWorshipIconThinClassic } from "../static/classic/p.js";
import { PlaceOfWorshipIconDefault as PlaceOfWorshipIconDefaultDuotone, PlaceOfWorshipIconLight as PlaceOfWorshipIconLightDuotone, PlaceOfWorshipIconRegular as PlaceOfWorshipIconRegularDuotone, PlaceOfWorshipIconThin as PlaceOfWorshipIconThinDuotone } from "../static/duotone/p.js";
import { PlaceOfWorshipIconLight as PlaceOfWorshipIconLightSharp, PlaceOfWorshipIconRegular as PlaceOfWorshipIconRegularSharp, PlaceOfWorshipIconSolid as PlaceOfWorshipIconSolidSharp, PlaceOfWorshipIconThin as PlaceOfWorshipIconThinSharp } from "../static/sharp/p.js";
import { PlaceOfWorshipIconLight as PlaceOfWorshipIconLightSharpDuotone, PlaceOfWorshipIconRegular as PlaceOfWorshipIconRegularSharpDuotone, PlaceOfWorshipIconSolid as PlaceOfWorshipIconSolidSharpDuotone, PlaceOfWorshipIconThin as PlaceOfWorshipIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaceOfWorshipIconLightClassic,
    "regular": PlaceOfWorshipIconRegularClassic,
    "solid": PlaceOfWorshipIconSolidClassic,
    "thin": PlaceOfWorshipIconThinClassic,
  },
  "duotone": {
    "default": PlaceOfWorshipIconDefaultDuotone,
    "light": PlaceOfWorshipIconLightDuotone,
    "regular": PlaceOfWorshipIconRegularDuotone,
    "thin": PlaceOfWorshipIconThinDuotone,
  },
  "sharp": {
    "light": PlaceOfWorshipIconLightSharp,
    "regular": PlaceOfWorshipIconRegularSharp,
    "solid": PlaceOfWorshipIconSolidSharp,
    "thin": PlaceOfWorshipIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaceOfWorshipIconLightSharpDuotone,
    "regular": PlaceOfWorshipIconRegularSharpDuotone,
    "solid": PlaceOfWorshipIconSolidSharpDuotone,
    "thin": PlaceOfWorshipIconThinSharpDuotone,
  },
};

export const PlaceOfWorshipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
