import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarcodeIconLight as BarcodeIconLightClassic, BarcodeIconRegular as BarcodeIconRegularClassic, BarcodeIconSolid as BarcodeIconSolidClassic, BarcodeIconThin as BarcodeIconThinClassic } from "../static/classic/b.js";
import { BarcodeIconDefault as BarcodeIconDefaultDuotone, BarcodeIconLight as BarcodeIconLightDuotone, BarcodeIconRegular as BarcodeIconRegularDuotone, BarcodeIconThin as BarcodeIconThinDuotone } from "../static/duotone/b.js";
import { BarcodeIconLight as BarcodeIconLightSharp, BarcodeIconRegular as BarcodeIconRegularSharp, BarcodeIconSolid as BarcodeIconSolidSharp, BarcodeIconThin as BarcodeIconThinSharp } from "../static/sharp/b.js";
import { BarcodeIconLight as BarcodeIconLightSharpDuotone, BarcodeIconRegular as BarcodeIconRegularSharpDuotone, BarcodeIconSolid as BarcodeIconSolidSharpDuotone, BarcodeIconThin as BarcodeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarcodeIconLightClassic,
    "regular": BarcodeIconRegularClassic,
    "solid": BarcodeIconSolidClassic,
    "thin": BarcodeIconThinClassic,
  },
  "duotone": {
    "default": BarcodeIconDefaultDuotone,
    "light": BarcodeIconLightDuotone,
    "regular": BarcodeIconRegularDuotone,
    "thin": BarcodeIconThinDuotone,
  },
  "sharp": {
    "light": BarcodeIconLightSharp,
    "regular": BarcodeIconRegularSharp,
    "solid": BarcodeIconSolidSharp,
    "thin": BarcodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarcodeIconLightSharpDuotone,
    "regular": BarcodeIconRegularSharpDuotone,
    "solid": BarcodeIconSolidSharpDuotone,
    "thin": BarcodeIconThinSharpDuotone,
  },
};

export const BarcodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
