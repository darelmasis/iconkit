import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurgerSodaIconLight as BurgerSodaIconLightClassic, BurgerSodaIconRegular as BurgerSodaIconRegularClassic, BurgerSodaIconSolid as BurgerSodaIconSolidClassic, BurgerSodaIconThin as BurgerSodaIconThinClassic } from "../static/classic/b.js";
import { BurgerSodaIconDefault as BurgerSodaIconDefaultDuotone, BurgerSodaIconLight as BurgerSodaIconLightDuotone, BurgerSodaIconRegular as BurgerSodaIconRegularDuotone, BurgerSodaIconThin as BurgerSodaIconThinDuotone } from "../static/duotone/b.js";
import { BurgerSodaIconLight as BurgerSodaIconLightSharp, BurgerSodaIconRegular as BurgerSodaIconRegularSharp, BurgerSodaIconSolid as BurgerSodaIconSolidSharp, BurgerSodaIconThin as BurgerSodaIconThinSharp } from "../static/sharp/b.js";
import { BurgerSodaIconLight as BurgerSodaIconLightSharpDuotone, BurgerSodaIconRegular as BurgerSodaIconRegularSharpDuotone, BurgerSodaIconSolid as BurgerSodaIconSolidSharpDuotone, BurgerSodaIconThin as BurgerSodaIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurgerSodaIconLightClassic,
    "regular": BurgerSodaIconRegularClassic,
    "solid": BurgerSodaIconSolidClassic,
    "thin": BurgerSodaIconThinClassic,
  },
  "duotone": {
    "default": BurgerSodaIconDefaultDuotone,
    "light": BurgerSodaIconLightDuotone,
    "regular": BurgerSodaIconRegularDuotone,
    "thin": BurgerSodaIconThinDuotone,
  },
  "sharp": {
    "light": BurgerSodaIconLightSharp,
    "regular": BurgerSodaIconRegularSharp,
    "solid": BurgerSodaIconSolidSharp,
    "thin": BurgerSodaIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurgerSodaIconLightSharpDuotone,
    "regular": BurgerSodaIconRegularSharpDuotone,
    "solid": BurgerSodaIconSolidSharpDuotone,
    "thin": BurgerSodaIconThinSharpDuotone,
  },
};

export const BurgerSodaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
