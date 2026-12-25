import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ApartmentIconLight as ApartmentIconLightClassic, ApartmentIconRegular as ApartmentIconRegularClassic, ApartmentIconSolid as ApartmentIconSolidClassic, ApartmentIconThin as ApartmentIconThinClassic } from "../static/classic/a.js";
import { ApartmentIconDefault as ApartmentIconDefaultDuotone, ApartmentIconLight as ApartmentIconLightDuotone, ApartmentIconRegular as ApartmentIconRegularDuotone, ApartmentIconThin as ApartmentIconThinDuotone } from "../static/duotone/a.js";
import { ApartmentIconLight as ApartmentIconLightSharp, ApartmentIconRegular as ApartmentIconRegularSharp, ApartmentIconSolid as ApartmentIconSolidSharp, ApartmentIconThin as ApartmentIconThinSharp } from "../static/sharp/a.js";
import { ApartmentIconLight as ApartmentIconLightSharpDuotone, ApartmentIconRegular as ApartmentIconRegularSharpDuotone, ApartmentIconSolid as ApartmentIconSolidSharpDuotone, ApartmentIconThin as ApartmentIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ApartmentIconLightClassic,
    "regular": ApartmentIconRegularClassic,
    "solid": ApartmentIconSolidClassic,
    "thin": ApartmentIconThinClassic,
  },
  "duotone": {
    "default": ApartmentIconDefaultDuotone,
    "light": ApartmentIconLightDuotone,
    "regular": ApartmentIconRegularDuotone,
    "thin": ApartmentIconThinDuotone,
  },
  "sharp": {
    "light": ApartmentIconLightSharp,
    "regular": ApartmentIconRegularSharp,
    "solid": ApartmentIconSolidSharp,
    "thin": ApartmentIconThinSharp,
  },
  "sharp-duotone": {
    "light": ApartmentIconLightSharpDuotone,
    "regular": ApartmentIconRegularSharpDuotone,
    "solid": ApartmentIconSolidSharpDuotone,
    "thin": ApartmentIconThinSharpDuotone,
  },
};

export const ApartmentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
