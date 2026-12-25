import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HotelIconLight as HotelIconLightClassic, HotelIconRegular as HotelIconRegularClassic, HotelIconSolid as HotelIconSolidClassic, HotelIconThin as HotelIconThinClassic } from "../static/classic/h.js";
import { HotelIconDefault as HotelIconDefaultDuotone, HotelIconLight as HotelIconLightDuotone, HotelIconRegular as HotelIconRegularDuotone, HotelIconThin as HotelIconThinDuotone } from "../static/duotone/h.js";
import { HotelIconLight as HotelIconLightSharp, HotelIconRegular as HotelIconRegularSharp, HotelIconSolid as HotelIconSolidSharp, HotelIconThin as HotelIconThinSharp } from "../static/sharp/h.js";
import { HotelIconLight as HotelIconLightSharpDuotone, HotelIconRegular as HotelIconRegularSharpDuotone, HotelIconSolid as HotelIconSolidSharpDuotone, HotelIconThin as HotelIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HotelIconLightClassic,
    "regular": HotelIconRegularClassic,
    "solid": HotelIconSolidClassic,
    "thin": HotelIconThinClassic,
  },
  "duotone": {
    "default": HotelIconDefaultDuotone,
    "light": HotelIconLightDuotone,
    "regular": HotelIconRegularDuotone,
    "thin": HotelIconThinDuotone,
  },
  "sharp": {
    "light": HotelIconLightSharp,
    "regular": HotelIconRegularSharp,
    "solid": HotelIconSolidSharp,
    "thin": HotelIconThinSharp,
  },
  "sharp-duotone": {
    "light": HotelIconLightSharpDuotone,
    "regular": HotelIconRegularSharpDuotone,
    "solid": HotelIconSolidSharpDuotone,
    "thin": HotelIconThinSharpDuotone,
  },
};

export const HotelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
