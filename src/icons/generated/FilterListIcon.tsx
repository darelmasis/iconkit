import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilterListIconLight as FilterListIconLightClassic, FilterListIconRegular as FilterListIconRegularClassic, FilterListIconSolid as FilterListIconSolidClassic, FilterListIconThin as FilterListIconThinClassic } from "../static/classic/f.js";
import { FilterListIconDefault as FilterListIconDefaultDuotone, FilterListIconLight as FilterListIconLightDuotone, FilterListIconRegular as FilterListIconRegularDuotone, FilterListIconThin as FilterListIconThinDuotone } from "../static/duotone/f.js";
import { FilterListIconLight as FilterListIconLightSharp, FilterListIconRegular as FilterListIconRegularSharp, FilterListIconSolid as FilterListIconSolidSharp, FilterListIconThin as FilterListIconThinSharp } from "../static/sharp/f.js";
import { FilterListIconLight as FilterListIconLightSharpDuotone, FilterListIconRegular as FilterListIconRegularSharpDuotone, FilterListIconSolid as FilterListIconSolidSharpDuotone, FilterListIconThin as FilterListIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilterListIconLightClassic,
    "regular": FilterListIconRegularClassic,
    "solid": FilterListIconSolidClassic,
    "thin": FilterListIconThinClassic,
  },
  "duotone": {
    "default": FilterListIconDefaultDuotone,
    "light": FilterListIconLightDuotone,
    "regular": FilterListIconRegularDuotone,
    "thin": FilterListIconThinDuotone,
  },
  "sharp": {
    "light": FilterListIconLightSharp,
    "regular": FilterListIconRegularSharp,
    "solid": FilterListIconSolidSharp,
    "thin": FilterListIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilterListIconLightSharpDuotone,
    "regular": FilterListIconRegularSharpDuotone,
    "solid": FilterListIconSolidSharpDuotone,
    "thin": FilterListIconThinSharpDuotone,
  },
};

export const FilterListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
