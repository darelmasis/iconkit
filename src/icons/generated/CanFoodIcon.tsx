import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CanFoodIconLight as CanFoodIconLightClassic, CanFoodIconRegular as CanFoodIconRegularClassic, CanFoodIconSolid as CanFoodIconSolidClassic, CanFoodIconThin as CanFoodIconThinClassic } from "../static/classic/c.js";
import { CanFoodIconDefault as CanFoodIconDefaultDuotone, CanFoodIconLight as CanFoodIconLightDuotone, CanFoodIconRegular as CanFoodIconRegularDuotone, CanFoodIconThin as CanFoodIconThinDuotone } from "../static/duotone/c.js";
import { CanFoodIconLight as CanFoodIconLightSharp, CanFoodIconRegular as CanFoodIconRegularSharp, CanFoodIconSolid as CanFoodIconSolidSharp, CanFoodIconThin as CanFoodIconThinSharp } from "../static/sharp/c.js";
import { CanFoodIconLight as CanFoodIconLightSharpDuotone, CanFoodIconRegular as CanFoodIconRegularSharpDuotone, CanFoodIconSolid as CanFoodIconSolidSharpDuotone, CanFoodIconThin as CanFoodIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CanFoodIconLightClassic,
    "regular": CanFoodIconRegularClassic,
    "solid": CanFoodIconSolidClassic,
    "thin": CanFoodIconThinClassic,
  },
  "duotone": {
    "default": CanFoodIconDefaultDuotone,
    "light": CanFoodIconLightDuotone,
    "regular": CanFoodIconRegularDuotone,
    "thin": CanFoodIconThinDuotone,
  },
  "sharp": {
    "light": CanFoodIconLightSharp,
    "regular": CanFoodIconRegularSharp,
    "solid": CanFoodIconSolidSharp,
    "thin": CanFoodIconThinSharp,
  },
  "sharp-duotone": {
    "light": CanFoodIconLightSharpDuotone,
    "regular": CanFoodIconRegularSharpDuotone,
    "solid": CanFoodIconSolidSharpDuotone,
    "thin": CanFoodIconThinSharpDuotone,
  },
};

export const CanFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
