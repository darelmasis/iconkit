import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilterCircleDollarIconLight as FilterCircleDollarIconLightClassic, FilterCircleDollarIconRegular as FilterCircleDollarIconRegularClassic, FilterCircleDollarIconSolid as FilterCircleDollarIconSolidClassic, FilterCircleDollarIconThin as FilterCircleDollarIconThinClassic } from "../static/classic/f.js";
import { FilterCircleDollarIconDefault as FilterCircleDollarIconDefaultDuotone, FilterCircleDollarIconLight as FilterCircleDollarIconLightDuotone, FilterCircleDollarIconRegular as FilterCircleDollarIconRegularDuotone, FilterCircleDollarIconThin as FilterCircleDollarIconThinDuotone } from "../static/duotone/f.js";
import { FilterCircleDollarIconLight as FilterCircleDollarIconLightSharp, FilterCircleDollarIconRegular as FilterCircleDollarIconRegularSharp, FilterCircleDollarIconSolid as FilterCircleDollarIconSolidSharp, FilterCircleDollarIconThin as FilterCircleDollarIconThinSharp } from "../static/sharp/f.js";
import { FilterCircleDollarIconLight as FilterCircleDollarIconLightSharpDuotone, FilterCircleDollarIconRegular as FilterCircleDollarIconRegularSharpDuotone, FilterCircleDollarIconSolid as FilterCircleDollarIconSolidSharpDuotone, FilterCircleDollarIconThin as FilterCircleDollarIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilterCircleDollarIconLightClassic,
    "regular": FilterCircleDollarIconRegularClassic,
    "solid": FilterCircleDollarIconSolidClassic,
    "thin": FilterCircleDollarIconThinClassic,
  },
  "duotone": {
    "default": FilterCircleDollarIconDefaultDuotone,
    "light": FilterCircleDollarIconLightDuotone,
    "regular": FilterCircleDollarIconRegularDuotone,
    "thin": FilterCircleDollarIconThinDuotone,
  },
  "sharp": {
    "light": FilterCircleDollarIconLightSharp,
    "regular": FilterCircleDollarIconRegularSharp,
    "solid": FilterCircleDollarIconSolidSharp,
    "thin": FilterCircleDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilterCircleDollarIconLightSharpDuotone,
    "regular": FilterCircleDollarIconRegularSharpDuotone,
    "solid": FilterCircleDollarIconSolidSharpDuotone,
    "thin": FilterCircleDollarIconThinSharpDuotone,
  },
};

export const FilterCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
