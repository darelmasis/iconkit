import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FrenchFriesIconLight as FrenchFriesIconLightClassic, FrenchFriesIconRegular as FrenchFriesIconRegularClassic, FrenchFriesIconSolid as FrenchFriesIconSolidClassic, FrenchFriesIconThin as FrenchFriesIconThinClassic } from "../static/classic/f.js";
import { FrenchFriesIconDefault as FrenchFriesIconDefaultDuotone, FrenchFriesIconLight as FrenchFriesIconLightDuotone, FrenchFriesIconRegular as FrenchFriesIconRegularDuotone, FrenchFriesIconThin as FrenchFriesIconThinDuotone } from "../static/duotone/f.js";
import { FrenchFriesIconLight as FrenchFriesIconLightSharp, FrenchFriesIconRegular as FrenchFriesIconRegularSharp, FrenchFriesIconSolid as FrenchFriesIconSolidSharp, FrenchFriesIconThin as FrenchFriesIconThinSharp } from "../static/sharp/f.js";
import { FrenchFriesIconLight as FrenchFriesIconLightSharpDuotone, FrenchFriesIconRegular as FrenchFriesIconRegularSharpDuotone, FrenchFriesIconSolid as FrenchFriesIconSolidSharpDuotone, FrenchFriesIconThin as FrenchFriesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FrenchFriesIconLightClassic,
    "regular": FrenchFriesIconRegularClassic,
    "solid": FrenchFriesIconSolidClassic,
    "thin": FrenchFriesIconThinClassic,
  },
  "duotone": {
    "default": FrenchFriesIconDefaultDuotone,
    "light": FrenchFriesIconLightDuotone,
    "regular": FrenchFriesIconRegularDuotone,
    "thin": FrenchFriesIconThinDuotone,
  },
  "sharp": {
    "light": FrenchFriesIconLightSharp,
    "regular": FrenchFriesIconRegularSharp,
    "solid": FrenchFriesIconSolidSharp,
    "thin": FrenchFriesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FrenchFriesIconLightSharpDuotone,
    "regular": FrenchFriesIconRegularSharpDuotone,
    "solid": FrenchFriesIconSolidSharpDuotone,
    "thin": FrenchFriesIconThinSharpDuotone,
  },
};

export const FrenchFriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
