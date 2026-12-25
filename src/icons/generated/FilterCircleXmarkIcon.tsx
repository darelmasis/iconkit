import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilterCircleXmarkIconLight as FilterCircleXmarkIconLightClassic, FilterCircleXmarkIconRegular as FilterCircleXmarkIconRegularClassic, FilterCircleXmarkIconSolid as FilterCircleXmarkIconSolidClassic, FilterCircleXmarkIconThin as FilterCircleXmarkIconThinClassic } from "../static/classic/f.js";
import { FilterCircleXmarkIconDefault as FilterCircleXmarkIconDefaultDuotone, FilterCircleXmarkIconLight as FilterCircleXmarkIconLightDuotone, FilterCircleXmarkIconRegular as FilterCircleXmarkIconRegularDuotone, FilterCircleXmarkIconThin as FilterCircleXmarkIconThinDuotone } from "../static/duotone/f.js";
import { FilterCircleXmarkIconLight as FilterCircleXmarkIconLightSharp, FilterCircleXmarkIconRegular as FilterCircleXmarkIconRegularSharp, FilterCircleXmarkIconSolid as FilterCircleXmarkIconSolidSharp, FilterCircleXmarkIconThin as FilterCircleXmarkIconThinSharp } from "../static/sharp/f.js";
import { FilterCircleXmarkIconLight as FilterCircleXmarkIconLightSharpDuotone, FilterCircleXmarkIconRegular as FilterCircleXmarkIconRegularSharpDuotone, FilterCircleXmarkIconSolid as FilterCircleXmarkIconSolidSharpDuotone, FilterCircleXmarkIconThin as FilterCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilterCircleXmarkIconLightClassic,
    "regular": FilterCircleXmarkIconRegularClassic,
    "solid": FilterCircleXmarkIconSolidClassic,
    "thin": FilterCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": FilterCircleXmarkIconDefaultDuotone,
    "light": FilterCircleXmarkIconLightDuotone,
    "regular": FilterCircleXmarkIconRegularDuotone,
    "thin": FilterCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": FilterCircleXmarkIconLightSharp,
    "regular": FilterCircleXmarkIconRegularSharp,
    "solid": FilterCircleXmarkIconSolidSharp,
    "thin": FilterCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilterCircleXmarkIconLightSharpDuotone,
    "regular": FilterCircleXmarkIconRegularSharpDuotone,
    "solid": FilterCircleXmarkIconSolidSharpDuotone,
    "thin": FilterCircleXmarkIconThinSharpDuotone,
  },
};

export const FilterCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
