import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleSortDownIconLight as CircleSortDownIconLightClassic, CircleSortDownIconRegular as CircleSortDownIconRegularClassic, CircleSortDownIconSolid as CircleSortDownIconSolidClassic, CircleSortDownIconThin as CircleSortDownIconThinClassic } from "../static/classic/c.js";
import { CircleSortDownIconDefault as CircleSortDownIconDefaultDuotone, CircleSortDownIconLight as CircleSortDownIconLightDuotone, CircleSortDownIconRegular as CircleSortDownIconRegularDuotone, CircleSortDownIconThin as CircleSortDownIconThinDuotone } from "../static/duotone/c.js";
import { CircleSortDownIconLight as CircleSortDownIconLightSharp, CircleSortDownIconRegular as CircleSortDownIconRegularSharp, CircleSortDownIconSolid as CircleSortDownIconSolidSharp, CircleSortDownIconThin as CircleSortDownIconThinSharp } from "../static/sharp/c.js";
import { CircleSortDownIconLight as CircleSortDownIconLightSharpDuotone, CircleSortDownIconRegular as CircleSortDownIconRegularSharpDuotone, CircleSortDownIconSolid as CircleSortDownIconSolidSharpDuotone, CircleSortDownIconThin as CircleSortDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleSortDownIconLightClassic,
    "regular": CircleSortDownIconRegularClassic,
    "solid": CircleSortDownIconSolidClassic,
    "thin": CircleSortDownIconThinClassic,
  },
  "duotone": {
    "default": CircleSortDownIconDefaultDuotone,
    "light": CircleSortDownIconLightDuotone,
    "regular": CircleSortDownIconRegularDuotone,
    "thin": CircleSortDownIconThinDuotone,
  },
  "sharp": {
    "light": CircleSortDownIconLightSharp,
    "regular": CircleSortDownIconRegularSharp,
    "solid": CircleSortDownIconSolidSharp,
    "thin": CircleSortDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleSortDownIconLightSharpDuotone,
    "regular": CircleSortDownIconRegularSharpDuotone,
    "solid": CircleSortDownIconSolidSharpDuotone,
    "thin": CircleSortDownIconThinSharpDuotone,
  },
};

export const CircleSortDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
