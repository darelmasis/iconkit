import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurgerCheeseIconLight as BurgerCheeseIconLightClassic, BurgerCheeseIconRegular as BurgerCheeseIconRegularClassic, BurgerCheeseIconSolid as BurgerCheeseIconSolidClassic, BurgerCheeseIconThin as BurgerCheeseIconThinClassic } from "../static/classic/b.js";
import { BurgerCheeseIconDefault as BurgerCheeseIconDefaultDuotone, BurgerCheeseIconLight as BurgerCheeseIconLightDuotone, BurgerCheeseIconRegular as BurgerCheeseIconRegularDuotone, BurgerCheeseIconThin as BurgerCheeseIconThinDuotone } from "../static/duotone/b.js";
import { BurgerCheeseIconLight as BurgerCheeseIconLightSharp, BurgerCheeseIconRegular as BurgerCheeseIconRegularSharp, BurgerCheeseIconSolid as BurgerCheeseIconSolidSharp, BurgerCheeseIconThin as BurgerCheeseIconThinSharp } from "../static/sharp/b.js";
import { BurgerCheeseIconLight as BurgerCheeseIconLightSharpDuotone, BurgerCheeseIconRegular as BurgerCheeseIconRegularSharpDuotone, BurgerCheeseIconSolid as BurgerCheeseIconSolidSharpDuotone, BurgerCheeseIconThin as BurgerCheeseIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurgerCheeseIconLightClassic,
    "regular": BurgerCheeseIconRegularClassic,
    "solid": BurgerCheeseIconSolidClassic,
    "thin": BurgerCheeseIconThinClassic,
  },
  "duotone": {
    "default": BurgerCheeseIconDefaultDuotone,
    "light": BurgerCheeseIconLightDuotone,
    "regular": BurgerCheeseIconRegularDuotone,
    "thin": BurgerCheeseIconThinDuotone,
  },
  "sharp": {
    "light": BurgerCheeseIconLightSharp,
    "regular": BurgerCheeseIconRegularSharp,
    "solid": BurgerCheeseIconSolidSharp,
    "thin": BurgerCheeseIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurgerCheeseIconLightSharpDuotone,
    "regular": BurgerCheeseIconRegularSharpDuotone,
    "solid": BurgerCheeseIconSolidSharpDuotone,
    "thin": BurgerCheeseIconThinSharpDuotone,
  },
};

export const BurgerCheeseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
