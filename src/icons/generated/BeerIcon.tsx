import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BeerIconLight as BeerIconLightClassic, BeerIconRegular as BeerIconRegularClassic, BeerIconSolid as BeerIconSolidClassic, BeerIconThin as BeerIconThinClassic } from "../static/classic/b.js";
import { BeerIconDefault as BeerIconDefaultDuotone, BeerIconLight as BeerIconLightDuotone, BeerIconRegular as BeerIconRegularDuotone, BeerIconThin as BeerIconThinDuotone } from "../static/duotone/b.js";
import { BeerIconLight as BeerIconLightSharp, BeerIconRegular as BeerIconRegularSharp, BeerIconSolid as BeerIconSolidSharp, BeerIconThin as BeerIconThinSharp } from "../static/sharp/b.js";
import { BeerIconLight as BeerIconLightSharpDuotone, BeerIconRegular as BeerIconRegularSharpDuotone, BeerIconSolid as BeerIconSolidSharpDuotone, BeerIconThin as BeerIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BeerIconLightClassic,
    "regular": BeerIconRegularClassic,
    "solid": BeerIconSolidClassic,
    "thin": BeerIconThinClassic,
  },
  "duotone": {
    "default": BeerIconDefaultDuotone,
    "light": BeerIconLightDuotone,
    "regular": BeerIconRegularDuotone,
    "thin": BeerIconThinDuotone,
  },
  "sharp": {
    "light": BeerIconLightSharp,
    "regular": BeerIconRegularSharp,
    "solid": BeerIconSolidSharp,
    "thin": BeerIconThinSharp,
  },
  "sharp-duotone": {
    "light": BeerIconLightSharpDuotone,
    "regular": BeerIconRegularSharpDuotone,
    "solid": BeerIconSolidSharpDuotone,
    "thin": BeerIconThinSharpDuotone,
  },
};

export const BeerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
