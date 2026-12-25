import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoffeeBeanIconLight as CoffeeBeanIconLightClassic, CoffeeBeanIconRegular as CoffeeBeanIconRegularClassic, CoffeeBeanIconSolid as CoffeeBeanIconSolidClassic, CoffeeBeanIconThin as CoffeeBeanIconThinClassic } from "../static/classic/c.js";
import { CoffeeBeanIconDefault as CoffeeBeanIconDefaultDuotone, CoffeeBeanIconLight as CoffeeBeanIconLightDuotone, CoffeeBeanIconRegular as CoffeeBeanIconRegularDuotone, CoffeeBeanIconThin as CoffeeBeanIconThinDuotone } from "../static/duotone/c.js";
import { CoffeeBeanIconLight as CoffeeBeanIconLightSharp, CoffeeBeanIconRegular as CoffeeBeanIconRegularSharp, CoffeeBeanIconSolid as CoffeeBeanIconSolidSharp, CoffeeBeanIconThin as CoffeeBeanIconThinSharp } from "../static/sharp/c.js";
import { CoffeeBeanIconLight as CoffeeBeanIconLightSharpDuotone, CoffeeBeanIconRegular as CoffeeBeanIconRegularSharpDuotone, CoffeeBeanIconSolid as CoffeeBeanIconSolidSharpDuotone, CoffeeBeanIconThin as CoffeeBeanIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoffeeBeanIconLightClassic,
    "regular": CoffeeBeanIconRegularClassic,
    "solid": CoffeeBeanIconSolidClassic,
    "thin": CoffeeBeanIconThinClassic,
  },
  "duotone": {
    "default": CoffeeBeanIconDefaultDuotone,
    "light": CoffeeBeanIconLightDuotone,
    "regular": CoffeeBeanIconRegularDuotone,
    "thin": CoffeeBeanIconThinDuotone,
  },
  "sharp": {
    "light": CoffeeBeanIconLightSharp,
    "regular": CoffeeBeanIconRegularSharp,
    "solid": CoffeeBeanIconSolidSharp,
    "thin": CoffeeBeanIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoffeeBeanIconLightSharpDuotone,
    "regular": CoffeeBeanIconRegularSharpDuotone,
    "solid": CoffeeBeanIconSolidSharpDuotone,
    "thin": CoffeeBeanIconThinSharpDuotone,
  },
};

export const CoffeeBeanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
