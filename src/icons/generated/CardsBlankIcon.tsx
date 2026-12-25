import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CardsBlankIconLight as CardsBlankIconLightClassic, CardsBlankIconRegular as CardsBlankIconRegularClassic, CardsBlankIconSolid as CardsBlankIconSolidClassic, CardsBlankIconThin as CardsBlankIconThinClassic } from "../static/classic/c.js";
import { CardsBlankIconDefault as CardsBlankIconDefaultDuotone, CardsBlankIconLight as CardsBlankIconLightDuotone, CardsBlankIconRegular as CardsBlankIconRegularDuotone, CardsBlankIconThin as CardsBlankIconThinDuotone } from "../static/duotone/c.js";
import { CardsBlankIconLight as CardsBlankIconLightSharp, CardsBlankIconRegular as CardsBlankIconRegularSharp, CardsBlankIconSolid as CardsBlankIconSolidSharp, CardsBlankIconThin as CardsBlankIconThinSharp } from "../static/sharp/c.js";
import { CardsBlankIconLight as CardsBlankIconLightSharpDuotone, CardsBlankIconRegular as CardsBlankIconRegularSharpDuotone, CardsBlankIconSolid as CardsBlankIconSolidSharpDuotone, CardsBlankIconThin as CardsBlankIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CardsBlankIconLightClassic,
    "regular": CardsBlankIconRegularClassic,
    "solid": CardsBlankIconSolidClassic,
    "thin": CardsBlankIconThinClassic,
  },
  "duotone": {
    "default": CardsBlankIconDefaultDuotone,
    "light": CardsBlankIconLightDuotone,
    "regular": CardsBlankIconRegularDuotone,
    "thin": CardsBlankIconThinDuotone,
  },
  "sharp": {
    "light": CardsBlankIconLightSharp,
    "regular": CardsBlankIconRegularSharp,
    "solid": CardsBlankIconSolidSharp,
    "thin": CardsBlankIconThinSharp,
  },
  "sharp-duotone": {
    "light": CardsBlankIconLightSharpDuotone,
    "regular": CardsBlankIconRegularSharpDuotone,
    "solid": CardsBlankIconSolidSharpDuotone,
    "thin": CardsBlankIconThinSharpDuotone,
  },
};

export const CardsBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
