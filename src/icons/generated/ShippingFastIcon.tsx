import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShippingFastIconLight as ShippingFastIconLightClassic, ShippingFastIconRegular as ShippingFastIconRegularClassic, ShippingFastIconSolid as ShippingFastIconSolidClassic, ShippingFastIconThin as ShippingFastIconThinClassic } from "../static/classic/s.js";
import { ShippingFastIconDefault as ShippingFastIconDefaultDuotone, ShippingFastIconLight as ShippingFastIconLightDuotone, ShippingFastIconRegular as ShippingFastIconRegularDuotone, ShippingFastIconThin as ShippingFastIconThinDuotone } from "../static/duotone/s.js";
import { ShippingFastIconLight as ShippingFastIconLightSharp, ShippingFastIconRegular as ShippingFastIconRegularSharp, ShippingFastIconSolid as ShippingFastIconSolidSharp, ShippingFastIconThin as ShippingFastIconThinSharp } from "../static/sharp/s.js";
import { ShippingFastIconLight as ShippingFastIconLightSharpDuotone, ShippingFastIconRegular as ShippingFastIconRegularSharpDuotone, ShippingFastIconSolid as ShippingFastIconSolidSharpDuotone, ShippingFastIconThin as ShippingFastIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShippingFastIconLightClassic,
    "regular": ShippingFastIconRegularClassic,
    "solid": ShippingFastIconSolidClassic,
    "thin": ShippingFastIconThinClassic,
  },
  "duotone": {
    "default": ShippingFastIconDefaultDuotone,
    "light": ShippingFastIconLightDuotone,
    "regular": ShippingFastIconRegularDuotone,
    "thin": ShippingFastIconThinDuotone,
  },
  "sharp": {
    "light": ShippingFastIconLightSharp,
    "regular": ShippingFastIconRegularSharp,
    "solid": ShippingFastIconSolidSharp,
    "thin": ShippingFastIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShippingFastIconLightSharpDuotone,
    "regular": ShippingFastIconRegularSharpDuotone,
    "solid": ShippingFastIconSolidSharpDuotone,
    "thin": ShippingFastIconThinSharpDuotone,
  },
};

export const ShippingFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
