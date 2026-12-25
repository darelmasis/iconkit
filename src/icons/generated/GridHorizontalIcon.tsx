import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridHorizontalIconLight as GridHorizontalIconLightClassic, GridHorizontalIconRegular as GridHorizontalIconRegularClassic, GridHorizontalIconSolid as GridHorizontalIconSolidClassic, GridHorizontalIconThin as GridHorizontalIconThinClassic } from "../static/classic/g.js";
import { GridHorizontalIconDefault as GridHorizontalIconDefaultDuotone, GridHorizontalIconLight as GridHorizontalIconLightDuotone, GridHorizontalIconRegular as GridHorizontalIconRegularDuotone, GridHorizontalIconThin as GridHorizontalIconThinDuotone } from "../static/duotone/g.js";
import { GridHorizontalIconLight as GridHorizontalIconLightSharp, GridHorizontalIconRegular as GridHorizontalIconRegularSharp, GridHorizontalIconSolid as GridHorizontalIconSolidSharp, GridHorizontalIconThin as GridHorizontalIconThinSharp } from "../static/sharp/g.js";
import { GridHorizontalIconLight as GridHorizontalIconLightSharpDuotone, GridHorizontalIconRegular as GridHorizontalIconRegularSharpDuotone, GridHorizontalIconSolid as GridHorizontalIconSolidSharpDuotone, GridHorizontalIconThin as GridHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridHorizontalIconLightClassic,
    "regular": GridHorizontalIconRegularClassic,
    "solid": GridHorizontalIconSolidClassic,
    "thin": GridHorizontalIconThinClassic,
  },
  "duotone": {
    "default": GridHorizontalIconDefaultDuotone,
    "light": GridHorizontalIconLightDuotone,
    "regular": GridHorizontalIconRegularDuotone,
    "thin": GridHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": GridHorizontalIconLightSharp,
    "regular": GridHorizontalIconRegularSharp,
    "solid": GridHorizontalIconSolidSharp,
    "thin": GridHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": GridHorizontalIconLightSharpDuotone,
    "regular": GridHorizontalIconRegularSharpDuotone,
    "solid": GridHorizontalIconSolidSharpDuotone,
    "thin": GridHorizontalIconThinSharpDuotone,
  },
};

export const GridHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
