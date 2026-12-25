import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridVerticalIconLight as GridVerticalIconLightClassic, GridVerticalIconRegular as GridVerticalIconRegularClassic, GridVerticalIconSolid as GridVerticalIconSolidClassic, GridVerticalIconThin as GridVerticalIconThinClassic } from "../static/classic/g.js";
import { GridVerticalIconDefault as GridVerticalIconDefaultDuotone, GridVerticalIconLight as GridVerticalIconLightDuotone, GridVerticalIconRegular as GridVerticalIconRegularDuotone, GridVerticalIconThin as GridVerticalIconThinDuotone } from "../static/duotone/g.js";
import { GridVerticalIconLight as GridVerticalIconLightSharp, GridVerticalIconRegular as GridVerticalIconRegularSharp, GridVerticalIconSolid as GridVerticalIconSolidSharp, GridVerticalIconThin as GridVerticalIconThinSharp } from "../static/sharp/g.js";
import { GridVerticalIconLight as GridVerticalIconLightSharpDuotone, GridVerticalIconRegular as GridVerticalIconRegularSharpDuotone, GridVerticalIconSolid as GridVerticalIconSolidSharpDuotone, GridVerticalIconThin as GridVerticalIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridVerticalIconLightClassic,
    "regular": GridVerticalIconRegularClassic,
    "solid": GridVerticalIconSolidClassic,
    "thin": GridVerticalIconThinClassic,
  },
  "duotone": {
    "default": GridVerticalIconDefaultDuotone,
    "light": GridVerticalIconLightDuotone,
    "regular": GridVerticalIconRegularDuotone,
    "thin": GridVerticalIconThinDuotone,
  },
  "sharp": {
    "light": GridVerticalIconLightSharp,
    "regular": GridVerticalIconRegularSharp,
    "solid": GridVerticalIconSolidSharp,
    "thin": GridVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": GridVerticalIconLightSharpDuotone,
    "regular": GridVerticalIconRegularSharpDuotone,
    "solid": GridVerticalIconSolidSharpDuotone,
    "thin": GridVerticalIconThinSharpDuotone,
  },
};

export const GridVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
