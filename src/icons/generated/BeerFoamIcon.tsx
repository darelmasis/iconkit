import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BeerFoamIconLight as BeerFoamIconLightClassic, BeerFoamIconRegular as BeerFoamIconRegularClassic, BeerFoamIconSolid as BeerFoamIconSolidClassic, BeerFoamIconThin as BeerFoamIconThinClassic } from "../static/classic/b.js";
import { BeerFoamIconDefault as BeerFoamIconDefaultDuotone, BeerFoamIconLight as BeerFoamIconLightDuotone, BeerFoamIconRegular as BeerFoamIconRegularDuotone, BeerFoamIconThin as BeerFoamIconThinDuotone } from "../static/duotone/b.js";
import { BeerFoamIconLight as BeerFoamIconLightSharp, BeerFoamIconRegular as BeerFoamIconRegularSharp, BeerFoamIconSolid as BeerFoamIconSolidSharp, BeerFoamIconThin as BeerFoamIconThinSharp } from "../static/sharp/b.js";
import { BeerFoamIconLight as BeerFoamIconLightSharpDuotone, BeerFoamIconRegular as BeerFoamIconRegularSharpDuotone, BeerFoamIconSolid as BeerFoamIconSolidSharpDuotone, BeerFoamIconThin as BeerFoamIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BeerFoamIconLightClassic,
    "regular": BeerFoamIconRegularClassic,
    "solid": BeerFoamIconSolidClassic,
    "thin": BeerFoamIconThinClassic,
  },
  "duotone": {
    "default": BeerFoamIconDefaultDuotone,
    "light": BeerFoamIconLightDuotone,
    "regular": BeerFoamIconRegularDuotone,
    "thin": BeerFoamIconThinDuotone,
  },
  "sharp": {
    "light": BeerFoamIconLightSharp,
    "regular": BeerFoamIconRegularSharp,
    "solid": BeerFoamIconSolidSharp,
    "thin": BeerFoamIconThinSharp,
  },
  "sharp-duotone": {
    "light": BeerFoamIconLightSharpDuotone,
    "regular": BeerFoamIconRegularSharpDuotone,
    "solid": BeerFoamIconSolidSharpDuotone,
    "thin": BeerFoamIconThinSharpDuotone,
  },
};

export const BeerFoamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
