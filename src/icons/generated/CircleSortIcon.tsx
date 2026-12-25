import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleSortIconLight as CircleSortIconLightClassic, CircleSortIconRegular as CircleSortIconRegularClassic, CircleSortIconSolid as CircleSortIconSolidClassic, CircleSortIconThin as CircleSortIconThinClassic } from "../static/classic/c.js";
import { CircleSortIconDefault as CircleSortIconDefaultDuotone, CircleSortIconLight as CircleSortIconLightDuotone, CircleSortIconRegular as CircleSortIconRegularDuotone, CircleSortIconThin as CircleSortIconThinDuotone } from "../static/duotone/c.js";
import { CircleSortIconLight as CircleSortIconLightSharp, CircleSortIconRegular as CircleSortIconRegularSharp, CircleSortIconSolid as CircleSortIconSolidSharp, CircleSortIconThin as CircleSortIconThinSharp } from "../static/sharp/c.js";
import { CircleSortIconLight as CircleSortIconLightSharpDuotone, CircleSortIconRegular as CircleSortIconRegularSharpDuotone, CircleSortIconSolid as CircleSortIconSolidSharpDuotone, CircleSortIconThin as CircleSortIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleSortIconLightClassic,
    "regular": CircleSortIconRegularClassic,
    "solid": CircleSortIconSolidClassic,
    "thin": CircleSortIconThinClassic,
  },
  "duotone": {
    "default": CircleSortIconDefaultDuotone,
    "light": CircleSortIconLightDuotone,
    "regular": CircleSortIconRegularDuotone,
    "thin": CircleSortIconThinDuotone,
  },
  "sharp": {
    "light": CircleSortIconLightSharp,
    "regular": CircleSortIconRegularSharp,
    "solid": CircleSortIconSolidSharp,
    "thin": CircleSortIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleSortIconLightSharpDuotone,
    "regular": CircleSortIconRegularSharpDuotone,
    "solid": CircleSortIconSolidSharpDuotone,
    "thin": CircleSortIconThinSharpDuotone,
  },
};

export const CircleSortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
