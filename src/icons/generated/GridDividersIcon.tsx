import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridDividersIconLight as GridDividersIconLightClassic, GridDividersIconRegular as GridDividersIconRegularClassic, GridDividersIconSolid as GridDividersIconSolidClassic, GridDividersIconThin as GridDividersIconThinClassic } from "../static/classic/g.js";
import { GridDividersIconDefault as GridDividersIconDefaultDuotone, GridDividersIconLight as GridDividersIconLightDuotone, GridDividersIconRegular as GridDividersIconRegularDuotone, GridDividersIconThin as GridDividersIconThinDuotone } from "../static/duotone/g.js";
import { GridDividersIconLight as GridDividersIconLightSharp, GridDividersIconRegular as GridDividersIconRegularSharp, GridDividersIconSolid as GridDividersIconSolidSharp, GridDividersIconThin as GridDividersIconThinSharp } from "../static/sharp/g.js";
import { GridDividersIconLight as GridDividersIconLightSharpDuotone, GridDividersIconRegular as GridDividersIconRegularSharpDuotone, GridDividersIconSolid as GridDividersIconSolidSharpDuotone, GridDividersIconThin as GridDividersIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridDividersIconLightClassic,
    "regular": GridDividersIconRegularClassic,
    "solid": GridDividersIconSolidClassic,
    "thin": GridDividersIconThinClassic,
  },
  "duotone": {
    "default": GridDividersIconDefaultDuotone,
    "light": GridDividersIconLightDuotone,
    "regular": GridDividersIconRegularDuotone,
    "thin": GridDividersIconThinDuotone,
  },
  "sharp": {
    "light": GridDividersIconLightSharp,
    "regular": GridDividersIconRegularSharp,
    "solid": GridDividersIconSolidSharp,
    "thin": GridDividersIconThinSharp,
  },
  "sharp-duotone": {
    "light": GridDividersIconLightSharpDuotone,
    "regular": GridDividersIconRegularSharpDuotone,
    "solid": GridDividersIconSolidSharpDuotone,
    "thin": GridDividersIconThinSharpDuotone,
  },
};

export const GridDividersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
