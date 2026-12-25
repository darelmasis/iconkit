import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CardsIconLight as CardsIconLightClassic, CardsIconRegular as CardsIconRegularClassic, CardsIconSolid as CardsIconSolidClassic, CardsIconThin as CardsIconThinClassic } from "../static/classic/c.js";
import { CardsIconDefault as CardsIconDefaultDuotone, CardsIconLight as CardsIconLightDuotone, CardsIconRegular as CardsIconRegularDuotone, CardsIconThin as CardsIconThinDuotone } from "../static/duotone/c.js";
import { CardsIconLight as CardsIconLightSharp, CardsIconRegular as CardsIconRegularSharp, CardsIconSolid as CardsIconSolidSharp, CardsIconThin as CardsIconThinSharp } from "../static/sharp/c.js";
import { CardsIconLight as CardsIconLightSharpDuotone, CardsIconRegular as CardsIconRegularSharpDuotone, CardsIconSolid as CardsIconSolidSharpDuotone, CardsIconThin as CardsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CardsIconLightClassic,
    "regular": CardsIconRegularClassic,
    "solid": CardsIconSolidClassic,
    "thin": CardsIconThinClassic,
  },
  "duotone": {
    "default": CardsIconDefaultDuotone,
    "light": CardsIconLightDuotone,
    "regular": CardsIconRegularDuotone,
    "thin": CardsIconThinDuotone,
  },
  "sharp": {
    "light": CardsIconLightSharp,
    "regular": CardsIconRegularSharp,
    "solid": CardsIconSolidSharp,
    "thin": CardsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CardsIconLightSharpDuotone,
    "regular": CardsIconRegularSharpDuotone,
    "solid": CardsIconSolidSharpDuotone,
    "thin": CardsIconThinSharpDuotone,
  },
};

export const CardsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
