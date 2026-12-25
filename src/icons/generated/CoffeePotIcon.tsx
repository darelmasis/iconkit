import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoffeePotIconLight as CoffeePotIconLightClassic, CoffeePotIconRegular as CoffeePotIconRegularClassic, CoffeePotIconSolid as CoffeePotIconSolidClassic, CoffeePotIconThin as CoffeePotIconThinClassic } from "../static/classic/c.js";
import { CoffeePotIconDefault as CoffeePotIconDefaultDuotone, CoffeePotIconLight as CoffeePotIconLightDuotone, CoffeePotIconRegular as CoffeePotIconRegularDuotone, CoffeePotIconThin as CoffeePotIconThinDuotone } from "../static/duotone/c.js";
import { CoffeePotIconLight as CoffeePotIconLightSharp, CoffeePotIconRegular as CoffeePotIconRegularSharp, CoffeePotIconSolid as CoffeePotIconSolidSharp, CoffeePotIconThin as CoffeePotIconThinSharp } from "../static/sharp/c.js";
import { CoffeePotIconLight as CoffeePotIconLightSharpDuotone, CoffeePotIconRegular as CoffeePotIconRegularSharpDuotone, CoffeePotIconSolid as CoffeePotIconSolidSharpDuotone, CoffeePotIconThin as CoffeePotIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoffeePotIconLightClassic,
    "regular": CoffeePotIconRegularClassic,
    "solid": CoffeePotIconSolidClassic,
    "thin": CoffeePotIconThinClassic,
  },
  "duotone": {
    "default": CoffeePotIconDefaultDuotone,
    "light": CoffeePotIconLightDuotone,
    "regular": CoffeePotIconRegularDuotone,
    "thin": CoffeePotIconThinDuotone,
  },
  "sharp": {
    "light": CoffeePotIconLightSharp,
    "regular": CoffeePotIconRegularSharp,
    "solid": CoffeePotIconSolidSharp,
    "thin": CoffeePotIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoffeePotIconLightSharpDuotone,
    "regular": CoffeePotIconRegularSharpDuotone,
    "solid": CoffeePotIconSolidSharpDuotone,
    "thin": CoffeePotIconThinSharpDuotone,
  },
};

export const CoffeePotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
