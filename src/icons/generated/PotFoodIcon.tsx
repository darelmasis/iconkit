import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PotFoodIconLight as PotFoodIconLightClassic, PotFoodIconRegular as PotFoodIconRegularClassic, PotFoodIconSolid as PotFoodIconSolidClassic, PotFoodIconThin as PotFoodIconThinClassic } from "../static/classic/p.js";
import { PotFoodIconDefault as PotFoodIconDefaultDuotone, PotFoodIconLight as PotFoodIconLightDuotone, PotFoodIconRegular as PotFoodIconRegularDuotone, PotFoodIconThin as PotFoodIconThinDuotone } from "../static/duotone/p.js";
import { PotFoodIconLight as PotFoodIconLightSharp, PotFoodIconRegular as PotFoodIconRegularSharp, PotFoodIconSolid as PotFoodIconSolidSharp, PotFoodIconThin as PotFoodIconThinSharp } from "../static/sharp/p.js";
import { PotFoodIconLight as PotFoodIconLightSharpDuotone, PotFoodIconRegular as PotFoodIconRegularSharpDuotone, PotFoodIconSolid as PotFoodIconSolidSharpDuotone, PotFoodIconThin as PotFoodIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PotFoodIconLightClassic,
    "regular": PotFoodIconRegularClassic,
    "solid": PotFoodIconSolidClassic,
    "thin": PotFoodIconThinClassic,
  },
  "duotone": {
    "default": PotFoodIconDefaultDuotone,
    "light": PotFoodIconLightDuotone,
    "regular": PotFoodIconRegularDuotone,
    "thin": PotFoodIconThinDuotone,
  },
  "sharp": {
    "light": PotFoodIconLightSharp,
    "regular": PotFoodIconRegularSharp,
    "solid": PotFoodIconSolidSharp,
    "thin": PotFoodIconThinSharp,
  },
  "sharp-duotone": {
    "light": PotFoodIconLightSharpDuotone,
    "regular": PotFoodIconRegularSharpDuotone,
    "solid": PotFoodIconSolidSharpDuotone,
    "thin": PotFoodIconThinSharpDuotone,
  },
};

export const PotFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
