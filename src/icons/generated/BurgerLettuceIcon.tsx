import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurgerLettuceIconLight as BurgerLettuceIconLightClassic, BurgerLettuceIconRegular as BurgerLettuceIconRegularClassic, BurgerLettuceIconSolid as BurgerLettuceIconSolidClassic, BurgerLettuceIconThin as BurgerLettuceIconThinClassic } from "../static/classic/b.js";
import { BurgerLettuceIconDefault as BurgerLettuceIconDefaultDuotone, BurgerLettuceIconLight as BurgerLettuceIconLightDuotone, BurgerLettuceIconRegular as BurgerLettuceIconRegularDuotone, BurgerLettuceIconThin as BurgerLettuceIconThinDuotone } from "../static/duotone/b.js";
import { BurgerLettuceIconLight as BurgerLettuceIconLightSharp, BurgerLettuceIconRegular as BurgerLettuceIconRegularSharp, BurgerLettuceIconSolid as BurgerLettuceIconSolidSharp, BurgerLettuceIconThin as BurgerLettuceIconThinSharp } from "../static/sharp/b.js";
import { BurgerLettuceIconLight as BurgerLettuceIconLightSharpDuotone, BurgerLettuceIconRegular as BurgerLettuceIconRegularSharpDuotone, BurgerLettuceIconSolid as BurgerLettuceIconSolidSharpDuotone, BurgerLettuceIconThin as BurgerLettuceIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurgerLettuceIconLightClassic,
    "regular": BurgerLettuceIconRegularClassic,
    "solid": BurgerLettuceIconSolidClassic,
    "thin": BurgerLettuceIconThinClassic,
  },
  "duotone": {
    "default": BurgerLettuceIconDefaultDuotone,
    "light": BurgerLettuceIconLightDuotone,
    "regular": BurgerLettuceIconRegularDuotone,
    "thin": BurgerLettuceIconThinDuotone,
  },
  "sharp": {
    "light": BurgerLettuceIconLightSharp,
    "regular": BurgerLettuceIconRegularSharp,
    "solid": BurgerLettuceIconSolidSharp,
    "thin": BurgerLettuceIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurgerLettuceIconLightSharpDuotone,
    "regular": BurgerLettuceIconRegularSharpDuotone,
    "solid": BurgerLettuceIconSolidSharpDuotone,
    "thin": BurgerLettuceIconThinSharpDuotone,
  },
};

export const BurgerLettuceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
