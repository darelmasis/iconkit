import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TaxiBusIconLight as TaxiBusIconLightClassic, TaxiBusIconRegular as TaxiBusIconRegularClassic, TaxiBusIconSolid as TaxiBusIconSolidClassic, TaxiBusIconThin as TaxiBusIconThinClassic } from "../static/classic/t.js";
import { TaxiBusIconDefault as TaxiBusIconDefaultDuotone, TaxiBusIconLight as TaxiBusIconLightDuotone, TaxiBusIconRegular as TaxiBusIconRegularDuotone, TaxiBusIconThin as TaxiBusIconThinDuotone } from "../static/duotone/t.js";
import { TaxiBusIconLight as TaxiBusIconLightSharp, TaxiBusIconRegular as TaxiBusIconRegularSharp, TaxiBusIconSolid as TaxiBusIconSolidSharp, TaxiBusIconThin as TaxiBusIconThinSharp } from "../static/sharp/t.js";
import { TaxiBusIconLight as TaxiBusIconLightSharpDuotone, TaxiBusIconRegular as TaxiBusIconRegularSharpDuotone, TaxiBusIconSolid as TaxiBusIconSolidSharpDuotone, TaxiBusIconThin as TaxiBusIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TaxiBusIconLightClassic,
    "regular": TaxiBusIconRegularClassic,
    "solid": TaxiBusIconSolidClassic,
    "thin": TaxiBusIconThinClassic,
  },
  "duotone": {
    "default": TaxiBusIconDefaultDuotone,
    "light": TaxiBusIconLightDuotone,
    "regular": TaxiBusIconRegularDuotone,
    "thin": TaxiBusIconThinDuotone,
  },
  "sharp": {
    "light": TaxiBusIconLightSharp,
    "regular": TaxiBusIconRegularSharp,
    "solid": TaxiBusIconSolidSharp,
    "thin": TaxiBusIconThinSharp,
  },
  "sharp-duotone": {
    "light": TaxiBusIconLightSharpDuotone,
    "regular": TaxiBusIconRegularSharpDuotone,
    "solid": TaxiBusIconSolidSharpDuotone,
    "thin": TaxiBusIconThinSharpDuotone,
  },
};

export const TaxiBusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
