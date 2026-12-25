import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PizzaIconLight as PizzaIconLightClassic, PizzaIconRegular as PizzaIconRegularClassic, PizzaIconSolid as PizzaIconSolidClassic, PizzaIconThin as PizzaIconThinClassic } from "../static/classic/p.js";
import { PizzaIconDefault as PizzaIconDefaultDuotone, PizzaIconLight as PizzaIconLightDuotone, PizzaIconRegular as PizzaIconRegularDuotone, PizzaIconThin as PizzaIconThinDuotone } from "../static/duotone/p.js";
import { PizzaIconLight as PizzaIconLightSharp, PizzaIconRegular as PizzaIconRegularSharp, PizzaIconSolid as PizzaIconSolidSharp, PizzaIconThin as PizzaIconThinSharp } from "../static/sharp/p.js";
import { PizzaIconLight as PizzaIconLightSharpDuotone, PizzaIconRegular as PizzaIconRegularSharpDuotone, PizzaIconSolid as PizzaIconSolidSharpDuotone, PizzaIconThin as PizzaIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PizzaIconLightClassic,
    "regular": PizzaIconRegularClassic,
    "solid": PizzaIconSolidClassic,
    "thin": PizzaIconThinClassic,
  },
  "duotone": {
    "default": PizzaIconDefaultDuotone,
    "light": PizzaIconLightDuotone,
    "regular": PizzaIconRegularDuotone,
    "thin": PizzaIconThinDuotone,
  },
  "sharp": {
    "light": PizzaIconLightSharp,
    "regular": PizzaIconRegularSharp,
    "solid": PizzaIconSolidSharp,
    "thin": PizzaIconThinSharp,
  },
  "sharp-duotone": {
    "light": PizzaIconLightSharpDuotone,
    "regular": PizzaIconRegularSharpDuotone,
    "solid": PizzaIconSolidSharpDuotone,
    "thin": PizzaIconThinSharpDuotone,
  },
};

export const PizzaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
