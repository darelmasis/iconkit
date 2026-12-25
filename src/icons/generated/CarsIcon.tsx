import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarsIconLight as CarsIconLightClassic, CarsIconRegular as CarsIconRegularClassic, CarsIconSolid as CarsIconSolidClassic, CarsIconThin as CarsIconThinClassic } from "../static/classic/c.js";
import { CarsIconDefault as CarsIconDefaultDuotone, CarsIconLight as CarsIconLightDuotone, CarsIconRegular as CarsIconRegularDuotone, CarsIconThin as CarsIconThinDuotone } from "../static/duotone/c.js";
import { CarsIconLight as CarsIconLightSharp, CarsIconRegular as CarsIconRegularSharp, CarsIconSolid as CarsIconSolidSharp, CarsIconThin as CarsIconThinSharp } from "../static/sharp/c.js";
import { CarsIconLight as CarsIconLightSharpDuotone, CarsIconRegular as CarsIconRegularSharpDuotone, CarsIconSolid as CarsIconSolidSharpDuotone, CarsIconThin as CarsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarsIconLightClassic,
    "regular": CarsIconRegularClassic,
    "solid": CarsIconSolidClassic,
    "thin": CarsIconThinClassic,
  },
  "duotone": {
    "default": CarsIconDefaultDuotone,
    "light": CarsIconLightDuotone,
    "regular": CarsIconRegularDuotone,
    "thin": CarsIconThinDuotone,
  },
  "sharp": {
    "light": CarsIconLightSharp,
    "regular": CarsIconRegularSharp,
    "solid": CarsIconSolidSharp,
    "thin": CarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarsIconLightSharpDuotone,
    "regular": CarsIconRegularSharpDuotone,
    "solid": CarsIconSolidSharpDuotone,
    "thin": CarsIconThinSharpDuotone,
  },
};

export const CarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
