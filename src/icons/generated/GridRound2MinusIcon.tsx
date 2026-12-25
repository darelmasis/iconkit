import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridRound2MinusIconLight as GridRound2MinusIconLightClassic, GridRound2MinusIconRegular as GridRound2MinusIconRegularClassic, GridRound2MinusIconSolid as GridRound2MinusIconSolidClassic, GridRound2MinusIconThin as GridRound2MinusIconThinClassic } from "../static/classic/g.js";
import { GridRound2MinusIconDefault as GridRound2MinusIconDefaultDuotone, GridRound2MinusIconLight as GridRound2MinusIconLightDuotone, GridRound2MinusIconRegular as GridRound2MinusIconRegularDuotone, GridRound2MinusIconThin as GridRound2MinusIconThinDuotone } from "../static/duotone/g.js";
import { GridRound2MinusIconLight as GridRound2MinusIconLightSharp, GridRound2MinusIconRegular as GridRound2MinusIconRegularSharp, GridRound2MinusIconSolid as GridRound2MinusIconSolidSharp, GridRound2MinusIconThin as GridRound2MinusIconThinSharp } from "../static/sharp/g.js";
import { GridRound2MinusIconLight as GridRound2MinusIconLightSharpDuotone, GridRound2MinusIconRegular as GridRound2MinusIconRegularSharpDuotone, GridRound2MinusIconSolid as GridRound2MinusIconSolidSharpDuotone, GridRound2MinusIconThin as GridRound2MinusIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridRound2MinusIconLightClassic,
    "regular": GridRound2MinusIconRegularClassic,
    "solid": GridRound2MinusIconSolidClassic,
    "thin": GridRound2MinusIconThinClassic,
  },
  "duotone": {
    "default": GridRound2MinusIconDefaultDuotone,
    "light": GridRound2MinusIconLightDuotone,
    "regular": GridRound2MinusIconRegularDuotone,
    "thin": GridRound2MinusIconThinDuotone,
  },
  "sharp": {
    "light": GridRound2MinusIconLightSharp,
    "regular": GridRound2MinusIconRegularSharp,
    "solid": GridRound2MinusIconSolidSharp,
    "thin": GridRound2MinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": GridRound2MinusIconLightSharpDuotone,
    "regular": GridRound2MinusIconRegularSharpDuotone,
    "solid": GridRound2MinusIconSolidSharpDuotone,
    "thin": GridRound2MinusIconThinSharpDuotone,
  },
};

export const GridRound2MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
