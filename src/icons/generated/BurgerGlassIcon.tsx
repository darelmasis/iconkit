import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurgerGlassIconLight as BurgerGlassIconLightClassic, BurgerGlassIconRegular as BurgerGlassIconRegularClassic, BurgerGlassIconSolid as BurgerGlassIconSolidClassic, BurgerGlassIconThin as BurgerGlassIconThinClassic } from "../static/classic/b.js";
import { BurgerGlassIconDefault as BurgerGlassIconDefaultDuotone, BurgerGlassIconLight as BurgerGlassIconLightDuotone, BurgerGlassIconRegular as BurgerGlassIconRegularDuotone, BurgerGlassIconThin as BurgerGlassIconThinDuotone } from "../static/duotone/b.js";
import { BurgerGlassIconLight as BurgerGlassIconLightSharp, BurgerGlassIconRegular as BurgerGlassIconRegularSharp, BurgerGlassIconSolid as BurgerGlassIconSolidSharp, BurgerGlassIconThin as BurgerGlassIconThinSharp } from "../static/sharp/b.js";
import { BurgerGlassIconLight as BurgerGlassIconLightSharpDuotone, BurgerGlassIconRegular as BurgerGlassIconRegularSharpDuotone, BurgerGlassIconSolid as BurgerGlassIconSolidSharpDuotone, BurgerGlassIconThin as BurgerGlassIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurgerGlassIconLightClassic,
    "regular": BurgerGlassIconRegularClassic,
    "solid": BurgerGlassIconSolidClassic,
    "thin": BurgerGlassIconThinClassic,
  },
  "duotone": {
    "default": BurgerGlassIconDefaultDuotone,
    "light": BurgerGlassIconLightDuotone,
    "regular": BurgerGlassIconRegularDuotone,
    "thin": BurgerGlassIconThinDuotone,
  },
  "sharp": {
    "light": BurgerGlassIconLightSharp,
    "regular": BurgerGlassIconRegularSharp,
    "solid": BurgerGlassIconSolidSharp,
    "thin": BurgerGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurgerGlassIconLightSharpDuotone,
    "regular": BurgerGlassIconRegularSharpDuotone,
    "solid": BurgerGlassIconSolidSharpDuotone,
    "thin": BurgerGlassIconThinSharpDuotone,
  },
};

export const BurgerGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
