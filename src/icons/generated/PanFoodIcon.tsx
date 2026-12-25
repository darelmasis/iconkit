import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PanFoodIconLight as PanFoodIconLightClassic, PanFoodIconRegular as PanFoodIconRegularClassic, PanFoodIconSolid as PanFoodIconSolidClassic, PanFoodIconThin as PanFoodIconThinClassic } from "../static/classic/p.js";
import { PanFoodIconDefault as PanFoodIconDefaultDuotone, PanFoodIconLight as PanFoodIconLightDuotone, PanFoodIconRegular as PanFoodIconRegularDuotone, PanFoodIconThin as PanFoodIconThinDuotone } from "../static/duotone/p.js";
import { PanFoodIconLight as PanFoodIconLightSharp, PanFoodIconRegular as PanFoodIconRegularSharp, PanFoodIconSolid as PanFoodIconSolidSharp, PanFoodIconThin as PanFoodIconThinSharp } from "../static/sharp/p.js";
import { PanFoodIconLight as PanFoodIconLightSharpDuotone, PanFoodIconRegular as PanFoodIconRegularSharpDuotone, PanFoodIconSolid as PanFoodIconSolidSharpDuotone, PanFoodIconThin as PanFoodIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PanFoodIconLightClassic,
    "regular": PanFoodIconRegularClassic,
    "solid": PanFoodIconSolidClassic,
    "thin": PanFoodIconThinClassic,
  },
  "duotone": {
    "default": PanFoodIconDefaultDuotone,
    "light": PanFoodIconLightDuotone,
    "regular": PanFoodIconRegularDuotone,
    "thin": PanFoodIconThinDuotone,
  },
  "sharp": {
    "light": PanFoodIconLightSharp,
    "regular": PanFoodIconRegularSharp,
    "solid": PanFoodIconSolidSharp,
    "thin": PanFoodIconThinSharp,
  },
  "sharp-duotone": {
    "light": PanFoodIconLightSharpDuotone,
    "regular": PanFoodIconRegularSharpDuotone,
    "solid": PanFoodIconSolidSharpDuotone,
    "thin": PanFoodIconThinSharpDuotone,
  },
};

export const PanFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
